"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useM4FData } from "@/platform/data/provider-context";
import { useCommunityWorkflows, useIdentityWorkflows } from "@/platform/application/workflow-contexts";
import Link from "next/link";
import type { CommunityContentType, CommunityFeedItem, CommunityIntent } from "@/platform/data/contracts";
import type { SocialPost } from "../domain/social-post";
import { contentTypes, intents, intentLabels, typeLabels, type FeedMode } from "./community-options";
import { useCommunityComposer } from "./use-community-composer";
import { CommunityPostCard } from "./community-post-card";
import { CommunityComposer } from "./community-composer";
import { WorkspaceError } from "@/platform/ui/workspace-error";
import { useCommunityFeedActions } from "./use-community-feed-actions";
import { useCommunityFeedState } from "./use-community-feed-state";

function toFeedItem(post:SocialPost,memberProfiles:ReturnType<typeof useIdentityWorkflows>["memberProfiles"]):CommunityFeedItem{
 const contentType:CommunityContentType=post.category==="guide_tip"?"guide":post.category;
 const media=post.media[0];
 return {id:post.id,intent:post.intent,contentType,title:post.title||post.caption.slice(0,90)||typeLabels[contentType],excerpt:post.caption,author:{id:post.authorId,displayName:memberProfiles.displayName(post.authorId,post.authorId),handle:"@"+post.authorId,avatarInitials:post.authorId.slice(0,1).toUpperCase(),membershipLabel:"عضو جديد"},topic:post.topics[0]||"Community",topics:post.topics,publishedAt:"الآن",responseCount:0,likesCount:0,mediaUrl:media?.url,isVideo:media?.kind==="video",mediaAlt:media?.alt};
}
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
 const {community} = useM4FData();
 const {memberProfiles} = useIdentityWorkflows();
 const {socialPosts,topics,principal,notifications,communityInteractions,contentVisibility,memberFollows}=useCommunityWorkflows();
 const [filter,setFilter]=useState<"all"|CommunityContentType>("all");
 const [intentFilter,setIntentFilter]=useState<"all"|CommunityIntent>("all");
 const [feedMode,setFeedMode]=useState<FeedMode>("for-you");
 const [error,setError]=useState("");

  const mapPostToFeedItem = useCallback((post: SocialPost) => toFeedItem(post, memberProfiles), [memberProfiles]);

  const {items,setItems,availableTopics,loading,loadError,feedRetry,setFeedRetry,liked,setLiked,saved,setSaved,following,setFollowing,comments,setComments,interactionLoadError,retryInteractions}=useCommunityFeedState({
  community,
  socialPosts,
  topics,
  principal,
  interactions: communityInteractions,
  memberFollows,
  visibility: contentVisibility,
  toFeedItem: mapPostToFeedItem,
  onError: setError,
 });
 const composer=useCommunityComposer({
  principal,
  socialPosts,
  availableTopics,
  setItems,
  setFilter,
  setIntentFilter,
  setFeedMode,
  onError:setError,
 });
 useEffect(()=>{const refresh=()=>setItems(current=>current.map(item=>item.author.id===principal.memberId?{...item,author:{...item.author,displayName:memberProfiles.displayName(principal.memberId,item.author.displayName)}}:item));window.addEventListener("m4f:profile-changed",refresh);return()=>window.removeEventListener("m4f:profile-changed",refresh);},[principal.memberId,memberProfiles]);
 const {
  editingPostId,editDraft,setEditDraft,commentingOn,commentDraft,setCommentDraft,
  failedMedia,toggleFollow,startEditing,cancelEditing,savePostEdit,deletePost,
  addComment,share,toggleComment,toggleLike,toggleSave,markMediaFailed,
 }=useCommunityFeedActions({
  principal,
  notifications,
  items,
  setItems,
  setFollowing,
  setLiked,
  setSaved,
  setComments,
  onError:setError,
 });
 const visible=useMemo(()=>{let result=filter==="all"?items:items.filter(item=>item.contentType===filter);if(intentFilter!=="all")result=result.filter(item=>item.intent===intentFilter);if(feedMode==="following")result=result.filter(item=>following.includes(item.author.id));if(feedMode==="latest")result=[...result].sort((a,b)=>relativePublishedAt(b.publishedAt)-relativePublishedAt(a.publishedAt));return result;},[filter,intentFilter,items,feedMode,following]);


 return <>
  <header className="workspace-page-header community-heading"><div><span className="workspace-eyebrow">M4F COMMUNITY</span><h1>المجتمع بتاعك، بطريقتك.</h1><p>اتفرج، شارك لحظاتك، اضحك، اتعلم، وناقش لاعبين شبهك.</p></div>{principal.authenticated&&principal.verified!==false?<button className="workspace-button" onClick={()=>setComposerOpen(v=>!v)}>＋ شارك حاجة</button>:<Link className="workspace-button" href="/login?next=/">سجّل الدخول للمشاركة</Link>}</header>
  {error&&!composerOpen&&<p role="status" className="workspace-notice">{error}</p>}
  {interactionLoadError&&<WorkspaceError message="تعذر استعادة تفاعلاتك المحفوظة. لن يتم استبدالها ببيانات فارغة أو حفظ تغييرات فوقها." onRetry={retryInteractions}/>}
  <section className="community-stories" aria-label="استكشف أنواع المحتوى">
   <button className="community-story story-funny" aria-pressed={filter==="funny"} onClick={()=>setFilter("funny")}><span>😂</span><b>ميمز وضحك</b></button><button className="community-story story-gameplay" aria-pressed={filter==="gameplay"} onClick={()=>setFilter("gameplay")}><span>🎮</span><b>Gameplay</b></button><button className="community-story story-highlight" aria-pressed={filter==="highlight"} onClick={()=>setFilter("highlight")}><span>🔥</span><b>Highlights</b></button><button className="community-story story-guides" aria-pressed={filter==="guide"} onClick={()=>setFilter("guide")}><span>🧠</span><b>Tips & Guides</b></button>
  </section>
  <CommunityComposer composer={composer} principal={principal} memberDisplayName={memberProfiles.displayName(principal.memberId,"م")} availableTopics={availableTopics} error={error}/>  <nav className="community-feed-modes" aria-label="نوع الخلاصة">{([["for-you","الرئيسية"],["following","المتابَعون"],["latest","الأحدث"]] as [FeedMode,string][]).map(([key,label])=><button key={key} className={feedMode===key?"selected":""} aria-pressed={feedMode===key} onClick={()=>setFeedMode(key)}>{label}</button>)}</nav>
  <nav className="community-filters" aria-label="تصفية المنشورات">{(["all",...contentTypes] as ("all"|CommunityContentType)[]).map(x=><button key={x} className={filter===x?"selected":""} aria-pressed={filter===x} onClick={()=>setFilter(x)}>{x==="all"?"الكل":typeLabels[x]}</button>)}</nav>
  <nav className="community-intent-filters" aria-label="تصفية حسب هدف المشاركة">{(["all","question","discussion","analysis_request","analysis_share"] as ("all"|CommunityIntent)[]).map(value=><button key={value} className={intentFilter===value?"selected":""} aria-pressed={intentFilter===value} onClick={()=>setIntentFilter(value)}>{value==="all"?"كل أنواع المشاركة":intentLabels[value]}</button>)}</nav><div className="community-feed-heading"><h2>من المجتمع</h2><span>{visible.length} منشور</span></div>
  {loading?<div aria-busy="true"><p className="workspace-loading-label">جاري تحميل المنشورات</p>{[1,2,3].map(index=><div className="workspace-skeleton-card" key={index}><span className="workspace-skeleton workspace-skeleton-line medium"/><span className="workspace-skeleton workspace-skeleton-line long"/><span className="workspace-skeleton workspace-skeleton-block"/></div>)}</div>:loadError?<div className="workspace-empty">تعذر تحميل المنشورات. <button onClick={()=>{setFeedRetry(value=>value+1);}}>إعادة المحاولة</button></div>:visible.length===0?<div className="workspace-empty">{feedMode==="following"?"لسه مش بتتابع أي لاعب ظاهر هنا. تابع صناع المحتوى من المنشورات.":"مفيش منشورات في التصنيف ده لسه. كن أول واحد يشارك."}<button className="workspace-button" onClick={()=>{setFilter("all");setFeedMode("for-you");}}>عرض كل المنشورات</button></div>:<div className="community-feed">{visible.map(item=><CommunityPostCard
   key={item.id}
   item={item}
   principal={principal}
   following={following}
   liked={liked}
   saved={saved}
   comments={comments[item.id]||[]}
   editing={editingPostId===item.id}
   editDraft={editDraft}
   commenting={commentingOn===item.id}
   commentDraft={commentDraft}
   failedMedia={failedMedia.includes(item.id)}
   onFollow={toggleFollow}
   onEdit={()=>startEditing(item)}
   onDelete={()=>deletePost(item.id)}
   onEditDraftChange={setEditDraft}
   onSaveEdit={()=>savePostEdit(item.id)}
   onCancelEdit={cancelEditing}
   onMediaError={()=>markMediaFailed(item.id)}
   onLike={()=>toggleLike(item.id)}
   onCommentToggle={()=>toggleComment(item.id)}
   onSaveToggle={()=>toggleSave(item.id)}
   onShare={()=>share(item)}
   onCommentDraftChange={setCommentDraft}
   onAddComment={()=>addComment(item.id)}
 />)}</div>}
 </>;
}
