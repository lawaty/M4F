"use client";
import { useState } from "react";
import {WorkspaceSkeleton} from "@/platform/ui/workspace-skeleton";
import {WorkspaceError} from "@/platform/ui/workspace-error";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useM4FData } from "@/platform/data/provider-context";
import { useModerationWorkflows, useCommunityWorkflows } from "@/platform/mock/application-workflows";
import { can } from "@/modules/team/domain/capabilities";
import {readMockDisplayName} from "@/platform/mock/member-profile";
import { useSocialPostDetailData } from "./use-social-post-detail-data";
import { useSocialPostDetailActions } from "./use-social-post-detail-actions";
export function SocialPostDetail({postId}:{postId:string}){
 const {community,storage} = useM4FData();
 const router=useRouter();
 const {principal,submitReport,notifications}=useModerationWorkflows();
 const {communityInteractions,contentVisibility}=useCommunityWorkflows();
 const canContribute=principal.authenticated&&principal.verified!==false;
 const contributionGate=principal.authenticated?"/verify?next="+encodeURIComponent("/posts/"+postId):"/login?next="+encodeURIComponent("/posts/"+postId);
 const [retry,setRetry]=useState(0);
 const [error,setError]=useState("");
 const {post,setPost,loading,loadError,comments,setComments,question,setQuestion,answers,setAnswers,analysis,setAnalysis,analysisEntries,setAnalysisEntries,persistWorkflow,persistComments}=useSocialPostDetailData({
  community,
  interactions: communityInteractions,
  visibility: contentVisibility,
  postId,
  retry,
  onError: setError,
 });
 const {
  comment,setComment,editing,setEditing,editBody,setEditBody,editingCommentId,
  setEditingCommentId,commentEditDraft,setCommentEditDraft,reportReason,
  setReportReason,reported,answerDraft,setAnswerDraft,analysisDraft,setAnalysisDraft,
  addAnswer,accept,resolve,reopen,addAnalysis,conclude,reopenAnalysisRequest,
  addComment,saveComment,removeComment,savePostEdit,deletePost,reportPost,
 }=useSocialPostDetailActions({
  postId,
  principal,
  notifications,
  submitReport,
  communityInteractions,
  post,
  setPost,
  question,
  setQuestion,
  answers,
  setAnswers,
  analysis,
  setAnalysis,
  analysisEntries,
  setAnalysisEntries,
  comments,
  setComments,
  persistWorkflow,
  persistComments,
  routerPush: path => router.push(path),
  onError: setError,
 });
 if(loading)return <WorkspaceSkeleton label="جاري تحميل المنشور..."/>;
 if(loadError)return <WorkspaceError message="تعذر تحميل المنشور." onRetry={()=>setRetry(value=>value+1)}/>;
 if(error&&!post)return <div className="workspace-empty">{error}</div>;
 if(!post)return <section className="workspace-card"><h1>المنشور غير متاح</h1><p>قد يكون الرابط غير صحيح أو المنشور غير موجود في بيانات العرض الحالية.</p><Link className="workspace-button" href="/">العودة للمجتمع</Link></section>;
 const canManageQuestion=post.author.id===principal.memberId||can(principal,"content:moderate");
 return <><Link href="/" className="community-back-link">← العودة للمجتمع</Link><article className="community-post community-detail-post"><div className="community-post-head"><span className="workspace-avatar">{post.author.avatarInitials}</span><div className="community-author"><b>{readMockDisplayName(post.author.id,storage,post.author.displayName)}</b><small>{post.author.membershipLabel} · {post.publishedAt}</small></div><span className="workspace-tag">{post.contentType}</span></div><h1>{post.title}</h1>{editing?<div className="workspace-form-field"><label htmlFor="edit-post-body">نص المنشور</label><textarea id="edit-post-body" maxLength={5000} value={editBody} onChange={event=>setEditBody(event.target.value)}/><div className="workspace-review-actions"><button className="workspace-button" onClick={savePostEdit} disabled={!editBody.trim()}>حفظ التعديل</button><button className="workspace-button secondary" onClick={()=>setEditing(false)}>إلغاء</button></div></div>:post.excerpt&&<p className="community-post-copy">{post.excerpt}</p>}{post.mediaUrl&&(post.isVideo?<video className="community-detail-media" aria-label={post.mediaAlt||post.title||"فيديو مشارك من المجتمع"} controls playsInline src={post.mediaUrl}/>:<img className="community-detail-media" src={post.mediaUrl} alt={post.mediaAlt||"محتوى من المجتمع"}/>)}<div className="community-post-meta"><span>#{post.topic}</span>{post.topics?.filter(topic=>topic!==post.topic).map(topic=><span key={topic}>#{topic}</span>)}<span>{post.intent}</span></div>{post.author.id===principal.memberId&&post.id.startsWith("demo:")&&<div className="community-post-actions"><button onClick={()=>{setEditBody(post.excerpt);setEditing(true);}}>تعديل المنشور</button><button onClick={deletePost}>حذف المنشور</button></div>}</article>
 {post.author.id!==principal.memberId&&<section className="workspace-card"><h2>الإبلاغ عن المنشور</h2>{reported?<p role="status" className="workspace-notice">تم إرسال البلاغ للمراجعة البشرية. لن تُفرض أي عقوبة تلقائياً.</p>:!principal.authenticated?<p className="workspace-muted">سجّل الدخول للإبلاغ عن محتوى يخالف إرشادات المجتمع. <Link href={"/login?next="+encodeURIComponent("/posts/"+postId)}>تسجيل الدخول</Link></p>:principal.verified===false?<p className="workspace-muted"><Link href="/verify">أكد حسابك</Link> قبل إرسال بلاغ.</p>:<><label htmlFor="post-report-reason">ما المشكلة في هذا المحتوى؟</label><textarea id="post-report-reason" value={reportReason} onChange={e=>setReportReason(e.target.value)} placeholder="اشرح السبب بوضوح..."/><button className="workspace-button secondary" disabled={!reportReason.trim()} onClick={reportPost}>إرسال بلاغ للمراجعة</button></>}{error&&<p role="alert" className="auth-error">{error}</p>}</section>}
 {post.intent==="question"&&question&&<section className="workspace-card"><h2>السؤال والإجابات</h2><div className="workspace-notice">الحالة: {question.status==="open"?"مفتوح":question.status==="answered"?"تمت الإجابة":"تم الحل"}</div>{answers.map(answer=><div className="workspace-list-item" key={answer.id}><div><b>{answer.authorId===principal.memberId?"أنت":answer.authorId?readMockDisplayName(answer.authorId,storage,answer.authorId):"عضو في المجتمع"}</b><p>{answer.body}</p></div>{canManageQuestion&&question.status!=="resolved"&&<button className="workspace-button" onClick={()=>accept(answer.id)}>{question.acceptedAnswerId===answer.id?"الإجابة المقبولة":"اعتماد الإجابة"}</button>}</div>)}{question.status!=="resolved"&&(canContribute?<div className="community-comment-box"><input aria-label="اكتب إجابة على السؤال" value={answerDraft} onChange={e=>setAnswerDraft(e.target.value)} placeholder="اكتب إجابة مفيدة..."/><button className="workspace-button" disabled={!answerDraft.trim()} onClick={addAnswer}>إرسال إجابة</button></div>:<p className="workspace-muted"><Link href={contributionGate}>{principal.authenticated?"أكد حسابك":"سجّل الدخول"}</Link> للمشاركة بإجابة.</p>)}{canManageQuestion&&question.acceptedAnswerId&&question.status!=="resolved"&&<button className="workspace-button" onClick={resolve}>حل السؤال</button>}{post.author.id===principal.memberId&&question.status==="resolved"&&<button className="workspace-button secondary" onClick={reopen}>إعادة فتح السؤال</button>}</section>}
 {post.intent==="analysis_request"&&analysis&&<section className="workspace-card"><h2>طلب تحليل Gameplay</h2><div className="workspace-notice">الحالة: {analysis.status==="open"?"مفتوح للتحليل":analysis.status==="received"?"وصل تحليل":"تم إنهاء التحليل"}</div><p>{analysis.contributionIds.length} مساهمة تحليلية</p>{analysisEntries.map(entry=><p className="community-inline-comment" key={entry.id}><b>{entry.authorId===principal.memberId?"أنت":entry.authorId?readMockDisplayName(entry.authorId,storage,entry.authorId):"عضو في المجتمع"}</b><span> · {entry.body}</span></p>)}{analysis.status!=="concluded"&&(canContribute?<div className="community-comment-box"><input aria-label="اكتب مساهمة تحليلية" value={analysisDraft} onChange={e=>setAnalysisDraft(e.target.value)} placeholder="اكتب مساهمة تحليلية..."/><button className="workspace-button" disabled={!analysisDraft.trim()} onClick={addAnalysis}>إضافة تحليل</button></div>:<p className="workspace-muted"><Link href={contributionGate}>{principal.authenticated?"أكد حسابك":"سجّل الدخول"}</Link> لإضافة مساهمة تحليلية.</p>)}{post.author.id===principal.memberId&&analysis.status==="received"&&<button className="workspace-button" onClick={conclude}>إنهاء طلب التحليل</button>}{post.author.id===principal.memberId&&analysis.status==="concluded"&&<button className="workspace-button secondary" onClick={reopenAnalysisRequest}>إعادة فتح الطلب</button>}</section>}
 <section className="workspace-card"><h2>التعليقات</h2>{comments.length===0?<p className="workspace-muted">لا توجد تعليقات بعد. ابدأ النقاش.</p>:comments.map(item=><div className="community-inline-comment" key={item.id}><b>{item.authorId===principal.memberId?"أنت":item.authorId==="legacy"?"عضو سابق":readMockDisplayName(item.authorId,storage,item.authorId)}</b>{editingCommentId===item.id?<div className="community-comment-box"><input aria-label="تعديل التعليق" value={commentEditDraft} onChange={event=>setCommentEditDraft(event.target.value)}/><button className="workspace-button" onClick={()=>saveComment(item.id)} disabled={!commentEditDraft.trim()}>حفظ</button><button className="workspace-button secondary" onClick={()=>setEditingCommentId(null)}>إلغاء</button></div>:<><span> · {item.body}</span>{item.authorId===principal.memberId&&<div className="workspace-review-actions"><button onClick={()=>{setEditingCommentId(item.id);setCommentEditDraft(item.body);}}>تعديل</button><button onClick={()=>removeComment(item.id)}>حذف</button></div>}</>}</div>)}{canContribute?<div className="community-comment-box"><input aria-label="اكتب تعليقاً" value={comment} onChange={e=>setComment(e.target.value)} onKeyDown={e=>{if(e.key==="Enter")addComment()}} placeholder="اكتب تعليقك..."/><button className="workspace-button" disabled={!comment.trim()} onClick={addComment}>إرسال</button></div>:<p className="workspace-muted"><Link href={contributionGate}>{principal.authenticated?"أكد حسابك":"سجّل الدخول"}</Link> لإضافة تعليق.</p>}<p className="workspace-muted">التعليقات محفوظة محلياً في هذه النسخة التجريبية.</p>{error&&<p role="alert" className="auth-error">{error}</p>}</section></>;
}
