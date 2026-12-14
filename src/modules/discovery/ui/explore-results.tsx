"use client";

import Link from "next/link";
import type { CommunityFeedItem, MemberSummary, OfficialGuide } from "@/platform/data/contracts";
import type { Principal } from "@/modules/team/domain/capabilities";
import type { Topic } from "../domain/topic";
import { WorkspaceSkeleton } from "@/platform/ui/workspace-skeleton";
import { WorkspaceError } from "@/platform/ui/workspace-error";

type ExploreTab = "all" | "posts" | "topics" | "guides" | "members";

interface ExploreResultsProps {
  loading: boolean;
  error: boolean;
  onRetry(): void;
  activeTab: ExploreTab;
  query: string;
  principal: Principal;
  matchingMembers: MemberSummary[];
  matchingPosts: CommunityFeedItem[];
  visibleTopics: Topic[];
  matchingGuides: OfficialGuide[];
  followed: string[];
  displayName(memberId: string, fallback: string): string;
  onToggleTopic(topicId: string): void;
}

export function ExploreResults({
  loading,
  error,
  onRetry,
  activeTab,
  query,
  principal,
  matchingMembers,
  matchingPosts,
  visibleTopics,
  matchingGuides,
  followed,
  displayName,
  onToggleTopic,
}: ExploreResultsProps) {
  return <>
  {loading?<WorkspaceSkeleton label="جاري تحميل نتائج الاستكشاف..."/>:error?<WorkspaceError message="تعذر تحميل بيانات الاستكشاف." onRetry={()=>setRetry(value=>value+1)}/>:<>
   {(activeTab==="all"||activeTab==="members")&&<section><h2>اللاعبون</h2>{matchingMembers.length===0?<div className="workspace-empty">{query.trim()?"لا يوجد لاعبون مطابقون.":"اكتب اسماً أو اسم مستخدم للبحث عن لاعب."}</div>:matchingMembers.map(member=><article className="workspace-card" key={member.id}><div className="workspace-list-item"><div><b>{displayName(member.id,member.displayName)}</b><small>{member.handle} · {member.membershipLabel}</small></div><Link className="workspace-button" href={"/members/"+encodeURIComponent(member.id)}>عرض الملف</Link></div></article>)}</section>}
   {(activeTab==="all"||activeTab==="posts")&&<section><h2>المنشورات</h2>{matchingPosts.length===0?<div className="workspace-empty">{query.trim()?"لا توجد منشورات مطابقة.":"اكتب كلمة للبحث في المنشورات."}</div>:matchingPosts.map(post=><article className="workspace-card" key={post.id}><h3>{post.title}</h3><p>{post.excerpt}</p><span className="workspace-muted">{post.intent} · {displayName(post.author.id,post.author.displayName)} · #{post.topic}</span><Link href={"/posts/"+post.id}>فتح المنشور ←</Link></article>)}</section>}
   {(activeTab==="all"||activeTab==="topics")&&<section><h2>المواضيع</h2>{visibleTopics.length===0?<div className="workspace-empty">{query.trim()?"لا توجد مواضيع مطابقة.":"لا توجد مواضيع متاحة."}</div>:<div className="workspace-product-grid">{visibleTopics.map(topic=><article className="workspace-card" key={topic.id}><span className="workspace-tag">{topic.category}</span><h3>{topic.name}</h3><p>موضوع موحّد داخل مجتمع M4F.</p><Link href={"/topics/"+topic.slug}>استكشاف الموضوع ←</Link>{principal.authenticated&&principal.verified!==false?<button className="workspace-button" aria-pressed={followed.includes(topic.id)} onClick={()=>onToggleTopic(topic.id)}>{followed.includes(topic.id)?"إلغاء المتابعة":"＋ متابعة الموضوع"}</button>:<Link className="workspace-button" href={principal.authenticated?"/verify?next="+encodeURIComponent("/topics/"+topic.slug):"/login?next="+encodeURIComponent("/topics/"+topic.slug)}>{principal.authenticated?"تأكيد الحساب للمتابعة":"سجّل الدخول للمتابعة"}</Link>}</article>)}</div>}</section>}
   {(activeTab==="all"||activeTab==="guides")&&<section><h2>الأدلة الرسمية</h2>{matchingGuides.length===0?<div className="workspace-empty">{query.trim()?"لا توجد أدلة مطابقة.":"اكتب كلمة للبحث في الأدلة."}</div>:matchingGuides.map(guide=><article className="workspace-card" key={guide.id}><span className="workspace-tag">{guide.category}</span><h3>{guide.title}</h3><p>{guide.summary}</p><span className="workspace-muted">{guide.hero||"كل الأبطال"} · {guide.role||"كل المراكز"} · {guide.patchVersion||"الإصدار غير محدد"} · {guide.readingMinutes} دقائق قراءة</span><Link href="/guides">فتح مكتبة الأدلة ←</Link></article>)}</section>}
  </>}
  </>;
}
