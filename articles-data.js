/* Article catalogue: one source of truth for home cards, archive filters and search. */
const articles = [
  {
    "title": "当女性有了权力，世界就有了母亲",
    "href": "article-21.html",
    "date": "2026-12-29",
    "dateLabel": "2026年12月29日",
    "description": "从马拉维高级酋长特蕾莎·卡辛达莫托反对童婚、推动女孩重返校园的故事出发，思考女性权力、教育与主体性。",
    "image": "https://www.aljazeera.com/wp-content/uploads/2016/03/b54f8a77d1aa479399009a503e27fc6a_18.jpeg?quality=80&resize=770%2C513",
    "imageAlt": "马拉维高级酋长特蕾莎·卡辛达莫托，摄影：Hannah McNeish / Al Jazeera",
    "theme": "issue21",
    "tags": ["女性主义","社会观察"],
    "related": [
      "article-02.html",
      "article-05.html",
      "article-04.html"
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
