"use client";
import {useEffect,useMemo,useState} from "react";
import {useDemoWorkflows} from "@/platform/demo/demo-workflows";
import {searchTopics,type Topic} from "../domain/topic";
const followedKey="m4f:community:following-topics:v1";
export function ExplorePage(){
 const {topics:repository,principal}=useDemoWorkflows();
 const [items,setItems]=useState<Topic[]>([]);
 const [query,setQuery]=useState("");
 const [followed,setFollowed]=useState<string[]>([]);
 const [loading,setLoading]=useState(true);
 const [error,setError]=useState(false);
 useEffect(()=>{let live=true;repository.list().then(data=>{if(live){setItems(data);setLoading(false)}}).catch(()=>{if(live){setError(true);setLoading(false)}});try{setFollowed(JSON.parse(localStorage.getItem(followedKey)||"[]"))}catch{setFollowed([])}return()=>{live=false}},[repository]);
 const visible=useMemo(()=>searchTopics(items,query),[items,query]);
 function toggle(id:string){if(!principal.authenticated||principal.verified===false)return;setFollowed(current=>{const next=current.includes(id)?current.filter(x=>x!==id):[...current,id];localStorage.setItem(followedKey,JSON.stringify(next));return next;});}
 return <><header className="workspace-page-header"><div><span className="workspace-eyebrow">DISCOVER M4F</span><h1>اكتشف مواضيع المجتمع</h1><p>تابع الأبطال والأدوار والاستراتيجيات التي تهمك.</p></div></header><section className="workspace-card"><div className="workspace-form-field"><label htmlFor="topic-search">ابحث عن موضوع</label><input id="topic-search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Jungle، Ling، Draft..."/></div><div className="workspace-muted">{visible.length} موضوع</div></section>{loading?<div className="workspace-empty">جاري تحميل المواضيع...</div>:error?<div className="workspace-empty">تعذر تحميل المواضيع.</div>:visible.length===0?<div className="workspace-empty">لا توجد مواضيع مطابقة. جرّب كلمة أخرى.</div>:<div className="workspace-product-grid">{visible.map(topic=><article className="workspace-card" key={topic.id}><span className="workspace-tag">{topic.category}</span><h2>{topic.name}</h2><p>موضوع موحّد داخل مجتمع M4F.</p><button className="workspace-button" onClick={()=>toggle(topic.id)} disabled={!principal.authenticated||principal.verified===false}>{followed.includes(topic.id)?"إلغاء المتابعة":"＋ متابعة الموضوع"}</button></article>)}</div>}{(!principal.authenticated||principal.verified===false)&&<p className="workspace-notice">سجّل الدخول وأكّد حسابك لمتابعة المواضيع.</p>}</>;
}
