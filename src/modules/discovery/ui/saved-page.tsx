"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {useM4FData} from "@/platform/data/provider-context";
import {useDemoWorkflows} from "@/platform/demo/demo-workflows";
import type {CommunityFeedItem,OfficialGuide} from "@/platform/data/contracts";
import {WorkspaceSkeleton} from "@/platform/ui/workspace-skeleton";
import {WorkspaceError} from "@/platform/ui/workspace-error";
const savedPostsKey=(memberId:string)=>`m4f:community:saved:${memberId}:v1`;
const savedGuidesKey=(memberId:string)=>`m4f:guides:saved:${memberId}:v1`;

export function SavedPage(){
 const {community,guides}=useM4FData();
 const {principal}=useDemoWorkflows();
 const [items,setItems]=useState<CommunityFeedItem[]>([]);
 const [savedPosts,setSavedPosts]=useState<string[]>([]);
 const [guideItems,setGuideItems]=useState<OfficialGuide[]>([]);
 const [savedGuides,setSavedGuides]=useState<string[]>([]);
 const [loading,setLoading]=useState(true);
 const [error,setError]=useState(false);
 const [retry,setRetry]=useState(0);

 useEffect(()=>{
  let live=true;setLoading(true);setError(false);setSavedPosts([]);setSavedGuides([]);
  try{
   const oldPosts=principal.memberId==="demo-member"?localStorage.getItem("m4f:community:saved:v1"):null;
   setSavedPosts(JSON.parse(localStorage.getItem(savedPostsKey(principal.memberId))||oldPosts||"[]"));
   setSavedGuides(JSON.parse(localStorage.getItem(savedGuidesKey(principal.memberId))||"[]"));
  }catch{setSavedPosts([]);setSavedGuides([]);}
  Promise.all([
   community.feed(),
   Promise.resolve().then(()=>JSON.parse(localStorage.getItem("m4f:community:posts:v2")||"[]") as CommunityFeedItem[]),
   guides.publishedGuides()
  ]).then(([feed,own,published])=>{
   if(!live)return;
   let hidden:string[]=[];try{hidden=JSON.parse(localStorage.getItem("m4f:moderation:hidden-content:v1")||"[]");}catch{}
   const removed=new Set(hidden);
   setItems([...own,...feed].filter(item=>!removed.has(item.id)));
   setGuideItems(published);
   setLoading(false);
  }).catch(()=>{if(live){setError(true);setLoading(false)}});
  return()=>{live=false};
 },[community,guides,principal.memberId,retry]);

 const visiblePosts=items.filter(item=>savedPosts.includes(item.id));
 const visibleGuides=guideItems.filter(item=>savedGuides.includes(item.id));
 function removePost(id:string){const next=savedPosts.filter(item=>item!==id);setSavedPosts(next);localStorage.setItem(savedPostsKey(principal.memberId),JSON.stringify(next));}
 function removeGuide(id:string){const next=savedGuides.filter(item=>item!==id);setSavedGuides(next);localStorage.setItem(savedGuidesKey(principal.memberId),JSON.stringify(next));}

 if(!principal.authenticated)return <div className="workspace-empty">سجّل الدخول لعرض مكتبتك الخاصة. <Link href="/login?next=/saved">تسجيل الدخول</Link></div>;
 return <>
  <header className="workspace-page-header"><div><span className="workspace-eyebrow">YOUR LIBRARY</span><h1>المحفوظات</h1><p>منشورات وأدلة احتفظت بها للرجوع إليها لاحقاً.</p></div></header>
  {loading?<WorkspaceSkeleton label="جاري تحميل المحفوظات..."/>:error?<WorkspaceError message="تعذر تحميل المحفوظات." onRetry={()=>setRetry(value=>value+1)}/>:visiblePosts.length===0&&visibleGuides.length===0?<div className="workspace-empty">مكتبتك فارغة حالياً. احفظ منشورات من المجتمع أو أدلة من المكتبة الرسمية.<Link href="/">استكشف المجتمع ←</Link><Link href="/guides">تصفح الأدلة ←</Link></div>:<>
   <section><h2>المنشورات المحفوظة</h2>{visiblePosts.length===0?<div className="workspace-empty">لا توجد منشورات محفوظة.</div>:visiblePosts.map(item=><article className="community-post" key={item.id}><h3>{item.title}</h3><p>{item.excerpt}</p>{item.mediaUrl&&<img className="community-detail-media" src={item.mediaUrl} alt={item.mediaAlt||"محتوى محفوظ"}/>}<div className="community-post-actions"><Link href={"/posts/"+item.id}>فتح المنشور</Link><button onClick={()=>removePost(item.id)}>إزالة من المحفوظات</button></div></article>)}</section>
   <section><h2>الأدلة المحفوظة</h2>{visibleGuides.length===0?<div className="workspace-empty">لا توجد أدلة محفوظة.</div>:visibleGuides.map(item=><article className="workspace-card" key={item.id}><span className="workspace-tag">{item.category}</span><h3>{item.title}</h3><p>{item.summary}</p><span className="workspace-muted">{item.readingMinutes} دقائق قراءة · دليل رسمي</span><button className="workspace-button secondary" onClick={()=>removeGuide(item.id)}>إزالة من المحفوظات</button></article>)}</section>
  </>}
 </>;
}
