"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {useM4FData} from "@/platform/data/provider-context";
import {useDemoWorkflows} from "@/platform/demo/demo-workflows";
import type {CommunityFeedItem,MemberSummary} from "@/platform/data/contracts";
import { canViewProfile, defaultProfilePrivacy, normalizeProfilePrivacy } from "../domain/profile-privacy";
const followingKey="m4f:community:following:v1";
export function PublicMemberPage({memberId}:{memberId:string}){
 const {community}=useM4FData();
 const {principal}=useDemoWorkflows();
 const [posts,setPosts]=useState<CommunityFeedItem[]>([]);
 const [member,setMember]=useState<MemberSummary|null>(null);
 const [following,setFollowing]=useState<string[]>([]);
 const [loading,setLoading]=useState(true);
 useEffect(()=>{let live=true;Promise.all([community.feed(),Promise.resolve().then(()=>JSON.parse(localStorage.getItem("m4f:community:posts:v2")||"[]") as CommunityFeedItem[])]).then(([feed,own])=>{if(!live)return;const all=[...own,...feed];setPosts(all.filter(item=>item.author.id===memberId));const author=all.find(item=>item.author.id===memberId)?.author;let privacy=defaultProfilePrivacy;try{const rawPrivacy=localStorage.getItem(`m4f:profile-privacy:${memberId}:v1`);privacy=normalizeProfilePrivacy(rawPrivacy?JSON.parse(rawPrivacy):null);}catch{}if(author&&canViewProfile(privacy,principal.memberId,memberId))setMember({id:author.id,displayName:author.displayName,handle:author.handle,avatarInitials:author.avatarInitials,membershipLabel:author.membershipLabel});setLoading(false);}).catch(()=>setLoading(false));try{setFollowing(JSON.parse(localStorage.getItem(followingKey)||"[]"))}catch{setFollowing([])}return()=>{live=false}},[community,memberId,principal.memberId]);
 function toggleFollow(){if(!principal.authenticated||principal.verified===false)return;setFollowing(current=>{const next=current.includes(memberId)?current.filter(x=>x!==memberId):[...current,memberId];localStorage.setItem(followingKey,JSON.stringify(next));return next;});}
 if(loading)return <div className="workspace-empty">جاري تحميل الملف العام...</div>;
 if(!member)return <section className="workspace-empty"><h1>الملف غير متاح</h1><Link href="/explore">العودة للاستكشاف</Link></section>;
 return <><header className="workspace-page-header"><div className="workspace-member"><span className="workspace-avatar">{member.avatarInitials}</span><div><span className="workspace-eyebrow">PUBLIC PLAYER PROFILE</span><h1>{member.displayName}</h1><p>{member.handle} · {member.membershipLabel}</p></div></div>{member.id!==principal.memberId&&<button className="workspace-button" disabled={!principal.authenticated||principal.verified===false} onClick={toggleFollow}>{following.includes(memberId)?"إلغاء المتابعة":"＋ متابعة اللاعب"}</button>}</header><section className="workspace-card"><h2>المنشورات العامة</h2><p>{posts.length} منشور متاح</p></section>{posts.length===0?<div className="workspace-empty">لا توجد منشورات عامة بعد.</div>:posts.map(post=><article className="community-post" key={post.id}><div className="community-post-head"><span className="workspace-tag">{post.contentType}</span><span className="workspace-muted">{post.publishedAt}</span></div><h2>{post.title}</h2><p>{post.excerpt}</p>{post.mediaUrl&&(post.isVideo?<video className="community-detail-media" controls src={post.mediaUrl}/>:<img className="community-detail-media" src={post.mediaUrl} alt={post.mediaAlt||"محتوى من المجتمع"}/>)}<Link href={"/posts/"+post.id}>فتح المنشور ←</Link></article>)}</>;
}
