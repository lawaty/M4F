"use client";
import {useEffect,useMemo,useState} from "react";
import {useM4FData} from "@/platform/data/provider-context";
import type {CommunityContentType,CommunityFeedItem} from "@/platform/data/contracts";

const typeLabels:Record<CommunityContentType,string>={funny:"ضحك وميمز",gameplay:"Gameplay",highlight:"Highlights",guide:"نصائح وأدلة",general:"عام"};
const filterLabels={all:"الكل",...typeLabels};
const contentTypes:CommunityContentType[]=["funny","gameplay","highlight","guide","general"];
const intentLabels={general:"عام",question:"سؤال",discussion:"نقاش",analysis_request:"طلب تحليل",analysis_share:"تحليل"};
const filters:["all",...CommunityContentType[]]=["all",...contentTypes];

export function CommunityPage(){
 const {community}=useM4FData();
 const [items,setItems]=useState<CommunityFeedItem[]>([]);
 const [loading,setLoading]=useState(true);
 const [filter,setFilter]=useState<(typeof filters)[number]>("all");
 const [composerOpen,setComposerOpen]=useState(false);
 const [body,setBody]=useState("");
 const [contentType,setContentType]=useState<CommunityContentType>("general");
 const [mediaUrl,setMediaUrl]=useState("");\n const [mediaKind,setMediaKind]=useState<"image"|"video">("image");
 const [liked,setLiked]=useState<string[]>([]);
 useEffect(()=>{let live=true;community.feed().then(data=>{if(live){setItems(data);setLoading(false)}}).catch(()=>setLoading(false));return()=>{live=false}},[community]);
 const visible=useMemo(()=>filter==="all"?items:items.filter(item=>item.contentType===filter),[filter,items]);
 function publish(){
  if(!body.trim()&&!mediaUrl.trim())return;
  const item:CommunityFeedItem={id:crypto.randomUUID(),intent:"general",contentType,title:body.trim().slice(0,90)||typeLabels[contentType],excerpt:body.trim(),author:{id:"demo-member",displayName:"Lawaty",handle:"@lawaty",avatarInitials:"ل",membershipLabel:"عضو جديد"},topic:"Community",publishedAt:"الآن",responseCount:0,likesCount:0,mediaUrl:mediaUrl.trim()||undefined,isVideo:mediaUrl.trim()?mediaKind==="video":false};
  setItems(current=>[item,...current]);setBody("");setMediaUrl("");setMediaKind("image");setComposerOpen(false);setFilter("all");
 }
 return <>
  <header className="workspace-page-header community-heading"><div><span className="workspace-eyebrow">M4F COMMUNITY</span><h1>المجتمع بتاعك، بطريقتك.</h1><p>اتفرج، شارك لحظاتك، اضحك، اتعلم، وناقش لاعبين شبهك.</p></div><button className="workspace-button" onClick={()=>setComposerOpen(v=>!v)}>＋ شارك حاجة</button></header>
  <section className="community-stories" aria-label="استكشف أنواع المحتوى">
   <div className="community-story story-funny"><span>😂</span><b>ميمز وضحك</b></div><div className="community-story story-gameplay"><span>🎮</span><b>Gameplay</b></div><div className="community-story story-highlight"><span>🔥</span><b>Highlights</b></div><div className="community-story story-guides"><span>🧠</span><b>Tips & Guides</b></div>
  </section>
  {composerOpen&&<section className="workspace-card community-composer"><div className="composer-top"><span className="workspace-avatar">ل</span><b>شارك المجتمع لحظة من لعبك</b></div><textarea value={body} onChange={e=>setBody(e.target.value)} placeholder="إيه اللي حصل في الماتش؟ عندك لقطة جامدة؟ ميم تستاهل المشاركة؟" /><div className="composer-fields"><select value={contentType} onChange={e=>setContentType(e.target.value as CommunityContentType)}>{contentTypes.map(x=><option key={x} value={x}>{typeLabels[x]}</option>)}</select><input value={mediaUrl} onChange={e=>setMediaUrl(e.target.value)} placeholder="رابط صورة أو فيديو (اختياري)" /><select value={mediaKind} onChange={e=>setMediaKind(e.target.value as "image"|"video")}><option value="image">صورة</option><option value="video">فيديو MP4</option></select></div><div className="composer-actions"><span>النشر التجريبي محفوظ داخل الجلسة الحالية.</span><button className="workspace-button" onClick={publish} disabled={!body.trim()&&!mediaUrl.trim()}>نشر</button></div></section>}
  <nav className="community-filters" aria-label="تصفية المنشورات">{filters.map(x=><button key={x} className={filter===x?"selected":""} onClick={()=>setFilter(x)}>{filterLabels[x]}</button>)}</nav>
  <div className="community-feed-heading"><h2>من المجتمع</h2><span>محتوى من لاعبين M4F</span></div>
  {loading?<div className="workspace-empty">جاري تحميل المنشورات...</div>:visible.length===0?<div className="workspace-empty">مفيش منشورات في التصنيف ده لسه. كن أول واحد يشارك.</div>:<div className="community-feed">{visible.map(item=><article className="community-post" key={item.id}>
   <div className="community-post-head"><span className="workspace-avatar">{item.author.avatarInitials}</span><div className="community-author"><b>{item.author.displayName}</b><small>{item.author.membershipLabel} · {item.publishedAt}</small></div><span className="workspace-tag">{typeLabels[item.contentType]}</span></div>
   {item.title&&<h3>{item.title}</h3>}{item.excerpt&&<p className="community-post-copy">{item.excerpt}</p>}
   {item.mediaUrl&&<div className="community-media">{item.isVideo?<video controls playsInline preload="metadata"><source src={item.mediaUrl}/></video>:<img src={item.mediaUrl} alt={item.mediaAlt||"محتوى مشارك من المجتمع"} loading="lazy"/>}</div>}
   <div className="community-post-meta"><span>#{item.topic}</span>{item.hero&&<span>{item.hero}</span>}{item.rank&&<span>{item.rank}</span>}</div>
   <div className="community-post-actions"><button onClick={()=>setLiked(v=>v.includes(item.id)?v.filter(id=>id!==item.id):[...v,item.id])}>{liked.includes(item.id)?"♥":"♡"} إعجاب · {item.likesCount+(liked.includes(item.id)?1:0)}</button><button>◯ تعليق · {item.responseCount}</button><button>↗ مشاركة</button><span>{intentLabels[item.intent]}</span></div>
  </article>)}</div>}
 </>;
}
