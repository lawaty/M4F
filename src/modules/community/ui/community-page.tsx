"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useM4FData } from "@/platform/data/provider-context";
import { useDemoWorkflows } from "@/platform/demo/demo-workflows";
import Link from "next/link";
import { createSocialPost } from "../domain/social-post";
import { createCommunityComment, type CommunityComment } from "../domain/comment";
import type { CommunityContentType, CommunityFeedItem, CommunityIntent } from "@/platform/data/contracts";
import type { SocialPost } from "../domain/social-post";
import type {Topic} from "@/modules/discovery/domain/topic";

const typeLabels:Record<CommunityContentType,string>={funny:"ضحك وميمز",gameplay:"Gameplay",highlight:"Highlights",guide:"نصائح وأدلة",general:"عام"};
const intentLabels:Record<CommunityIntent,string>={general:"مشاركة",question:"سؤال",discussion:"نقاش",analysis_request:"طلب تحليل",analysis_share:"تحليل"};
const contentTypes:CommunityContentType[]=["funny","gameplay","highlight","guide","general"];
const intents:CommunityIntent[]=["general","question","discussion","analysis_request","analysis_share"];
type FeedMode="for-you"|"following"|"latest";
const mediaKey="m4f:community:posts:v2";
function toFeedItem(post:SocialPost):CommunityFeedItem{
 const contentType:CommunityContentType=post.category==="guide_tip"?"guide":post.category;
 const media=post.media[0];
 return {id:post.id,intent:post.intent,contentType,title:post.caption.slice(0,90)||typeLabels[contentType],excerpt:post.caption,author:{id:post.authorId,displayName:post.authorId==="demo-member"?"Lawaty":post.authorId,handle:"@"+post.authorId,avatarInitials:post.authorId.slice(0,1).toUpperCase(),membershipLabel:"عضو جديد"},topic:post.topics[0]||"Community",topics:post.topics,publishedAt:"الآن",responseCount:0,likesCount:0,mediaUrl:media?.url,isVideo:media?.kind==="video",mediaAlt:media?.alt};
}
const commentsKey="m4f:community:comments:v1";
function normalizeComments(value:unknown):Record<string,CommunityComment[]>{if(!value||typeof value!=="object")return {};const result:Record<string,CommunityComment[]>={};for(const [postId,entries] of Object.entries(value as Record<string,unknown>)){if(!Array.isArray(entries))continue;result[postId]=entries.flatMap((entry,index)=>typeof entry==="string"?[{id:"legacy:"+postId+":"+index,authorId:"legacy",body:entry,createdAt:""}]:entry&&typeof entry==="object"&&typeof (entry as CommunityComment).body==="string"?[entry as CommunityComment]:[]);}return result;}
const memberStorageKey=(name:string,memberId:string)=>`m4f:community:${name}:${memberId}:v1`;
function relativePublishedAt(value:string):number{
 const direct=Date.parse(value);if(Number.isFinite(direct))return direct;
 const normalized=value.replace(/[٠-٩]/g,digit=>String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));
 if(normalized.includes("الآن"))return Date.now();
 const amount=Number(normalized.match(/\d+/)?.[0]||0);
 if(normalized.includes("دقيقة"))return Date.now()-amount*60_000;
 if(normalized.includes("ساعة"))return Date.now()-amount*3_600_000;
 if(normalized.includes("يوم"))return Date.now()-amount*86_400_000;
 return 0;
}

