"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useM4FData } from "@/platform/data/provider-context";
import type { CommunityFeedItem } from "@/platform/data/contracts";
const commentsKey="m4f:community:comments:v1";
export function SocialPostDetail({postId}:{postId:string}){
 const {community}=useM4FData();
 const [post,setPost]=useState<CommunityFeedItem|null>(null);
 const [loading,setLoading]=useState(true);
 const [comment,setComment]=useState("");
 const [comments,setComments]=useState<string[]>([]);
 const [error,setError]=useState("");
 useEffect(()=>{let live=true;Promise.all([community.feed(),Promise.resolve().then(()=>{const raw=localStorage.getItem("m4f:community:posts:v2");return raw?JSON.parse(raw) as CommunityFeedItem[]:[];})]).then(([feed,own])=>{if(!live)return;setPost([...own,...feed].find(item=>item.id===postId)||null);try{const stored=JSON.parse(localStorage.getItem(commentsKey)||"{}") as Record<string,string[]>;setComments(stored[postId]||[]);}catch{setComments([]);}setLoading(false);}).catch(()=>{if(live){setError("تعذر تحميل المنشور.");setLoading(false);}});return()=>{live=false}},[community,postId]);
 function addComment(){const value=comment.trim();if(!value)return;const next=[...comments,value];setComments(next);setComment("");try{const stored=JSON.parse(localStorage.getItem(commentsKey)||"{}") as Record<string,string[]>;localStorage.setItem(commentsKey,JSON.stringify({...stored,[postId]:next}));}catch{setError("تعذر حفظ التعليق محلياً.");}}
 if(loading)return <div className="workspace-empty">جاري تحميل المنشور...</div>;
 if(error&&!post)return <div className="workspace-empty">{error}</div>;
 if(!post)return <section className="workspace-card"><h1>المنشور غير متاح</h1><p>قد يكون الرابط غير صحيح أو المنشور غير موجود في بيانات العرض الحالية.</p><Link className="workspace-button" href="/">العودة للمجتمع</Link></section>;
 return <><Link href="/" className="community-back-link">← العودة للمجتمع</Link><article className="community-post community-detail-post"><div className="community-post-head"><span className="workspace-avatar">{post.author.avatarInitials}</span><div className="community-author"><b>{post.author.displayName}</b><small>{post.author.membershipLabel} · {post.publishedAt}</small></div><span className="workspace-tag">{post.contentType}</span></div><h1>{post.title}</h1>{post.excerpt&&<p className="community-post-copy">{post.excerpt}</p>}{post.mediaUrl&&(post.isVideo?<video className="community-detail-media" controls playsInline src={post.mediaUrl}/>:<img className="community-detail-media" src={post.mediaUrl} alt={post.mediaAlt||"محتوى من المجتمع"}/>)}<div className="community-post-meta"><span>#{post.topic}</span><span>{post.intent}</span></div></article><section className="workspace-card"><h2>التعليقات</h2>{comments.length===0?<p className="workspace-muted">لا توجد تعليقات بعد. ابدأ النقاش.</p>:comments.map((value,index)=><p className="community-inline-comment" key={index}>{value}</p>)}<div className="community-comment-box"><input value={comment} onChange={e=>setComment(e.target.value)} onKeyDown={e=>{if(e.key==="Enter")addComment()}} placeholder="اكتب تعليقك..."/><button className="workspace-button" disabled={!comment.trim()} onClick={addComment}>إرسال</button></div><p className="workspace-muted">التعليقات محفوظة محلياً في هذه النسخة التجريبية.</p></section></>;
}
