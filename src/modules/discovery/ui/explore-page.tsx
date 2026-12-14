"use client";
import {useEffect,useMemo,useState} from "react";
import Link from "next/link";
import {useDiscoveryWorkflows,useCommunityWorkflows,useIdentityWorkflows,useGuideWorkflows} from "@/platform/application/workflow-contexts";
import {readMockDisplayName} from "@/platform/mock/member-profile";
import {useM4FData} from "@/platform/data/provider-context";
import {searchTopics,type Topic} from "../domain/topic";
import { canViewProfile } from "@/modules/identity/domain/profile-privacy";
import { useGuideWorkspaceState } from "@/modules/knowledge/ui/use-guide-workspace-state";
import { projectPublishedGuides } from "@/modules/knowledge/application/published-guide-projection";
import type {CommunityFeedItem,CommunityIntent,OfficialGuide} from "@/platform/data/contracts";
import {WorkspaceSkeleton} from "@/platform/ui/workspace-skeleton";
import {WorkspaceError} from "@/platform/ui/workspace-error";
export function ExplorePage(){
 const {topics:repository,principal,discoveryPreferences}=useDiscoveryWorkflows();
 const {communityInteractions,contentVisibility}=useCommunityWorkflows();
 const {memberProfiles}=useIdentityWorkflows();
 const {guideWorkspace}=useGuideWorkflows();
 const [guideWorkspaceMessage,setGuideWorkspaceMessage]=useState("");
 const {drafts:workspaceGuideDrafts,loadError:guideWorkspaceLoadError,retryLoad:retryGuideWorkspace}=useGuideWorkspaceState(guideWorkspace,principal.memberId,principal.authenticated,principal.verified,setGuideWorkspaceMessage);
 const {community,guides,identity,storage} = useM4FData();
 const [items,setItems]=useState<Topic[]>([]);
 const [posts,setPosts]=useState<CommunityFeedItem[]>([]);
 const [guideItems,setGuideItems]=useState<OfficialGuide[]>([]);
 const publicGuides=useMemo(()=>projectPublishedGuides(guideItems,workspaceGuideDrafts),[guideItems,workspaceGuideDrafts]);
 const [directory,setDirectory]=useState<import("@/platform/data/contracts").MemberSummary[]>([]);
 const [query,setQuery]=useState("");
 const [activeTab,setActiveTab]=useState<"all"|"posts"|"topics"|"guides"|"members">("all");
 const [postIntentFilter,setPostIntentFilter]=useState<"all"|CommunityIntent>("all");
 const [postTopicFilter,setPostTopicFilter]=useState("all");
 const [topicCategoryFilter,setTopicCategoryFilter]=useState("all");
 const [guideHeroFilter,setGuideHeroFilter]=useState("all");
 const [guideRoleFilter,setGuideRoleFilter]=useState("all");
 const [guidePatchFilter,setGuidePatchFilter]=useState("all");
 const [followed,setFollowed]=useState<string[]>([]);
 const [loading,setLoading]=useState(true);
 const [error,setError]=useState(false);
 const [retry,setRetry]=useState(0);
 const [actionError,setActionError]=useState("");
 useEffect(()=>{let live=true;setLoading(true);setError(false);setFollowed(discoveryPreferences.followedTopicIds(principal.memberId));Promise.all([repository.list(),community.feed(),guides.publishedGuides(),identity.directory()]).then(([topics,feed,publishedGuides,members])=>{if(live){const own=communityInteractions.ownPosts();const removed=new Set(contentVisibility.hiddenContentIds());setItems(topics);setPosts([...own,...feed].filter(item=>!removed.has(item.id)));setGuideItems(publishedGuides);setDirectory(members.filter(member=>{const profile=memberProfiles.publicProfile(member.id);const privacy=memberProfiles.privacy(member.id,profile?.privacy??null);return canViewProfile(privacy,principal.memberId,member.id);}));setLoading(false)}}).catch(()=>{if(live){setError(true);setLoading(false)}});return()=>{live=false}},[repository,community,guides,identity,principal.memberId,discoveryPreferences,communityInteractions,contentVisibility,memberProfiles,retry]);
 const visible=useMemo(()=>searchTopics(items,query).filter(topic=>topicCategoryFilter==="all"||topic.category===topicCategoryFilter),[items,query,topicCategoryFilter]);
 const postTopics=useMemo(()=>[...new Set(posts.flatMap(post=>[post.topic,...(post.topics||[])].filter(Boolean)))].sort(),[posts]);
 const guideHeroes=useMemo(()=>[...new Set(publicGuides.map(guide=>guide.hero).filter((value):value is string=>Boolean(value)))].sort(),[publicGuides]);
 const guideRoles=useMemo(()=>[...new Set(publicGuides.map(guide=>guide.role).filter((value):value is string=>Boolean(value)))].sort(),[publicGuides]);
 const guidePatches=useMemo(()=>[...new Set(publicGuides.map(guide=>guide.patchVersion).filter((value):value is string=>Boolean(value)))].sort(),[publicGuides]);
 const matchingPosts=useMemo(()=>{const q=query.trim().toLocaleLowerCase();if(!q&&activeTab!=="posts"&&activeTab!=="all")return [];return posts.filter(post=>(!q||[post.title,post.excerpt,post.author.displayName,post.author.handle,post.topic,...(post.topics||[]),post.hero,post.rank].filter(Boolean).join(" ").toLocaleLowerCase().includes(q))&&(postIntentFilter==="all"||post.intent===postIntentFilter)&&(postTopicFilter==="all"||post.topic===postTopicFilter||(post.topics||[]).includes(postTopicFilter)));},[posts,query,postIntentFilter,postTopicFilter,activeTab]);
 const matchingMembers=useMemo(()=>{const q=query.trim().toLocaleLowerCase();if(!q&&activeTab!=="members"&&activeTab!=="all")return [];const members=new Map(directory.map(member=>[member.id,member]));return [...members.values()].filter(member=>(!q||[member.displayName,member.handle,member.membershipLabel].join(" ").toLocaleLowerCase().includes(q)));},[directory,query,activeTab]);
 const matchingGuides=useMemo(()=>{const q=query.trim().toLocaleLowerCase();if(!q&&activeTab!=="guides"&&activeTab!=="all")return [];return publicGuides.filter(guide=>(!q||[guide.title,guide.summary,guide.category,guide.hero,guide.role,guide.patchVersion,...(guide.topics||[])].filter(Boolean).join(" ").toLocaleLowerCase().includes(q))&&(guideHeroFilter==="all"||guide.hero===guideHeroFilter)&&(guideRoleFilter==="all"||guide.role===guideRoleFilter)&&(guidePatchFilter==="all"||guide.patchVersion===guidePatchFilter));},[publicGuides,query,guideHeroFilter,guideRoleFilter,guidePatchFilter,activeTab]);
 function toggle(id:string){if(!principal.authenticated||principal.verified===false)return;const next=followed.includes(id)?followed.filter(x=>x!==id):[...followed,id];try{discoveryPreferences.saveFollowedTopicIds(principal.memberId,next);setFollowed(next);setActionError("");}catch{setActionError("تعذر حفظ متابعة الموضوع على هذا المتصفح. حاول مرة أخرى.");}}
 return <>
  <header className="workspace-page-header">
   <div><span className="workspace-eyebrow">DISCOVER M4F</span><h1>اكتشف المجتمع</h1><p>ابحث عن المنشورات والمواضيع والأدلة واللاعبين.</p></div>
  </header>
  <section className="workspace-card">
   <div className="workspace-form-field">
    <label htmlFor="topic-search">بحث شامل</label>
    <input id="topic-search" value={query} onChange={event=>setQuery(event.target.value)} placeholder="Jungle، Ling، لاعب، أو كلمة من منشور..."/>
   </div>
   <div className="workspace-muted">{query.trim()?matchingPosts.length+" منشور · "+matchingMembers.length+" لاعب · "+visible.length+" موضوع · "+matchingGuides.length+" دليل":"ابدأ بكتابة كلمة للبحث"}</div>
  </section>
  <nav className="explore-tabs" role="tablist" aria-label="نوع نتائج البحث">
   {(["all","posts","topics","guides","members"] as const).map(tab=><button key={tab} type="button" role="tab" aria-selected={activeTab===tab} className={activeTab===tab?"selected":""} onClick={()=>setActiveTab(tab)}>{({all:"الكل",posts:"المنشورات",topics:"المواضيع",guides:"الأدلة",members:"اللاعبون"} as const)[tab]}</button>)}
  </nav>
  {activeTab==="posts"&&<section className="workspace-card explore-filter-panel">
   <label>نوع المشاركة<select value={postIntentFilter} onChange={event=>setPostIntentFilter(event.target.value as "all"|CommunityIntent)}><option value="all">كل أنواع المشاركة</option><option value="general">مشاركة</option><option value="question">سؤال</option><option value="discussion">نقاش</option><option value="analysis_request">طلب تحليل</option><option value="analysis_share">تحليل</option></select></label>
   <label>الموضوع<select value={postTopicFilter} onChange={event=>setPostTopicFilter(event.target.value)}><option value="all">كل المواضيع</option>{postTopics.map(topic=><option key={topic}>{topic}</option>)}</select></label>
  </section>}
  {activeTab==="topics"&&<section className="workspace-card explore-filter-panel"><label>تصنيف الموضوع<select value={topicCategoryFilter} onChange={event=>setTopicCategoryFilter(event.target.value)}><option value="all">كل التصنيفات</option>{[...new Set(items.map(topic=>topic.category))].sort().map(category=><option key={category}>{category}</option>)}</select></label></section>}
  {activeTab==="guides"&&<section className="workspace-card explore-filter-panel">
   <label>البطل<select value={guideHeroFilter} onChange={event=>setGuideHeroFilter(event.target.value)}><option value="all">كل الأبطال</option>{guideHeroes.map(hero=><option key={hero}>{hero}</option>)}</select></label>
   <label>المركز<select value={guideRoleFilter} onChange={event=>setGuideRoleFilter(event.target.value)}><option value="all">كل المراكز</option>{guideRoles.map(role=><option key={role}>{role}</option>)}</select></label>
   <label>إصدار اللعبة<select value={guidePatchFilter} onChange={event=>setGuidePatchFilter(event.target.value)}><option value="all">كل الإصدارات</option>{guidePatches.map(patch=><option key={patch}>{patch}</option>)}</select></label>
  </section>}
  {actionError&&<p role="alert" className="auth-error">{actionError}</p>}{guideWorkspaceMessage&&<p role="alert" className="auth-error">{guideWorkspaceMessage}</p>}{guideWorkspaceLoadError&&<WorkspaceError message="تعذر استعادة الأدلة المنشورة من مساحة العمل المحلية." onRetry={retryGuideWorkspace}/>}
  {loading?<WorkspaceSkeleton label="جاري تحميل نتائج الاستكشاف..."/>:error?<WorkspaceError message="تعذر تحميل بيانات الاستكشاف." onRetry={()=>setRetry(value=>value+1)}/>:<>
   {(activeTab==="all"||activeTab==="members")&&<section><h2>اللاعبون</h2>{matchingMembers.length===0?<div className="workspace-empty">{query.trim()?"لا يوجد لاعبون مطابقون.":"اكتب اسماً أو اسم مستخدم للبحث عن لاعب."}</div>:matchingMembers.map(member=><article className="workspace-card" key={member.id}><div className="workspace-list-item"><div><b>{readMockDisplayName(member.id,storage,member.displayName)}</b><small>{member.handle} · {member.membershipLabel}</small></div><Link className="workspace-button" href={"/members/"+encodeURIComponent(member.id)}>عرض الملف</Link></div></article>)}</section>}
   {(activeTab==="all"||activeTab==="posts")&&<section><h2>المنشورات</h2>{matchingPosts.length===0?<div className="workspace-empty">{query.trim()?"لا توجد منشورات مطابقة.":"اكتب كلمة للبحث في المنشورات."}</div>:matchingPosts.map(post=><article className="workspace-card" key={post.id}><h3>{post.title}</h3><p>{post.excerpt}</p><span className="workspace-muted">{post.intent} · {readMockDisplayName(post.author.id,storage,post.author.displayName)} · #{post.topic}</span><Link href={"/posts/"+post.id}>فتح المنشور ←</Link></article>)}</section>}
   {(activeTab==="all"||activeTab==="topics")&&<section><h2>المواضيع</h2>{visible.length===0?<div className="workspace-empty">{query.trim()?"لا توجد مواضيع مطابقة.":"لا توجد مواضيع متاحة."}</div>:<div className="workspace-product-grid">{visible.map(topic=><article className="workspace-card" key={topic.id}><span className="workspace-tag">{topic.category}</span><h3>{topic.name}</h3><p>موضوع موحّد داخل مجتمع M4F.</p><Link href={"/topics/"+topic.slug}>استكشاف الموضوع ←</Link>{principal.authenticated&&principal.verified!==false?<button className="workspace-button" aria-pressed={followed.includes(topic.id)} onClick={()=>toggle(topic.id)}>{followed.includes(topic.id)?"إلغاء المتابعة":"＋ متابعة الموضوع"}</button>:<Link className="workspace-button" href={principal.authenticated?"/verify?next="+encodeURIComponent("/topics/"+topic.slug):"/login?next="+encodeURIComponent("/topics/"+topic.slug)}>{principal.authenticated?"تأكيد الحساب للمتابعة":"سجّل الدخول للمتابعة"}</Link>}</article>)}</div>}</section>}
   {(activeTab==="all"||activeTab==="guides")&&<section><h2>الأدلة الرسمية</h2>{matchingGuides.length===0?<div className="workspace-empty">{query.trim()?"لا توجد أدلة مطابقة.":"اكتب كلمة للبحث في الأدلة."}</div>:matchingGuides.map(guide=><article className="workspace-card" key={guide.id}><span className="workspace-tag">{guide.category}</span><h3>{guide.title}</h3><p>{guide.summary}</p><span className="workspace-muted">{guide.hero||"كل الأبطال"} · {guide.role||"كل المراكز"} · {guide.patchVersion||"الإصدار غير محدد"} · {guide.readingMinutes} دقائق قراءة</span><Link href="/guides">فتح مكتبة الأدلة ←</Link></article>)}</section>}
  </>}
  {(!principal.authenticated||principal.verified===false)&&<p className="workspace-notice">سجّل الدخول وأكّد حسابك لمتابعة المواضيع.</p>}
 </>;
}
