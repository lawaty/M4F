"use client";
import {useEffect,useState} from "react";
import {WorkspaceSkeleton} from "@/platform/ui/workspace-skeleton";
import {WorkspaceError} from "@/platform/ui/workspace-error";
import Link from "next/link";
import {useM4FData} from "@/platform/data/provider-context";
import {useDemoWorkflows} from "@/platform/demo/demo-workflows";
import type {CommunityFeedItem,MemberSummary} from "@/platform/data/contracts";
import { canViewProfile, defaultProfilePrivacy, normalizeProfilePrivacy, publicProfileFields } from "../domain/profile-privacy";
const followingKey=(viewerId:string)=>`m4f:community:following:${viewerId}:v1`;
export function PublicMemberPage({memberId}:{memberId:string}){
 const {community}=useM4FData();
 const {principal}=useDemoWorkflows();
 const [posts,setPosts]=useState<CommunityFeedItem[]>([]);
 const [member,setMember]=useState<MemberSummary|null>(null);
 const [profileDetails,setProfileDetails]=useState<{bio?:string;playerId?:string;rank?:string}>({});
 const [following,setFollowing]=useState<string[]>([]);
 const [loading,setLoading]=useState(true);
 const [loadError,setLoadError]=useState(false);
 const [retry,setRetry]=useState(0);
 useEffect(()=>{let live=true;setLoadError(false);setMember(null);setProfileDetails({});setFollowing([]);setLoading(true);Promise.all([community.feed(),Promise.resolve().then(()=>JSON.parse(localStorage.getItem("m4f:community:posts:v2")||"[]") as CommunityFeedItem[])]).then(([feed,own])=>{if(!live)return;let hidden:string[]=[];try{hidden=JSON.parse(localStorage.getItem("m4f:moderation:hidden-content:v1")||"[]");}catch{}const removed=new Set(hidden);const all=[...own,...feed].filter(item=>!removed.has(item.id));setPosts(all.filter(item=>item.author.id===memberId));const author=all.find(item=>item.author.id===memberId)?.author;let publicData:{displayName?:string;bio?:string;playerId?:string;rank?:string;privacy?:Partial<import("../domain/profile-privacy").ProfilePrivacy>}|null=null;try{const raw=localStorage.getItem(`m4f:public-profile:${memberId}:v1`);publicData=raw?JSON.parse(raw):null;}catch{}let privacy=defaultProfilePrivacy;try{const rawPrivacy=localStorage.getItem(`m4f:profile-privacy:${memberId}:v1`);privacy=normalizeProfilePrivacy(publicData?.privacy??(rawPrivacy?JSON.parse(rawPrivacy):null));}catch{}if(canViewProfile(privacy,principal.memberId,memberId)){if(author||publicData?.displayName){setMember({id:memberId,displayName:publicData?.displayName||author?.displayName||"لاعب M4F",handle:author?.handle||"@player",avatarInitials:author?.avatarInitials||(publicData?.displayName||"م").slice(0,1),membershipLabel:author?.membershipLabel||"عضو في المجتمع"});setProfileDetails(publicProfileFields(publicData||{},privacy));}}setLoading(false);}).catch(()=>{if(live){setLoadError(true);setLoading(false)}});try{setFollowing(JSON.parse(localStorage.getItem(followingKey(principal.memberId))||(principal.memberId==="demo-member"?localStorage.getItem("m4f:community:following:v1"):null)||"[]"))}catch{setFollowing([])}return()=>{live=false}},[community,memberId,principal.memberId,retry]);
 function toggleFollow(){if(!principal.authenticated||principal.verified===false)return;setFollowing(current=>{const next=current.includes(memberId)?current.filter(x=>x!==memberId):[...current,memberId];localStorage.setItem(followingKey(principal.memberId),JSON.stringify(next));return next;});}
 if(loading)return <WorkspaceSkeleton label="جاري تحميل الملف العام..."/>;
 if(loadError)return <WorkspaceError message="تعذر تحميل الملف العام." onRetry={()=>setRetry(value=>value+1)}/>;
 if(!member)return <section className="workspace-empty"><h1>الملف غير متاح</h1><Link href="/explore">العودة للاستكشاف</Link></section>;
 return <><header className="workspace-page-header"><div className="workspace-member"><span className="workspace-avatar">{member.avatarInitials}</span><div><span className="workspace-eyebrow">PUBLIC PLAYER PROFILE</span><h1>{member.displayName}</h1><p>{member.handle} · {member.membershipLabel}</p></div></div>{member.id!==principal.memberId&&<button className="workspace-button" disabled={!principal.authenticated||principal.verified===false} onClick={toggleFollow}>{following.includes(memberId)?"إلغاء المتابعة":"＋ متابعة اللاعب"}</button>}</header>{(profileDetails.bio||profileDetails.playerId||profileDetails.rank)&&<section className="workspace-card"><h2>نبذة اللاعب</h2>{profileDetails.bio&&<p>{profileDetails.bio}</p>}{profileDetails.playerId&&<p>Player ID: {profileDetails.playerId}</p>}{profileDetails.rank&&<p>الرتبة المعلنة: {profileDetails.rank}</p>}<span className="workspace-muted">بيانات ذاتية غير موثّقة</span></section>}<section className="workspace-card"><h2>المنشورات العامة</h2><p>{posts.length} منشور متاح</p></section>{posts.length===0?<div className="workspace-empty">لا توجد منشورات عامة بعد.</div>:posts.map(post=><article className="community-post" key={post.id}><div className="community-post-head"><span className="workspace-tag">{post.contentType}</span><span className="workspace-muted">{post.publishedAt}</span></div><h2>{post.title}</h2><p>{post.excerpt}</p>{post.mediaUrl&&(post.isVideo?<video className="community-detail-media" controls src={post.mediaUrl}/>:<img className="community-detail-media" src={post.mediaUrl} alt={post.mediaAlt||"محتوى من المجتمع"}/>)}<Link href={"/posts/"+post.id}>فتح المنشور ←</Link></article>)}</>;
}
