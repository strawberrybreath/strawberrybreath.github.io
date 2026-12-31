/* Article catalogue: one source of truth for home cards, archive filters and search. */
const articles = [
  {
    "title": "当女性拥有权力，女孩就多了一种未来",
    "href": "article-21.html",
    "date": "2026-12-29",
    "dateLabel": "2026年12月29日",
    "description": "从马拉维高级酋长特蕾莎·卡辛达莫托反对童婚、推动女孩重返校园的故事出发，思考女性权力、教育与主体性。",
    "image": "https://upload.wikimedia.org/wikipedia/commons/b/b0/Theresa_Kachindamoto.jpg",
    "imageAlt": "特蕾莎·卡辛达莫托肖像，2018年，摄影：Nafarroako Gobernua，Wikimedia Commons（CC BY-SA 3.0）",
    "theme": "issue21",
    "tags": [
      "女性主义",
      "社会观察"
    ],
    "related": [
      "article-20.html",
      "article-19.html"
    ]
  },
  {
    "title": "《Shall We Talk》：我们真的有在好好听彼此说话吗？",
    "href": "article-20.html",
    "date": "2026-12-22",
    "dateLabel": "2026年12月22日",
    "description": "从一碗汤、一块屏幕和一段沉默出发，重新思考亲子关系、亲密关系，以及我们如何真正看见一个独立而真实的人。",
    "image": "https://i.scdn.co/image/b8fb7118afb1c87bff2197dbf54913e63b633e28",
    "imageAlt": "陈奕迅2001年粤语专辑《Shall We Dance? Shall We Talk!》封面",
    "theme": "issue20",
    "tags": [
      "亲密关系",
      "社会观察"
    ],
    "related": [
      "article-19.html",
      "article-18.html"
    ]
  },
  {
    "title": "未婚未育：我们到底亏欠了谁？",
    "href": "article-19.html",
    "date": "2026-12-19",
    "dateLabel": "2026年12月19日",
    "description": "从「未婚未育」这个熟悉的词语出发，重新审视婚姻与生育如何成为女性被评价的标准，以及女性主义为何争取的不是特权，而是基本人权。",
    "image": "assets/covers/issue19.webp",
    "imageAlt": "中国母亲一边抱着年幼的孩子，一边准备餐食，呈现家庭照料与日常家务交织的场景；图片来源：新京报",
    "theme": "issue19",
    "tags": [
      "女性主义",
      "社会观察"
    ],
    "related": [
      "article-18.html",
      "article-20.html"
    ]
  },
  {
    "title": "那些曾经不被允许的未来",
    "href": "article-18.html",
    "date": "2026-12-18",
    "dateLabel": "2026年12月18日",
    "description": "从1971年两个女孩的提问，到女性在政治、科学、司法、经济、文学、艺术、体育与航天领域的进展。通过人物与数据，观察女性走过的路与仍未消失的差距。",
    "image": "https://upload.wikimedia.org/wikipedia/commons/f/f5/Hong_Wang2_c.Simons_Foundation.jpg",
    "imageAlt": "Simons Foundation 拍摄的中国数学家王虹肖像，2026年菲尔兹奖得主",
    "theme": "issue18",
    "tags": [
      "女性主义",
      "社会观察"
    ],
    "related": [
      "article-19.html",
      "article-17.html"
    ]
  },
  {
    "title": "谁替他预设了一个孩子？",
    "href": "article-17.html",
    "date": "2026-12-14",
    "dateLabel": "2026年12月14日",
    "description": "从一句获得大量赞同的评论出发，追问男性为何能把成为父亲当作理所当然，却常常把女性的怀孕、生育与照料视为默认前提。",
    "image": "assets/covers/issue17.webp",
    "imageAlt": "奥诺雷·杜米埃《Plaisirs de la paternité》第18幅，1846—1849年石版画，巴黎卡纳瓦莱博物馆藏（CC0）",
    "theme": "issue17",
    "tags": [
      "女性主义",
      "社会观察"
    ],
    "related": [
      "article-18.html",
      "article-19.html"
    ]
  },
  {
    "title": "那些「主义」，究竟在回答人生的什么问题？",
    "href": "article-16.html",
    "date": "2026-12-09",
    "dateLabel": "2026年12月9日",
    "description": "从认识自己、理解竞争与社会，到自由、责任和生命意义。用猫咪社区的生活场景，读懂16种影响我们理解世界的思想。",
    "image": "assets/article-16-cover.svg",
    "imageAlt": "由池塘、猫咪、人物侧影、天平、书籍、城市、劳动、山路与星空组成的思想拼贴画",
    "theme": "issue16",
    "tags": [
      "社会观察",
      "自我成长"
    ],
    "related": [
      "article-17.html",
      "article-15.html"
    ]
  },
  {
    "title": "婚姻与生育，为什么成了父母的执念？",
    "href": "article-15.html",
    "date": "2026-12-02",
    "dateLabel": "2026年12月2日",
    "description": "从对衰老与孤独的恐惧、对生活失去掌控的焦虑，到熟人社会的评价压力，重新理解父母催婚催生背后的代际焦虑转移，以及婚姻与生育如何被误认为人生进步的证明。",
    "image": "assets/covers/issue15.webp",
    "imageAlt": "纪录片《Leftover Women》中，徐敏与父母共进午餐的场景",
    "theme": "issue15",
    "tags": [
      "社会观察",
      "亲密关系"
    ],
    "related": [
      "article-16.html",
      "article-17.html"
    ]
  },
  {
    "title": "你以为的价值，可能只是别人设下的标准",
    "href": "article-14.html",
    "date": "2026-11-22",
    "dateLabel": "2026年11月22日",
    "description": "从原生家庭的评价、亲密关系中的自我证明，到实用价值与存在性价值，重新思考女性如何走出他人设定的价值标准。",
    "image": "assets/covers/issue14.webp",
    "imageAlt": "一位女性在暖色光线中凝视镜中的自己，摄影：Becca Correia / Pexels",
    "theme": "issue14",
    "tags": [
      "女性主义",
      "自我成长"
    ],
    "related": [
      "article-13.html",
      "article-16.html"
    ]
  },
  {
    "title": "重新定义亲密关系：友情也可以是人生的答案",
    "href": "article-13.html",
    "date": "2026-11-18",
    "dateLabel": "2026年11月18日",
    "description": "从芒果TV综艺《后会友期》和陈奕迅《最佳损友》出发，重新思考友情、女性亲密关系，以及人生是否只有爱情与婚姻一种答案。",
    "image": "assets/covers/issue13.webp",
    "imageAlt": "《后会友期》节目主视觉",
    "theme": "issue13",
    "tags": [
      "女性主义",
      "亲密关系"
    ],
    "related": [
      "article-14.html",
      "article-15.html"
    ]
  },
  {
    "title": "为什么我们总在彼此竞争，却很少追问竞争从何而来？",
    "href": "article-12.html",
    "date": "2026-11-11",
    "dateLabel": "2026年11月11日",
    "description": "从恩格斯《英国工人阶级状况》出发，重新理解现代社会的劳动内卷，以及生产关系、劳动力市场与劳动者之间的竞争。",
    "image": "assets/covers/issue12.webp",
    "imageAlt": "1892年曼彻斯特棉纺厂内部的历史照片",
    "theme": "issue12",
    "tags": [
      "社会观察"
    ],
    "related": [
      "article-11.html",
      "article-10.html"
    ]
  },
  {
    "title": "便利的时代，我们为什么反而越来越难快乐？",
    "href": "article-11.html",
    "date": "2026-11-04",
    "dateLabel": "2026年11月4日",
    "description": "从即时满足、庄子的汉阴丈人，到黑胶唱片和胶片相机，重新思考便利、耐心与生活体验。",
    "image": "assets/covers/issue11.webp",
    "imageAlt": "一台老式胶片相机的近景，摄影：RetroSupply / Unsplash",
    "theme": "issue11",
    "tags": [
      "社会观察",
      "自我成长"
    ],
    "related": [
      "article-12.html",
      "article-10.html"
    ]
  },
  {
    "title": "当爱情开始承担整个社会的重量",
    "href": "article-10.html",
    "date": "2026-10-28",
    "dateLabel": "2026年10月28日",
    "description": "当亲情、友情、陪伴与归属感逐渐集中到伴侣身上，我们是不是正在让爱情替整个社会关系网络买单？",
    "image": "assets/covers/issue10.webp",
    "imageAlt": "列车车厢内，一名乘客独自坐在窗边，摄影：Yusuf Çelik / Pexels",
    "theme": "issue10",
    "tags": [
      "亲密关系",
      "社会观察"
    ],
    "related": [
      "article-11.html",
      "article-09.html"
    ]
  },
  {
    "title": "重男轻女：当偏见成为代际传递的枷锁",
    "href": "article-09.html",
    "date": "2026-10-21",
    "dateLabel": "2026年10月21日",
    "description": "从价值认同、家庭经济逻辑与代际创伤出发，思考重男轻女如何在家庭中延续，以及女性如何打破偏见的循环。",
    "image": "assets/covers/issue09.webp",
    "imageAlt": "一名成年女性与一名年轻女孩在桌边共同活动，摄影：Vitaly Gariev / Pexels",
    "theme": "issue09",
    "tags": [
      "女性主义",
      "社会观察"
    ],
    "related": [
      "article-10.html",
      "article-08.html"
    ]
  },
  {
    "title": "语言的通货膨胀：当「爱你」沦为一句谢谢",
    "href": "article-08.html",
    "date": "2026-10-14",
    "dateLabel": "2026年10月14日",
    "description": "从日常表达的泛化出发，思考语言如何影响情绪识别、阅读、教育与社会文化生活。",
    "image": "assets/covers/issue08.webp",
    "imageAlt": "阳光下摊开的书本，摄影：Jessika Arraes / Pexels",
    "theme": "issue08",
    "tags": [
      "社会观察",
      "文学艺术"
    ],
    "related": [
      "article-09.html",
      "article-10.html"
    ]
  },
  {
    "title": "自律即自由：当我终于不再为别人而行动",
    "href": "article-07.html",
    "date": "2026-10-07",
    "dateLabel": "2026年10月7日",
    "description": "从一句善意的夸奖、青春期的叛逆，到康德关于自律与自由的思想，重新思考我们为什么行动，以及如何拿回选择生活的主动权。",
    "image": "assets/covers/issue07.webp",
    "imageAlt": "伊曼努尔·康德约1790年的肖像",
    "theme": "issue07",
    "tags": [
      "自我成长",
      "历史文化"
    ],
    "related": [
      "article-06.html",
      "article-11.html"
    ]
  },
  {
    "title": "葡萄成熟时：关于等待、遗憾，以及人生的另一种答案",
    "href": "article-06.html",
    "date": "2026-09-30",
    "dateLabel": "2026年9月30日",
    "description": "从陈奕迅《葡萄成熟时》出发，聊聊等待、付出、遗憾、爱情的成熟，以及不必按照别人的时间表生活。",
    "image": "assets/covers/issue06.webp",
    "imageAlt": "陈奕迅2005年专辑《U 87》封面",
    "theme": "issue06",
    "tags": [
      "亲密关系",
      "自我成长"
    ],
    "related": [
      "article-07.html",
      "article-03.html"
    ]
  },
  {
    "title": "大观园的梦醒了，女性的故事却留下了",
    "href": "article-05.html",
    "date": "2026-09-23",
    "dateLabel": "2026年9月23日",
    "description": "重新读《红楼梦》，从大观园里的女性情谊、才情与志向，看见她们被家族和时代限制的人生。",
    "image": "assets/covers/issue05.webp",
    "imageAlt": "人民文学出版社《红楼梦》四十周年纪念版书籍封面",
    "theme": "issue05",
    "tags": [
      "女性主义",
      "文学艺术"
    ],
    "related": [
      "article-04.html",
      "article-03.html"
    ]
  },
  {
    "title": "谁把山河装进了烟盒？二手烟世界里的女性处境",
    "href": "article-04.html",
    "date": "2026-09-16",
    "dateLabel": "2026年9月16日",
    "description": "从烟盒上的山河符号、被浪漫化的吸烟镜头，到女性与未成年人承受的二手烟，讨论烟草包装、公共空间与控烟责任。",
    "image": "assets/covers/issue04.webp",
    "imageAlt": "不同国家烟草包装上的图形健康警示对比",
    "theme": "issue04",
    "tags": [
      "女性主义",
      "社会观察"
    ],
    "related": [
      "article-05.html",
      "article-03.html"
    ]
  },
  {
    "title": "语文课本里的爱情观：重读《氓》",
    "href": "article-03.html",
    "date": "2026-09-09",
    "dateLabel": "2026年9月9日",
    "description": "重读高中语文课本里的《诗经·氓》，从两千多年前一位女子的爱情经历，重新理解亲密关系中的付出、失望与转身。",
    "image": "assets/covers/issue03.webp",
    "imageAlt": "国家图书馆展出的宋刻本《毛诗注疏》古籍",
    "theme": "issue03",
    "tags": [
      "亲密关系",
      "女性主义"
    ],
    "related": [
      "article-04.html",
      "article-02.html"
    ]
  },
  {
    "title": "女巫不曾消失：从欧洲猎巫到万圣节的女性符号",
    "href": "article-02.html",
    "date": "2026-09-02",
    "dateLabel": "2026年9月2日",
    "description": "从欧洲猎巫运动与《醋汤姆》出发，重新理解女巫符号背后的女性历史，以及当代社会对女性的规训。",
    "image": "assets/covers/issue02.webp",
    "imageAlt": "Monstrous Regiment于1976年演出的《Vinegar Tom》黑白剧照",
    "theme": "issue02",
    "tags": [
      "女性主义",
      "历史文化"
    ],
    "related": [
      "article-03.html",
      "article-01.html"
    ]
  },
  {
    "title": "她不是谁的“小姐”，她只是她自己",
    "href": "article-01.html",
    "date": "2026-08-26",
    "dateLabel": "2026年8月26日",
    "description": "从《Enola Holmes》出发，聊聊女性主体性、自我选择，以及社会期待如何影响一个人的人生。",
    "image": "assets/covers/issue01.webp",
    "imageAlt": "电影《Enola Holmes》系列第一部官方海报",
    "theme": "issue01",
    "tags": [
      "女性主义",
      "自我成长"
    ],
    "related": [
      "article-02.html",
      "article-03.html"
    ]
  }
];

