"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {useM4FData} from "@/platform/data/provider-context";
import {useDemoWorkflows} from "@/platform/demo/demo-workflows";
import type {CommunityFeedItem} from "@/platform/data/contracts";
const savedKey=(memberId:string)=>`m4f:community:saved:${memberId}:v1`;
export function SavedPage(){
 const {community}=useM4FData();
 const {principal}=useDemoWorkflows();
 const [items,setItems]=useState<CommunityFeedItem[]>([]);
 const [saved,setSaved]=useState<string[]>([]);
 const [loading,setLoading]=useState(true);
 const [error,setError]=useState(false);
 useEffect(()=>{let live=true;setLoading(true);setError(false);setSaved([]);try{const legacy=principal.memberId==="demo-member"?localStorage.getItem("m4f:community:saved:v1"):null;setSaved(JSON.parse(localStorage.getItem(savedKey(principal.memberId))||legacy||"[]"))}catch{setSaved([])}Promise.all([community.feed(),Promise.resolve().then(()=>JSON.parse(localStorage.getItem("m4f:community:posts:v2")||"[]") as CommunityFeedItem[])]).then(([feed,own])=>{if(live){let hidden:string[]=[];try{hidden=JSON.parse(localStorage.getItem("m4f:moderation:hidden-content:v1")||"[]");}catch{}const removed=new Set(hidden);setItems([...own,...feed].filter(item=>!removed.has(item.id)));setLoading(false)}}).catch(()=>{if(live){setError(true);setLoading(false)}});return()=>{live=false}},[community,principal.memberId]);
 const visible=items.filter(item=>saved.includes(item.id));
 function remove(id:string){const next=saved.filter(x=>x!==id);setSaved(next);localStorage.setItem(savedKey(principal.memberId),JSON.stringify(next));}
 if(!principal.authenticated)return <div className="workspace-empty">سجّل الدخول لعرض مكتبتك الخاصة. <Link href="/login">تسجيل الدخول</Link></div>;
 return <><header className="workspace-page-header"><div><span className="workspace-eyebrow">YOUR LIBRARY</span><h1>المحفوظات</h1><p>منشورات احتفظت بها للرجوع إليها لاحقاً.</p></div></header>{loading?<div className="workspace-empty">جاري تحميل المحفوظات...</div>:error?<div className="workspace-empty">تعذر تحميل المحفوظات.</div>:visible.length===0?<div className="workspace-empty">لم تحفظ أي منشورات بعد. احفظ المنشورات التي تريد الرجوع إليها من المجتمع.<Link href="/">استكشف المجتمع ←</Link></div>:visible.map(item=><article className="community-post" key={item.id}><h2>{item.title}</h2><p>{item.excerpt}</p>{item.mediaUrl&&<img className="community-detail-media" src={item.mediaUrl} alt={item.mediaAlt||"محتوى محفوظ"}/>}<div className="community-post-actions"><Link href={"/posts/"+item.id}>فتح المنشور</Link><button onClick={()=>remove(item.id)}>إزالة من المحفوظات</button></div></article>)}</>;
}