export function CommunityPage(){
 const {community}=useM4FData();
 const {socialPosts,topics,principal}=useDemoWorkflows();
 const [items,setItems]=useState<CommunityFeedItem[]>([]);
 const [availableTopics,setAvailableTopics]=useState<Topic[]>([]);
 const [selectedTopicIds,setSelectedTopicIds]=useState<string[]>([]);
 const [loading,setLoading]=useState(true);
 const [loadError,setLoadError]=useState(false);
 const [feedRetry,setFeedRetry]=useState(0);
 const [filter,setFilter]=useState<"all"|CommunityContentType>("all");
 const [feedMode,setFeedMode]=useState<FeedMode>("for-you");
 const [composerOpen,setComposerOpen]=useState(false);
 const [publishing,setPublishing]=useState(false);
 const [body,setBody]=useState("");
 const [contentType,setContentType]=useState<CommunityContentType>("general");
 const [intent,setIntent]=useState<CommunityIntent>("general");
 const [mediaUrl,setMediaUrl]=useState("");
 const [mediaAlt,setMediaAlt]=useState("");
 const [uploadingMedia,setUploadingMedia]=useState(false);
 const uploadReader=useRef<FileReader|null>(null);
 const [mediaKind,setMediaKind]=useState<"image"|"video">("image");
 const [error,setError]=useState("");
 const [liked,setLiked]=useState<string[]>([]);
 const [saved,setSaved]=useState<string[]>([]);
 const [following,setFollowing]=useState<string[]>([]);
 const [commentingOn,setCommentingOn]=useState<string|null>(null);
 const [commentDraft,setCommentDraft]=useState("");
 const [editingPostId,setEditingPostId]=useState<string|null>(null);
 const [editDraft,setEditDraft]=useState("");
 const [comments,setComments]=useState<Record<string,CommunityComment[]>>({});
 const [failedMedia,setFailedMedia]=useState<string[]>([]);
 const [ready,setReady]=useState(false);
 const [interactionLoadedFor,setInteractionLoadedFor]=useState<string|null>(null);
 useEffect(()=>()=>{const reader=uploadReader.current;uploadReader.current=null;reader?.abort();},[]);
 useEffect(()=>{let live=true;setLoading(true);setLoadError(false);Promise.all([community.feed(),socialPosts.list(),topics.list()]).then(([data,repositoryPosts,topicItems])=>{if(!live)return;setAvailableTopics(topicItems);try{const stored=localStorage.getItem(mediaKey);const own=stored?JSON.parse(stored) as CommunityFeedItem[]:repositoryPosts.map(toFeedItem);let hidden:string[]=[];try{hidden=JSON.parse(localStorage.getItem("m4f:moderation:hidden-content:v1")||"[]");}catch{}const removed=new Set(hidden);setItems([...own,...data].filter(item=>!removed.has(item.id)));}catch{setItems([...repositoryPosts.map(toFeedItem),...data]);}setLoading(false);setReady(true);}).catch(()=>{if(live){setLoadError(true);setLoading(false);}});return()=>{live=false}},[community,socialPosts,topics,feedRetry]);
 useEffect(()=>{if(ready){try{localStorage.setItem(mediaKey,JSON.stringify(items.filter(item=>item.id.startsWith("demo:"))));if(interactionLoadedFor!==principal.memberId)return;localStorage.setItem(memberStorageKey("likes",principal.memberId),JSON.stringify(liked));localStorage.setItem(memberStorageKey("saved",principal.memberId),JSON.stringify(saved));localStorage.setItem(memberStorageKey("following",principal.memberId),JSON.stringify(following));localStorage.setItem(commentsKey,JSON.stringify(comments));}catch{setError("مساحة التخزين التجريبية ممتلئة؛ تعذر حفظ بعض التغييرات.");}}},[items,ready,liked,saved,following,comments,interactionLoadedFor,principal.memberId]);
 useEffect(()=>{setInteractionLoadedFor(null);try{const legacy=(name:string)=>principal.memberId==="demo-member"?localStorage.getItem(`m4f:community:${name}:v1`):null;setLiked(JSON.parse(localStorage.getItem(memberStorageKey("likes",principal.memberId))||legacy("likes")||"[]"));setSaved(JSON.parse(localStorage.getItem(memberStorageKey("saved",principal.memberId))||legacy("saved")||"[]"));setFollowing(JSON.parse(localStorage.getItem(memberStorageKey("following",principal.memberId))||legacy("following")||"[]"));setComments(normalizeComments(JSON.parse(localStorage.getItem(commentsKey)||"{}")));}catch{setLiked([]);setSaved([]);setFollowing([]);setComments({});}setInteractionLoadedFor(principal.memberId);},[principal.memberId]);
 const visible=useMemo(()=>{let result=filter==="all"?items:items.filter(item=>item.contentType===filter);if(feedMode==="following")result=result.filter(item=>following.includes(item.author.id));if(feedMode==="latest")result=[...result].sort((a,b)=>relativePublishedAt(b.publishedAt)-relativePublishedAt(a.publishedAt));return result;},[filter,items,feedMode,following]);
 async async function publish(){
  setError("");
  if(!principal.authenticated||principal.verified===false){setError("يلزم تسجيل الدخول وتأكيد الحساب قبل المشاركة.");return;}
  const domainCategory=contentType==="guide"?"guide_tip":contentType;
  const result=createSocialPost({authorId:principal.memberId,caption:body,category:domainCategory as "funny"|"gameplay"|"highlight"|"guide_tip"|"general",intent,media:mediaUrl.trim()?[{kind:mediaKind,url:mediaUrl.trim(),alt:"محتوى MLBB مشارك من المجتمع"}]:[],topics:selectedTopicIds.map(id=>availableTopics.find(topic=>topic.id===id)?.name||"").filter(Boolean)},"demo:"+principal.memberId+":"+crypto.randomUUID(),new Date().toISOString());
  if(!result.ok){setError(result.error==="invalid_media_url"?"رابط الصورة أو الفيديو غير صالح.":result.error==="caption_too_long"?"النص أطول من المسموح.":"أضف نصاً أو صورة أو فيديو قبل النشر.");return;}
  setPublishing(true);
  try{await socialPosts.save(result.post);}catch{setPublishing(false);setError("تعذر حفظ المنشور في مساحة العرض المحلية. تحقق من المساحة المتاحة ثم حاول مجدداً.");return;}
  setPublishing(false);
  const item:CommunityFeedItem={id:result.post.id,intent:result.post.intent,contentType,title:body.trim().slice(0,90)||typeLabels[contentType],excerpt:result.post.caption,author:{id:principal.memberId,displayName:principal.memberId==="demo-member"?"Lawaty":principal.memberId,handle:"@"+principal.memberId,avatarInitials:principal.memberId.slice(0,1).toUpperCase(),membershipLabel:principal.teamMember?"M4F Expert Team Member":"عضو جديد"},topic:result.post.topics[0]||"Community",topics:result.post.topics,publishedAt:"الآن",responseCount:0,likesCount:0,mediaUrl:result.post.media[0]?.url,mediaAlt:result.post.media[0]?.alt,isVideo:result.post.media[0]?.kind==="video"};
  setItems(current=>[item,...current]);setBody("");setMediaUrl("");setMediaAlt("");setMediaKind("image");setSelectedTopicIds([]);setComposerOpen(false);setFilter("all");setFeedMode("for-you");
 }
 function savePostEdit(postId:string){const value=editDraft.trim();if(!value){setError("لا يمكن حفظ منشور فارغ.");return;}setItems(current=>current.map(item=>item.id===postId&&item.author.id===principal.memberId?{...item,title:value.slice(0,90),excerpt:value}:item));setEditingPostId(null);setEditDraft("");setError("تم تحديث المنشور في بيانات العرض المحلية.");}
 function deletePost(postId:string){if(!window.confirm("هل تريد حذف هذا المنشور من بيانات العرض المحلية؟"))return;setItems(current=>current.filter(item=>!(item.id===postId&&item.author.id===principal.memberId)));setLiked(current=>current.filter(id=>id!==postId));setSaved(current=>current.filter(id=>id!==postId));setComments(current=>{const next={...current};delete next[postId];return next;});setError("تم حذف المنشور من بيانات العرض المحلية.");}
 function addComment(postId:string){try{const comment=createCommunityComment({id:crypto.randomUUID(),body:commentDraft,createdAt:new Date().toISOString()},principal);setComments(current=>({...current,[postId]:[...(current[postId]||[]),comment]}));setCommentDraft("");setCommentingOn(null);}catch(error){setError(error instanceof Error?error.message:"تعذر إضافة التعليق.");}}
 async function share(item:CommunityFeedItem){const url=typeof window!=="undefined"?window.location.origin+"/posts/"+item.id:"";try{await navigator.clipboard.writeText(url);setError("تم نسخ رابط المشاركة.");}catch{setError(url?"تعذر النسخ تلقائياً. انسخ الرابط من شريط العنوان بعد فتح المنشور.":"تعذر إنشاء رابط المشاركة.");}}
 return <>
  <header className="workspace-page-header community-heading"><div><span className="workspace-eyebrow">M4F COMMUNITY</span><h1>المجتمع بتاعك، بطريقتك.</h1><p>اتفرج، شارك لحظاتك، اضحك، اتعلم، وناقش لاعبين شبهك.</p></div>{principal.authenticated&&principal.verified!==false?<button className="workspace-button" onClick={()=>setComposerOpen(v=>!v)}>＋ شارك حاجة</button>:<Link className="workspace-button" href="/login?next=/">سجّل الدخول للمشاركة</Link>}</header>
  {error&&!composerOpen&&<p role="status" className="workspace-notice">{error}</p>}
  <section className="community-stories" aria-label="استكشف أنواع المحتوى">
   <button className="community-story story-funny" aria-pressed={filter==="funny"} onClick={()=>setFilter("funny")}><span>😂</span><b>ميمز وضحك</b></button><button className="community-story story-gameplay" aria-pressed={filter==="gameplay"} onClick={()=>setFilter("gameplay")}><span>🎮</span><b>Gameplay</b></button><button className="community-story story-highlight" aria-pressed={filter==="highlight"} onClick={()=>setFilter("highlight")}><span>🔥</span><b>Highlights</b></button><button className="community-story story-guides" aria-pressed={filter==="guide"} onClick={()=>setFilter("guide")}><span>🧠</span><b>Tips & Guides</b></button>
  </section>
  {composerOpen&&<section className="workspace-card community-composer"><div className="composer-top"><span className="workspace-avatar">ل</span><b>شارك المجتمع لحظة من لعبك</b></div><textarea value={body} maxLength={5000} onChange={e=>setBody(e.target.value)} placeholder="إيه اللي حصل في الماتش؟ عندك لقطة جامدة؟ ميم تستاهل المشاركة؟"/><div className="composer-fields"><label>نوع المحتوى<select value={contentType} onChange={e=>setContentType(e.target.value as CommunityContentType)}>{contentTypes.map(x=><option key={x} value={x}>{typeLabels[x]}</option>)}</select></label><label>نوع المشاركة<select value={intent} onChange={e=>setIntent(e.target.value as CommunityIntent)}>{intents.map(x=><option key={x} value={x}>{intentLabels[x]}</option>)}</select></label><label>المواضيع المرتبطة<select multiple size={3} value={selectedTopicIds} onChange={event=>setSelectedTopicIds(Array.from(event.target.selectedOptions).map(option=>option.value))}>{availableTopics.map(topic=><option key={topic.id} value={topic.id}>{topic.name}</option>)}</select><small>يمكن اختيار أكثر من موضوع باستخدام Ctrl أو Command.</small></label><label className="composer-media-url">رابط صورة أو فيديو<input value={mediaUrl.startsWith("data:")?"":mediaUrl} onChange={e=>setMediaUrl(e.target.value)} placeholder="https://..."/></label><label>رفع صورة (حتى 2MB)<input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={e=>{const file=e.target.files?.[0];if(!file)return;uploadReader.current?.abort();if(file.size>2*1024*1024){setError("حجم الصورة يجب ألا يتجاوز 2MB في النسخة التجريبية.");e.currentTarget.value="";return;}if(!["image/png","image/jpeg","image/webp","image/gif"].includes(file.type)){setError("الصيغ المدعومة: PNG وJPEG وWebP وGIF.");e.currentTarget.value="";return;}uploadReader.current?.abort();const reader=new FileReader();uploadReader.current=reader;setUploadingMedia(true);reader.onload=()=>{if(uploadReader.current!==reader)return;uploadReader.current=null;setUploadingMedia(false);if(typeof reader.result==="string"){setMediaUrl(reader.result);setMediaAlt(file.name.replace(/\.[^.]+$/,""));setMediaKind("image");setError("");}};reader.onerror=()=>{if(uploadReader.current!==reader)return;uploadReader.current=null;setUploadingMedia(false);setError("تعذر قراءة الصورة.");};reader.onabort=()=>{if(uploadReader.current===reader){uploadReader.current=null;setUploadingMedia(false);}};reader.readAsDataURL(file);}}/></label><label>صيغة الوسائط<select value={mediaKind} onChange={e=>{const next=e.target.value as "image"|"video";setMediaKind(next);if(next==="video"&&(uploadingMedia||mediaUrl.startsWith("data:"))){const reader=uploadReader.current;uploadReader.current=null;reader?.abort();setUploadingMedia(false);setMediaUrl("");setMediaAlt("");}}}><option value="image">صورة</option><option value="video">فيديو</option></select></label></div>{uploadingMedia&&<button type="button" className="workspace-button secondary" onClick={()=>{const reader=uploadReader.current;uploadReader.current=null;reader?.abort();setUploadingMedia(false);}}>إلغاء تجهيز الصورة</button>}{mediaUrl&&mediaKind==="image"&&<img className="community-composer-preview" src={mediaUrl} alt={mediaAlt.trim()||"معاينة الصورة قبل النشر"}/>}{mediaUrl&&<label className="composer-media-alt">وصف الوسائط لقارئات الشاشة<input value={mediaAlt} maxLength={240} onChange={e=>setMediaAlt(e.target.value)} placeholder="صف ما يظهر في الصورة أو الفيديو باختصار"/></label>}{mediaUrl&&<button type="button" className="workspace-button secondary" onClick={()=>{uploadReader.current?.abort();setMediaUrl("");setMediaAlt("");setUploadingMedia(false);}}>إزالة الوسائط</button>}{mediaKind==="video"&&<p className="workspace-muted">رفع ملفات الفيديو غير متاح في هذه النسخة. استخدم رابط فيديو مباشر يمكن للمتصفح تشغيله؛ قد تختلف الصيغ المدعومة حسب المصدر.</p>}{error&&<p role="alert" className="auth-error">{error}</p>}<div className="composer-actions"><span>نشر تجريبي محلي · {body.length}/5000</span><button className="workspace-button" onClick={publish} disabled={publishing||uploadingMedia||(!body.trim()&&!mediaUrl.trim())}>{uploadingMedia?"جارٍ تجهيز الصورة...":publishing?"جارٍ النشر...":"نشر"}</button></div></section>}
  <nav className="community-feed-modes" aria-label="نوع الخلاصة">{([["for-you","الرئيسية"],["following","المتابَعون"],["latest","الأحدث"]] as [FeedMode,string][]).map(([key,label])=><button key={key} className={feedMode===key?"selected":""} aria-pressed={feedMode===key} onClick={()=>setFeedMode(key)}>{label}</button>)}</nav>
  <nav className="community-filters" aria-label="تصفية المنشورات">{(["all",...contentTypes] as ("all"|CommunityContentType)[]).map(x=><button key={x} className={filter===x?"selected":""} aria-pressed={filter===x} onClick={()=>setFilter(x)}>{x==="all"?"الكل":typeLabels[x]}</button>)}</nav>
  <div className="community-feed-heading"><h2>من المجتمع</h2><span>{visible.length} منشور</span></div>
  {loading?<div aria-busy="true"><p className="workspace-loading-label">جاري تحميل المنشورات</p>{[1,2,3].map(index=><div className="workspace-skeleton-card" key={index}><span className="workspace-skeleton workspace-skeleton-line medium"/><span className="workspace-skeleton workspace-skeleton-line long"/><span className="workspace-skeleton workspace-skeleton-block"/></div>)}</div>:loadError?<div className="workspace-empty">تعذر تحميل المنشورات. <button onClick={()=>{setFeedRetry(value=>value+1);}}>إعادة المحاولة</button></div>:visible.length===0?<div className="workspace-empty">{feedMode==="following"?"لسه مش بتتابع أي لاعب ظاهر هنا. تابع صناع المحتوى من المنشورات.":"مفيش منشورات في التصنيف ده لسه. كن أول واحد يشارك."}<button className="workspace-button" onClick={()=>{setFilter("all");setFeedMode("for-you");}}>عرض كل المنشورات</button></div>:<div className="community-feed">{visible.map(item=><article className="community-post" key={item.id}>
   <div className="community-post-head"><span className="workspace-avatar">{item.author.avatarInitials}</span><div className="community-author"><b>{item.author.displayName}</b><small>{item.author.membershipLabel} · {item.publishedAt}</small></div><span className="workspace-tag">{typeLabels[item.contentType]}</span>{item.author.id!==principal.memberId&&<button className="community-follow" aria-pressed={following.includes(item.author.id)} disabled={!principal.authenticated||principal.verified===false} onClick={()=>setFollowing(current=>current.includes(item.author.id)?current.filter(id=>id!==item.author.id):[...current,item.author.id])}>{following.includes(item.author.id)?"متابَع":"＋ متابعة"}</button>}</div>
   {editingPostId===item.id?<div className="community-comment-box"><textarea value={editDraft} maxLength={5000} onChange={event=>setEditDraft(event.target.value)} aria-label="تعديل نص المنشور"/><button className="workspace-button" onClick={()=>savePostEdit(item.id)} disabled={!editDraft.trim()}>حفظ التعديل</button><button className="workspace-button secondary" onClick={()=>{setEditingPostId(null);setEditDraft("");}}>إلغاء</button></div>:<>{item.title&&<h3>{item.title}</h3>}{item.excerpt&&<p className="community-post-copy">{item.excerpt}</p>}</>}
   {item.mediaUrl&&<div className="community-media">{failedMedia.includes(item.id)?<div className="community-media-fallback">تعذر تحميل الوسائط · المحتوى النصي ما زال متاحاً</div>:item.isVideo?<video aria-label={item.mediaAlt||item.title||"فيديو مشارك من المجتمع"} controls playsInline preload="metadata" onError={()=>setFailedMedia(v=>[...v,item.id])}><source src={item.mediaUrl}/></video>:<img src={item.mediaUrl} alt={item.mediaAlt||"محتوى مشارك من المجتمع"} loading="lazy" onError={()=>setFailedMedia(v=>[...v,item.id])}/>}</div>}
   <div className="community-post-meta"><span>#{item.topic}</span>{item.topics?.filter(topic=>topic!==item.topic).map(topic=><span key={topic}>#{topic}</span>)}{item.hero&&<span>{item.hero}</span>}{item.rank&&<span>{item.rank}</span>}<span>{intentLabels[item.intent]}</span></div>
   <div className="community-post-actions">{item.author.id===principal.memberId&&item.id.startsWith("demo:")&&<><button onClick={()=>{setEditingPostId(item.id);setEditDraft(item.excerpt);}}>تعديل</button><button onClick={()=>deletePost(item.id)}>حذف</button></>}<button disabled={!principal.authenticated||principal.verified===false} aria-pressed={liked.includes(item.id)} onClick={()=>setLiked(v=>v.includes(item.id)?v.filter(id=>id!==item.id):[...v,item.id])}>{liked.includes(item.id)?"♥":"♡"} إعجاب · {item.likesCount+(liked.includes(item.id)?1:0)}</button><button onClick={()=>setCommentingOn(commentingOn===item.id?null:item.id)}>◯ تعليق · {item.responseCount+(comments[item.id]?.length||0)}</button><button disabled={!principal.authenticated||principal.verified===false} aria-pressed={saved.includes(item.id)} onClick={()=>setSaved(v=>v.includes(item.id)?v.filter(id=>id!==item.id):[...v,item.id])}>{saved.includes(item.id)?"★ محفوظ":"☆ حفظ"}</button><button onClick={()=>share(item)}>↗ مشاركة</button><Link href={"/posts/"+item.id}>فتح المنشور ←</Link><span>{intentLabels[item.intent]}</span></div>
   {commentingOn===item.id&&<div className="community-comment-box"><input value={commentDraft} onChange={e=>setCommentDraft(e.target.value)} placeholder="اكتب تعليقك..." onKeyDown={e=>{if(e.key==="Enter")addComment(item.id)}}/><button className="workspace-button" onClick={()=>addComment(item.id)} disabled={!commentDraft.trim()||!principal.authenticated||principal.verified===false}>إرسال</button></div>}
   {(comments[item.id]||[]).map(comment=><p className="community-inline-comment" key={comment.id}><b>{comment.authorId===principal.memberId?"أنت":comment.authorId}:</b> {comment.body}</p>)}
  </article>)}</div>}
 </>;
}