function articleCard(article, index, interactiveTags = false) {
  const item = document.createElement("article");
  item.className = "article-list-item";
  item.dataset.articleTheme = article.theme || "";
  const issueNumber = Number((article.href.match(/article-(\d+)\.html/) || [null, String(index + 1)])[1]);
  const image = article.image ? `
    <a class="article-list-image" href="${article.href}" tabindex="-1" aria-hidden="true">
      <span class="cover-issue">${String(issueNumber).padStart(2, "0")}</span>
      <img src="${article.image}" alt="${article.imageAlt || ""}" loading="lazy" decoding="async">
    </a>` : "";
  const date = article.date && article.dateLabel ? `<time class="article-list-date" datetime="${article.date}">${article.dateLabel}</time>` : "";
  const issue = `<span class="article-issue" aria-label="第${issueNumber}期"><span class="article-issue-prefix">第</span><span class="article-issue-number">${issueNumber}</span><span class="article-issue-suffix">期</span></span>`;
  const tags = (article.tags || []).map(tag => interactiveTags
    ? `<button class="article-tag" type="button" data-filter-tag="${tag}" aria-label="按标签筛选：${tag}">${tag}</button>`
    : `<span class="article-tag">${tag}</span>`).join("");
  item.innerHTML = `${image}<div class="article-list-copy">
    <div class="article-list-meta">${issue}${date}</div>
    <h3><a href="${article.href}">${article.title}</a></h3><p>${article.description || ""}</p>
    <div class="article-card-tags" aria-label="文章标签">${tags}</div>
  </div>`;
  return item;
}

