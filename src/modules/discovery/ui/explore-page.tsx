"use client";
import {useEffect,useMemo,useState} from "react";
import Link from "next/link";
import {useDemoWorkflows} from "@/platform/demo/demo-workflows";
import {useM4FData} from "@/platform/data/provider-context";
import {searchTopics,type Topic} from "../domain/topic";
import type {CommunityFeedItem} from "@/platform/data/contracts";
const followedKey="m4f:community:following-topics:v1";
export function ExplorePage(){
 const {topics:repository,principal}=useDemoWorkflows();
 const {community}=useM4FData();
 const [items,setItems]=useState<Topic[]>([]);
 const [posts,setPosts]=useState<CommunityFeedItem[]>([]);
 const [query,setQuery]=useState("");
 const [followed,setFollowed]=useState<string[]>([]);
 const [loading,setLoading]=useState(true);
 const [error,setError]=useState(false);
 useEffect(()=>{let live=true;Promise.all([repository.list(),community.feed()]).then(([topics,feed])=>{if(live){let own:CommunityFeedItem[]=[];try{own=JSON.parse(localStorage.getItem("m4f:community:posts:v2")||"[]")}catch{}setItems(topics);setPosts([...own,...feed]);setLoading(false)}}).catch(()=>{if(live){setError(true);setLoading(false)}});try{setFollowed(JSON.parse(localStorage.getItem(followedKey)||"[]"))}catch{setFollowed([])}return()=>{live=false}},[repository,community]);
 const visible=useMemo(()=>searchTopics(items,query),[items,query]);
 const matchingPosts=useMemo(()=>{const q=query.trim().toLocaleLowerCase();if(!q)return [];return posts.filter(post=>[post.title,post.excerpt,post.author.displayName,post.author.handle,post.topic,post.hero,post.rank].filter(Boolean).join(" ").toLocaleLowerCase().includes(q));},[posts,query]);
 const matchingMembers=useMemo(()=>{const q=query.trim().toLocaleLowerCase();if(!q)return [];const members=new Map<string,CommunityFeedItem["author"]>();posts.filter(post=>[post.author.displayName,post.author.handle].join(" ").toLocaleLowerCase().includes(q)).forEach(post=>members.set(post.author.id,post.author));return [...members.values()];},[posts,query]);
 function toggle(id:string){if(!principal.authenticated||principal.verified===false)return;setFollowed(current=>{const next=current.includes(id)?current.filter(x=>x!==id):[...current,id];localStorage.setItem(followedKey,JSON.stringify(next));return next;});}
 return <><header className="workspace-page-header"><div><span className="workspace-eyebrow">DISCOVER M4F</span><h1>اكتشف المجتمع</h1><p>ابحث عن الأبطال والمواضيع والمنشورات واللاعبين.</p></div></header><section className="workspace-card"><div className="workspace-form-field"><label htmlFor="topic-search">بحث شامل</label><input id="topic-search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Jungle، Ling، لاعب، أو كلمة من منشور..."/></div><div className="workspace-muted">{query.trim()?matchingPosts.length+" منشور · "+matchingMembers.length+" لاعب · "+visible.length+" موضوع":"ابدأ بكتابة كلمة للبحث"}</div></section>{loading?<div className="workspace-empty">جاري تحميل نتائج الاستكشاف...</div>:error?<div className="workspace-empty">تعذر تحميل بيانات الاستكشاف.</div>:<><section><h2>اللاعبون</h2>{query.trim()&&matchingMembers.length===0?<div className="workspace-empty">لا يوجد لاعبون مطابقون.</div>:matchingMembers.map(member=><article className="workspace-card" key={member.id}><div className="workspace-list-item"><div><b>{member.displayName}</b><small>{member.handle} · {member.membershipLabel}</small></div><Link className="workspace-button" href={"/members/"+encodeURIComponent(member.id)}>عرض الملف</Link></div></article>)}</section><section><h2>المنشورات</h2>{query.trim()&&matchingPosts.length===0?<div className="workspace-empty">لا توجد منشورات مطابقة.</div>:matchingPosts.map(post=><article className="workspace-card" key={post.id}><h3>{post.title}</h3><p>{post.excerpt}</p><span className="workspace-muted">{post.author.displayName} · #{post.topic}</span><Link href={"/posts/"+post.id}>فتح المنشور ←</Link></article>)}</section><section><h2>المواضيع</h2>{visible.length===0?<div className="workspace-empty">{query.trim()?"لا توجد مواضيع مطابقة.":"لا توجد مواضيع متاحة."}</div>:<div className="workspace-product-grid">{visible.map(topic=><article className="workspace-card" key={topic.id}><span className="workspace-tag">{topic.category}</span><h3>{topic.name}</h3><p>موضوع موحّد داخل مجتمع M4F.</p><button className="workspace-button" onClick={()=>toggle(topic.id)} disabled={!principal.authenticated||principal.verified===false}>{followed.includes(topic.id)?"إلغاء المتابعة":"＋ متابعة الموضوع"}</button></article>)}</div>}</section></>}{(!principal.authenticated||principal.verified===false)&&<p className="workspace-notice">سجّل الدخول وأكّد حسابك لمتابعة المواضيع.</p>}</>;
}
