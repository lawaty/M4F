"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {useM4FData} from "@/platform/data/provider-context";
import type {CommunityFeedItem} from "@/platform/data/contracts";
const savedKey="m4f:community:saved:v1";
export function SavedPage(){
 const {community}=useM4FData();
 const [items,setItems]=useState<CommunityFeedItem[]>([]);
 const [saved,setSaved]=useState<string[]>([]);
 const [loading,setLoading]=useState(true);
 const [error,setError]=useState(false);
 useEffect(()=>{let live=true;try{setSaved(JSON.parse(localStorage.getItem(savedKey)||"[]"))}catch{setSaved([])}Promise.all([community.feed(),Promise.resolve().then(()=>JSON.parse(localStorage.getItem("m4f:community:posts:v2")||"[]") as CommunityFeedItem[])]).then(([feed,own])=>{if(live){setItems([...own,...feed]);setLoading(false)}}).catch(()=>{if(live){setError(true);setLoading(false)}});return()=>{live=false}},[community]);
 const visible=items.filter(item=>saved.includes(item.id));
 function remove(id:string){const next=saved.filter(x=>x!==id);setSaved(next);localStorage.setItem(savedKey,JSON.stringify(next));}
 return <><header className="workspace-page-header"><div><span className="workspace-eyebrow">YOUR LIBRARY</span><h1>المحفوظات</h1><p>منشورات احتفظت بها للرجوع إليها لاحقاً.</p></div></header>{loading?<div className="workspace-empty">جاري تحميل المحفوظات...</div>:error?<div className="workspace-empty">تعذر تحميل المحفوظات.</div>:visible.length===0?<div className="workspace-empty">لم تحفظ أي منشورات بعد. احفظ المنشورات التي تريد الرجوع إليها من المجتمع.<Link href="/">استكشف المجتمع ←</Link></div>:visible.map(item=><article className="community-post" key={item.id}><h2>{item.title}</h2><p>{item.excerpt}</p>{item.mediaUrl&&<img className="community-detail-media" src={item.mediaUrl} alt={item.mediaAlt||"محتوى محفوظ"}/>}<div className="community-post-actions"><Link href={"/posts/"+item.id}>فتح المنشور</Link><button onClick={()=>remove(item.id)}>إزالة من المحفوظات</button></div></article>)}</>;
}