// One-line editor's note per topic family (shown when a tag filter is active).
const tagNotes = {
  "女性主义": "关于女性处境、选择与主体性的追问",
  "社会观察": "拆开那些被当作理所当然的日常结构",
  "亲密关系": "爱情、友谊与亲密，如何在现实里被重新定义",
  "自我成长": "关于自律、快乐，以及如何与自己相处",
  "文学艺术": "电影、小说、诗歌与歌词里的女性与人生",
  "历史文化": "猎巫、红楼与那些被时间掩埋的细节"
};

document.addEventListener("DOMContentLoaded", () => {
  const ordered = [...articles].sort((a,b) => b.date.localeCompare(a.date));
  const latest = document.querySelector("[data-latest-articles]");
  const archive = document.querySelector("[data-all-articles]");
  if (latest) { latest.replaceChildren(); ordered.slice(0,3).forEach((a,i)=>latest.appendChild(articleCard(a,i))); }
  if (!archive) return;
  archive.replaceChildren();
  ordered.forEach((a,i)=>archive.appendChild(articleCard(a,i,true)));

  const search=document.querySelector("[data-article-search]");
  const count=document.querySelector("[data-article-count]");
  const empty=document.querySelector("[data-article-empty]");
  const activeLabel=document.querySelector("[data-active-filter-label]");
  const reset=document.querySelector("[data-reset-article-filters]");
  const tagHost=document.querySelector("[data-tag-filters]");
  let activeTag="", bodyIndex={}, bodyIndexPromise=null, version=0;

  // Shareable tag views: articles.html?tag=女性主义
  try{
    const preset=new URLSearchParams(location.search).get("tag");
    if(preset&&ordered.some(article=>(article.tags||[]).includes(preset)))activeTag=preset;
  }catch(error){}

  // Editorial note shown under the filter status when a tag is active
  let tagNote=document.querySelector("[data-tag-note]");
  if(!tagNote&&activeLabel&&activeLabel.parentElement){
    tagNote=document.createElement("p");
    tagNote.className="article-tag-note";
    tagNote.setAttribute("data-tag-note","");
    tagNote.hidden=true;
    activeLabel.parentElement.insertAdjacentElement("afterend",tagNote);
  }

  function applyTagFilter(tag){
    activeTag=activeTag===tag?"":tag;
    updateResults();
  }

  if(tagHost){
    const allTags=[...new Set(ordered.flatMap(article=>article.tags||[]))].sort((a,b)=>a.localeCompare(b,"zh-CN"));
    tagHost.replaceChildren();
    allTags.forEach(tag=>{
      const button=document.createElement("button");
      button.type="button";
      button.className="article-filter-chip article-tag-filter-chip";
      button.textContent=tag;
      button.dataset.filterTag=tag;
      button.setAttribute("aria-pressed","false");
      tagHost.appendChild(button);
    });
  }

  const loadBodyIndex=()=>{
    if(bodyIndexPromise)return bodyIndexPromise;
    bodyIndexPromise=Promise.all(ordered.map(async article=>{
      try{
        const response=await fetch(article.href,{credentials:"same-origin"});
        if(!response.ok)return;
        const html=await response.text();
        const page=new DOMParser().parseFromString(html,"text/html");
        const content=page.querySelector(".essay-content")||page.querySelector("main");
        bodyIndex[article.href]=(content?.textContent||"").replace(/\s+/g," ").toLocaleLowerCase();
      }catch(error){bodyIndex[article.href]="";}
    }));
    return bodyIndexPromise;
  };

  const updateResults=async()=>{
    const current=++version;
    const query=(search?.value||"").trim().toLocaleLowerCase();
    const terms=query.split(/\s+/).filter(Boolean);
    if(terms.length&&!Object.keys(bodyIndex).length){
      if(count)count.textContent="正在检索正文…";
      await loadBodyIndex();
      if(current!==version)return;
    }
    let visible=0;
    archive.querySelectorAll(".article-list-item").forEach((item,index)=>{
      const article=ordered[index];
      const text=[article.title,article.description,article.dateLabel,...(article.tags||[]),bodyIndex[article.href]||""].join(" ").toLocaleLowerCase();
      const match=terms.every(term=>text.includes(term))&&
        (!activeTag||(article.tags||[]).includes(activeTag));
      item.hidden=!match; if(match)visible++;
      let jump=item.querySelector(".article-search-open");
      if(terms.length&&match){
        if(!jump){jump=document.createElement("a");jump.className="article-search-open";item.querySelector(".article-list-copy")?.appendChild(jump);}
        jump.href=article.href+"?q="+encodeURIComponent(query)+"#bodycopy";
        jump.textContent="查看正文匹配位置 →";
        jump.hidden=false;
      }else if(jump){jump.hidden=true;}
    });
    if(count)count.textContent=String(visible);
    if(empty)empty.hidden=visible!==0;
    if(activeLabel){
      const selected=[];
      if(activeTag)selected.push("#"+activeTag);
      activeLabel.textContent=selected.length?"当前筛选："+selected.join(" · "):"按标签浏览，也可以搜索标题、标签和正文";
    }
    if(tagNote){
      if(activeTag){
        tagNote.hidden=false;
        const name=document.createElement("strong");
        name.textContent=activeTag;
        const text=document.createElement("span");
        text.textContent=`${tagNotes[activeTag]||"这个标签下的文章"} · 共 ${visible} 篇`;
        tagNote.replaceChildren(name,text);
      }else{
        tagNote.hidden=true;
      }
    }
    try{
      const url=new URL(location.href);
      if(activeTag)url.searchParams.set("tag",activeTag);else url.searchParams.delete("tag");
      history.replaceState(null,"",url.pathname+url.search+url.hash);
    }catch(error){}
    tagHost?.querySelectorAll("[data-filter-tag]").forEach(button=>button.setAttribute("aria-pressed",String(button.dataset.filterTag===activeTag)));
  };
  search?.addEventListener("input",updateResults);

  // Use one capture-phase handler for both filter chips and tags inside article rows.
  // This avoids nested/delegated click handlers cancelling each other's state.
  document.addEventListener("click",event=>{
    const button=event.target.closest("button[data-filter-tag]");
    if(!button || !archive.contains(button) && !tagHost?.contains(button))return;
    event.preventDefault();
    event.stopPropagation();
    applyTagFilter(button.dataset.filterTag);
    if(button.closest(".article-card-tags")){
      document.querySelector(".article-search")?.scrollIntoView({behavior:"smooth",block:"nearest"});
    }
  },true);
  reset?.addEventListener("click",()=>{
    if(search)search.value=""; activeTag=""; updateResults();
  });
  updateResults();
});
