"""Rebuild the self-hosted font subsets in assets/fonts/ from the site's current text.

Run this after publishing new articles that introduce characters not yet in the subsets
(missing glyphs fall back to the system serif/kai, which is readable but off-brand).

Usage (from the repository root):
    pip install fonttools brotli requests
    python tools/subset-fonts.py

It downloads the source fonts into .fontwork/ (git-ignored), builds the two text corpora
from *.html and *.js, then writes:
    assets/fonts/StrawberryKai-Regular.woff2      (LXGW WenKai Regular, body 400)
    assets/fonts/StrawberryKai-Bold.woff2         (LXGW WenKai Medium, body 700)
    assets/fonts/StrawberrySerif-SemiBold.woff2   (Noto Serif SC wght 600, headings)
    assets/fonts/PlayfairDisplay-SemiBold.woff2   (Playfair Display wght 600, Latin display)
"""
import glob
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WORK = os.path.join(ROOT, '.fontwork')
OUT = os.path.join(ROOT, 'assets', 'fonts')
os.makedirs(WORK, exist_ok=True)
os.makedirs(OUT, exist_ok=True)

SOURCES = {
    'LXGWWenKai-Regular.ttf': 'https://github.com/lxgw/LxgwWenKai/releases/download/v1.530/LXGWWenKai-Regular.ttf',
    'LXGWWenKai-Medium.ttf': 'https://github.com/lxgw/LxgwWenKai/releases/download/v1.530/LXGWWenKai-Medium.ttf',
    'NotoSerifSC-var.ttf': 'https://raw.githubusercontent.com/google/fonts/main/ofl/notoserifsc/NotoSerifSC%5Bwght%5D.ttf',
    'Playfair-var.ttf': 'https://raw.githubusercontent.com/google/fonts/main/ofl/playfairdisplay/PlayfairDisplay%5Bwght%5D.ttf',
}

try:
    import requests
    from bs4 import BeautifulSoup
except ImportError:
    sys.exit('Please install dependencies first: pip install fonttools brotli requests beautifulsoup4 lxml')

for name, url in SOURCES.items():
    dst = os.path.join(WORK, name)
    if os.path.exists(dst) and os.path.getsize(dst) > 100_000:
        continue
    print('downloading', name, '...', flush=True)
    r = requests.get(url, timeout=600, headers={'User-Agent': 'strawberrybreath-subset/1.0'})
    r.raise_for_status()
    open(dst, 'wb').write(r.content)

# 1. corpus: every character that appears in any page or script (covers dynamic UI copy too)
chars = set()
for f in glob.glob(os.path.join(ROOT, '*.html')) + glob.glob(os.path.join(ROOT, '*.js')):
    chars.update(open(f, encoding='utf-8').read())
chars.update(' 0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz.,:;!?()[]{}<>/\\|-_+=*&%$#@~`\'"“”‘’…—–·•×÷°′″←→↑↓↗↘‹›「」『』《》〈〉【】、。，；：！？（）￥％＋－＝～')
all_txt = os.path.join(WORK, 'corpus_all.txt')
open(all_txt, 'w', encoding='utf-8').write(''.join(sorted(chars)))

# 2. heading corpus: only the glyphs used by headings and quote lines (small serif subset)
head = set()
for f in glob.glob(os.path.join(ROOT, '*.html')):
    soup = BeautifulSoup(open(f, encoding='utf-8').read(), 'lxml')
    for el in soup.find_all(['h1', 'h2', 'h3', 'h4']):
        head.update(el.get_text())
    for el in soup.select('[class*="quote"], [class*="-ending"], .about-lead, .archive-heading h1, .home-contact h2, .related-reading-heading h2'):
        head.update(el.get_text())
head.update(' 0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz.,:;!?()[]—-–·“”‘’…《》「」『』、。，；：！？＋×%')
head_txt = os.path.join(WORK, 'corpus_head.txt')
open(head_txt, 'w', encoding='utf-8').write(''.join(sorted(head)))

latin_txt = os.path.join(WORK, 'corpus_latin.txt')
open(latin_txt, 'w', encoding='utf-8').write(' !"#$%&\'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~·—–…’“”')


def run(*args):
    subprocess.run([sys.executable, *args], check=True)


def subset(src, text, dst, features='kern,liga,ccmp,locl,mark,mkmk'):
    run('-m', 'fontTools.subset', src, '--text-file=' + text, '--flavor=woff2',
        '--layout-features=' + features, '--output-file=' + dst)
    print(' ', os.path.basename(dst), round(os.path.getsize(dst) / 1024), 'KB')


print('instancing variable fonts ...', flush=True)
run('-m', 'fontTools.varLib.instancer', os.path.join(WORK, 'NotoSerifSC-var.ttf'), 'wght=600', '-o', os.path.join(WORK, 'NotoSerifSC-600.ttf'))
run('-m', 'fontTools.varLib.instancer', os.path.join(WORK, 'Playfair-var.ttf'), 'wght=600', '-o', os.path.join(WORK, 'Playfair-600.ttf'))

subset(os.path.join(WORK, 'LXGWWenKai-Regular.ttf'), all_txt, os.path.join(OUT, 'StrawberryKai-Regular.woff2'))
subset(os.path.join(WORK, 'LXGWWenKai-Medium.ttf'), all_txt, os.path.join(OUT, 'StrawberryKai-Bold.woff2'))
subset(os.path.join(WORK, 'NotoSerifSC-600.ttf'), head_txt, os.path.join(OUT, 'StrawberrySerif-SemiBold.woff2'))
subset(os.path.join(WORK, 'Playfair-600.ttf'), latin_txt, os.path.join(OUT, 'PlayfairDisplay-SemiBold.woff2'))
print('Done. Bump the ?v= query on assets/css/tokens.css in every page if the font files changed.')
