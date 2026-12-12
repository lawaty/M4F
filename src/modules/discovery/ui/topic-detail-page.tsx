"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {useM4FData} from "@/platform/data/provider-context";
import {useDemoWorkflows} from "@/platform/demo/demo-workflows";
import {readDemoDisplayName} from "@/platform/demo/member-profile";
import type {CommunityFeedItem} from "@/platform/data/contracts";
import type {Topic} from "../domain/topic";
import {WorkspaceSkeleton} from "@/platform/ui/workspace-skeleton";
import {WorkspaceError} from "@/platform/ui/workspace-error";

const followedKey=(memberId:string)=>`m4f:community:following-topics:${memberId}:v1`;
export function TopicDetailPage({slug}:{slug:string}){
 const {community}=useM4FData();
 const {topics,principal}=useDemoWorkflows();
 const [topic,setTopic]=useState<Topic|null>(null);
 const [posts,setPosts]=useState<CommunityFeedItem[]>([]);
 const [followed,setFollowed]=useState<string[]>([]);
 const [loading,setLoading]=useState(true);
 const [error,setError]=useState(false);
 const [retry,setRetry]=useState(0);
 useEffect(()=>{let live=true;setLoading(true);setError(false);Promise.all([topics.list(),community.feed()]).then(([allTopics,feed])=>{if(!live)return;let own:CommunityFeedItem[]=[];try{own=JSON.parse(localStorage.getItem("m4f:community:posts:v2")||"[]");}catch{}const selected=allTopics.find(item=>item.slug===slug);setTopic(selected||null);if(selected){const terms=[selected.name.toLocaleLowerCase(),selected.slug.toLocaleLowerCase()];setPosts([...own,...feed].filter(post=>(post.topics?.length?post.topics:[post.topic]).some(value=>terms.includes(value.toLocaleLowerCase()))));}setLoading(false);}).catch(()=>{if(live){setError(true);setLoading(false);}});try{setFollowed(JSON.parse(localStorage.getItem(followedKey(principal.memberId))||(principal.memberId==="demo-member"?localStorage.getItem("m4f:community:following-topics:v1"):null)||"[]"));}catch{setFollowed([])}return()=>{live=false}},[topics,community,slug,principal.memberId,retry]);
 function toggleFollow(){if(!principal.authenticated||principal.verified===false||!topic)return;setFollowed(current=>{const next=current.includes(topic.id)?current.filter(id=>id!==topic.id):[...current,topic.id];try{localStorage.setItem(followedKey(principal.memberId),JSON.stringify(next));}catch{}return next;});}
 if(loading)return <WorkspaceSkeleton label="جاري تحميل الموضوع..."/>;
 if(error)return <WorkspaceError message="تعذر تحميل الموضوع." onRetry={()=>setRetry(value=>value+1)}/>;
 if(!topic)return <section className="workspace-empty"><h1>الموضوع غير متاح</h1><Link href="/explore">العودة للاستكشاف</Link></section>;
 return <><Link href="/explore" className="community-back-link">← العودة للاستكشاف</Link><header className="workspace-page-header"><div><span className="workspace-eyebrow">M4F TOPIC</span><h1>{topic.name}</h1><p>موضوع موحّد يجمع المنشورات والنقاشات المرتبطة به.</p></div><button className="workspace-button" aria-pressed={followed.includes(topic.id)} disabled={!principal.authenticated||principal.verified===false} onClick={toggleFollow}>{followed.includes(topic.id)?"إلغاء متابعة الموضوع":"＋ متابعة الموضوع"}</button></header><section className="workspace-card"><span className="workspace-tag">{topic.category}</span><h2>محتوى مرتبط</h2><p>{posts.length} منشور مطابق من المحتوى المتاح في هذه النسخة التجريبية.</p></section>{posts.length===0?<div className="workspace-empty">لا توجد منشورات مرتبطة بهذا الموضوع بعد. يمكنك بدء نقاش من المجتمع.</div>:posts.map(post=><article className="community-post" key={post.id}><div className="community-post-head"><span className="workspace-avatar">{post.author.avatarInitials}</span><div className="community-author"><b>{readDemoDisplayName(post.author.id,post.author.displayName)}</b><small>{post.author.membershipLabel} · {post.publishedAt}</small></div></div><h2>{post.title}</h2><p>{post.excerpt}</p>{post.mediaUrl&&(post.isVideo?<video className="community-detail-media" controls playsInline src={post.mediaUrl}/>:<img className="community-detail-media" src={post.mediaUrl} alt={post.mediaAlt||"محتوى من المجتمع"}/>)}<Link href={"/posts/"+post.id}>فتح المنشور ←</Link></article>)}</>;
}
