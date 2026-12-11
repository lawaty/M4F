"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { addComment, createPost, POST_TYPES, toggleReaction, type CommunityPost, type PostType } from "../domain/post";
import { DemoPostRepository } from "../infrastructure/demo-post-repository";

const repository = new DemoPostRepository();
const CURRENT_USER = "demo-current-user";
const labels: Record<PostType,string> = {general:"عام",question:"سؤال",discussion:"نقاش",analysis:"تحليل",guide:"دليل"};
const options = POST_TYPES.map(value=>({value,label:labels[value]}));
const authorName = (id:string) => id===CURRENT_USER ? "أنت" : id.replace("demo-","");
const dateLabel = (value:string) => new Intl.DateTimeFormat("ar-EG",{dateStyle:"medium",timeStyle:"short"}).format(new Date(value));

export function CommunityWorkspace() {
 const [posts,setPosts]=useState<CommunityPost[]>([]);
 const [loaded,setLoaded]=useState(false);
 const [body,setBody]=useState("");
 const [type,setType]=useState<PostType>("general");
 const [mediaUrl,setMediaUrl]=useState("");
 const [composerOpen,setComposerOpen]=useState(false);
 const [error,setError]=useState("");
 const [drafts,setDrafts]=useState<Record<string,string>>({});
 const [openComments,setOpenComments]=useState<string[]>([]);
 useEffect(()=>{let active=true;repository.list().then(items=>{if(active){setPosts(items);setLoaded(true)}});return()=>{active=false}},[]);
 async function persist(next:CommunityPost[]){setPosts(next);await repository.saveAll(next)}
 async function publish(event:FormEvent<HTMLFormElement>){
  event.preventDefault();setError("");
  const result=createPost({authorId:CURRENT_USER,body,type,mediaUrl},globalThis.crypto.randomUUID(),new Date().toISOString());
  if(!result.ok){setError(result.error==="body_required"?"اكتب حاجة أو أضف رابط صورة.":result.error==="body_too_long"?"المنشور أطول من ٥٠٠٠ حرف.":"رابط الوسائط غير صالح. استخدم HTTP أو HTTPS.");return}
  await persist([result.post,...posts]);setBody("");setMediaUrl("");setType("general");setComposerOpen(false);
 }
 async function react(post:CommunityPost){await persist(posts.map(item=>item.id===post.id?toggleReaction(post,CURRENT_USER):item))}
 async function comment(post:CommunityPost,event:FormEvent<HTMLFormElement>){
  event.preventDefault();const text=(drafts[post.id]??"").trim();if(!text)return;
  const updated=addComment(post,{id:globalThis.crypto.randomUUID(),authorId:CURRENT_USER,body:text,createdAt:new Date().toISOString()});
  setDrafts(current=>({...current,[post.id]:""}));await persist(posts.map(item=>item.id===post.id?updated:item));
 }
 return <main className="community-page social-community">
  <header className="community-header"><div><Link className="back-link" href="/">← الرئيسية</Link><span className="eyebrow">M4F COMMUNITY</span><h1>المجتمع <span>بيبدأ منك.</span></h1><p>مساحة للاعبين يشاركوا لقطاتهم، أفكارهم، أسئلتهم وتحليلاتهم — ونتعلم من بعض.</p></div><button className="primary-button" onClick={()=>setComposerOpen(v=>!v)}>{composerOpen?"إغلاق":"+ منشور جديد"}</button></header>
  <div className="social-layout"><section className="social-feed" aria-label="منشورات المجتمع">
   {composerOpen&&<form className="social-composer" onSubmit={publish}>
    <div className="composer-top"><div className="demo-avatar">أ</div><div><strong>شارك المجتمع</strong><span>إيه اللي عندك النهارده؟</span></div></div>
    <textarea aria-label="نص المنشور" value={body} onChange={e=>setBody(e.target.value)} maxLength={5000} rows={4} placeholder="شارك فكرة، اسأل سؤال، أو احكيلنا عن ماتش..."/>
    <div className="composer-options"><select aria-label="نوع المنشور" value={type} onChange={e=>setType(e.target.value as PostType)}>{options.map(o=><option value={o.value} key={o.value}>{o.label}</option>)}</select><input aria-label="رابط صورة اختياري" type="url" value={mediaUrl} onChange={e=>setMediaUrl(e.target.value)} placeholder="رابط صورة (اختياري)"/><button className="primary-button" type="submit">نشر</button></div>
    {error&&<p className="form-error" role="alert">{error}</p>}<div className="composer-hint">الوسائط حالياً عبر رابط مباشر فقط. رفع الملفات غير متاح في النسخة التجريبية.</div>
   </form>}
   <div className="feed-heading"><div><span className="eyebrow">PLAYER STORIES & KNOWLEDGE</span><h2>آخر المنشورات</h2></div><span>{loaded?posts.length.toLocaleString("ar-EG"):"—"} منشور</span></div>
   {posts.map(post=><article className="social-post" key={post.id}>
    <div className="post-author"><div className="post-avatar">{authorName(post.authorId).slice(0,1)}</div><div className="post-author-meta"><strong>{authorName(post.authorId)}</strong><span>{dateLabel(post.createdAt)}</span></div><span className="post-type">{labels[post.type]}</span></div>
    {post.body&&<p className="post-body">{post.body}</p>}
    {post.mediaUrl&&<a className="post-media-link" href={post.mediaUrl} target="_blank" rel="noreferrer"><img src={post.mediaUrl} alt="وسائط مرفقة بالمنشور"/><span>فتح الوسائط ↗</span></a>}
    <div className="post-actions"><button className={post.reactions.includes(CURRENT_USER)?"post-action active":"post-action"} onClick={()=>void react(post)} aria-pressed={post.reactions.includes(CURRENT_USER)}>♡ <span>{post.reactions.length.toLocaleString("ar-EG")}</span> إعجاب</button><button className="post-action" onClick={()=>setOpenComments(v=>v.includes(post.id)?v.filter(id=>id!==post.id):[...v,post.id])}>◯ <span>{post.comments.length.toLocaleString("ar-EG")}</span> تعليق</button><button className="post-action" onClick={()=>{void navigator.clipboard?.writeText(window.location.href)}}>↗ مشاركة</button></div>
    {openComments.includes(post.id)&&<div className="post-comments">{post.comments.map(item=><div className="post-comment" key={item.id}><strong>{authorName(item.authorId)}</strong><p>{item.body}</p></div>)}<form className="comment-form" onSubmit={e=>void comment(post,e)}><input value={drafts[post.id]??""} onChange={e=>setDrafts(v=>({...v,[post.id]:e.target.value}))} maxLength={1000} placeholder="اكتب تعليق..." aria-label="اكتب تعليق"/><button type="submit" disabled={!(drafts[post.id]??"").trim()}>إرسال</button></form></div>}
   </article>)}
   {loaded&&posts.length===0&&<p className="empty-state">لسه مفيش منشورات. ابدأ أول مشاركة في المجتمع.</p>}
   <p className="prototype-disclaimer">نسخة تجريبية: المنشورات والتفاعلات والتعليقات محفوظة محلياً في هذا المتصفح، وليست ظاهرة لمستخدمين آخرين.</p>
  </section><aside className="community-sidebar"><div className="sidebar-card"><span className="eyebrow">M4F COMMUNITY</span><h3>اللعبة أحلى لما نفهمها مع بعض.</h3><p>شارك معرفة مفيدة، ناقش باحترام، وساعد لاعب تاني يتطور.</p></div><div className="sidebar-card"><h3>إيه اللي ممكن تنشره؟</h3><ul><li>تحليل ماتش أو قرار</li><li>سؤال عن Hero أو Role</li><li>دليل أو نصيحة عملية</li><li>لقطة أو صورة من اللعبة</li></ul></div></aside></div>
 </main>;
}
