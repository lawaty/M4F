"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {useM4FData} from "@/platform/data/provider-context";
import {useDiscoveryWorkflows,useCommunityWorkflows} from "@/platform/mock/application-workflows";
import {readMockDisplayName} from "@/platform/mock/member-profile";
import type {CommunityFeedItem} from "@/platform/data/contracts";
import type {Topic} from "../domain/topic";
import {WorkspaceSkeleton} from "@/platform/ui/workspace-skeleton";
import {WorkspaceError} from "@/platform/ui/workspace-error";

export function TopicDetailPage({slug}:{slug:string}){
 const {community,storage} = useM4FData();
 const {topics,principal,discoveryPreferences}=useDiscoveryWorkflows();
 const {communityInteractions,contentVisibility}=useCommunityWorkflows();
 const [topic,setTopic]=useState<Topic|null>(null);
 const [posts,setPosts]=useState<CommunityFeedItem[]>([]);
 const [followed,setFollowed]=useState<string[]>([]);
 const [loading,setLoading]=useState(true);
 const [error,setError]=useState(false);
 const [retry,setRetry]=useState(0);
 const [actionError,setActionError]=useState("");
 useEffect(()=>{let live=true;setLoading(true);setError(false);setFollowed(discoveryPreferences.followedTopicIds(principal.memberId));Promise.all([topics.list(),community.feed()]).then(([allTopics,feed])=>{if(!live)return;const own=communityInteractions.ownPosts();const removed=new Set(contentVisibility.hiddenContentIds());const selected=allTopics.find(item=>item.slug===slug);setTopic(selected||null);if(selected){const terms=[selected.name.toLocaleLowerCase(),selected.slug.toLocaleLowerCase()];setPosts([...own,...feed].filter(post=>!removed.has(post.id)&&(post.topics?.length?post.topics:[post.topic]).some(value=>terms.includes(value.toLocaleLowerCase()))));}setLoading(false);}).catch(()=>{if(live){setError(true);setLoading(false);}});return()=>{live=false}},[topics,community,communityInteractions,contentVisibility,discoveryPreferences,slug,principal.memberId,retry]);
 function toggleFollow(){if(!principal.authenticated||principal.verified===false||!topic)return;const next=followed.includes(topic.id)?followed.filter(id=>id!==topic.id):[...followed,topic.id];try{discoveryPreferences.saveFollowedTopicIds(principal.memberId,next);setFollowed(next);setActionError("");}catch{setActionError("تعذر حفظ متابعة الموضوع على هذا المتصفح. حاول مرة أخرى.");}}
 if(loading)return <WorkspaceSkeleton label="جاري تحميل الموضوع..."/>;
 if(error)return <WorkspaceError message="تعذر تحميل الموضوع." onRetry={()=>setRetry(value=>value+1)}/>;
 if(!topic)return <section className="workspace-empty"><h1>الموضوع غير متاح</h1><Link href="/explore">العودة للاستكشاف</Link></section>;
 return <><Link href="/explore" className="community-back-link">← العودة للاستكشاف</Link><header className="workspace-page-header"><div><span className="workspace-eyebrow">M4F TOPIC</span><h1>{topic.name}</h1><p>موضوع موحّد يجمع المنشورات والنقاشات المرتبطة به.</p></div>{principal.authenticated&&principal.verified!==false?<button className="workspace-button" aria-pressed={followed.includes(topic.id)} onClick={toggleFollow}>{followed.includes(topic.id)?"إلغاء متابعة الموضوع":"＋ متابعة الموضوع"}</button>:<Link className="workspace-button" href={principal.authenticated?"/verify?next="+encodeURIComponent("/topics/"+topic.slug):"/login?next="+encodeURIComponent("/topics/"+topic.slug)}>{principal.authenticated?"تأكيد الحساب للمتابعة":"سجّل الدخول للمتابعة"}</Link>}</header>{actionError&&<p role="alert" className="auth-error">{actionError}</p>}<section className="workspace-card"><span className="workspace-tag">{topic.category}</span><h2>محتوى مرتبط</h2><p>{posts.length} منشور مطابق من المحتوى المتاح في هذه النسخة التجريبية.</p></section>{posts.length===0?<div className="workspace-empty">لا توجد منشورات مرتبطة بهذا الموضوع بعد. يمكنك بدء نقاش من المجتمع.</div>:posts.map(post=><article className="community-post" key={post.id}><div className="community-post-head"><span className="workspace-avatar">{post.author.avatarInitials}</span><div className="community-author"><b>{readMockDisplayName(post.author.id,storage,post.author.displayName)}</b><small>{post.author.membershipLabel} · {post.publishedAt}</small></div></div><h2>{post.title}</h2><p>{post.excerpt}</p>{post.mediaUrl&&(post.isVideo?<video className="community-detail-media" controls playsInline src={post.mediaUrl}/>:<img className="community-detail-media" src={post.mediaUrl} alt={post.mediaAlt||"محتوى من المجتمع"}/>)}<Link href={"/posts/"+post.id}>فتح المنشور ←</Link></article>)}</>;
}
