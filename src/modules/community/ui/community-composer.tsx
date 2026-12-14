"use client";

import type { CommunityContentType } from "@/platform/data/contracts";
import type { Principal } from "@/modules/team/domain/capabilities";
import type { Topic } from "@/modules/discovery/domain/topic";
import { contentTypes, intents, intentLabels, typeLabels } from "./community-options";
import { useCommunityComposer } from "./use-community-composer";

interface CommunityComposerProps {
  composer: ReturnType<typeof useCommunityComposer>;
  principal: Principal;
  memberDisplayName: string;
  availableTopics: Topic[];
  error: string;
}

export function CommunityComposer({
  composer,
  principal,
  memberDisplayName,
  availableTopics,
  error,
}: CommunityComposerProps) {
  const {
    composerOpen,
    publishing,
    body,
    setBody,
    title,
    setTitle,
    contentType,
    setContentType,
    intent,
    setIntent,
    mediaUrl,
    setMediaUrl,
    mediaAlt,
    setMediaAlt,
    uploadingMedia,
    uploadProgress,
    mediaKind,
    selectedTopicIds,
    setSelectedTopicIds,
    publish,
    handleImageFile,
    cancelUpload,
    selectMediaKind,
    removeMedia,
  } = composer;

  return <>{composerOpen&&<section className="workspace-card community-composer"><div className="composer-top"><span className="workspace-avatar">{memberDisplayName.slice(0,1)}</span><b>شارك المجتمع لحظة من لعبك</b></div><div className="composer-intent-picker" role="group" aria-label="نوع المشاركة">{intents.map(value=><button key={value} type="button" className={intent===value?"selected":""} aria-pressed={intent===value} onClick={()=>setIntent(value)}><b>{intentLabels[value]}</b><small>{({general:"مشاركة عامة",question:"سؤال يحتاج إجابة",discussion:"فتح نقاش",analysis_request:"طلب تحليل من المجتمع",analysis_share:"مشاركة تحليلك"} as const)[value]}</small></button>)}</div><label className="composer-title-field">{intent==="question"?"عنوان السؤال":"عنوان المشاركة (اختياري)"}<input aria-label={intent==="question"?"عنوان السؤال":"عنوان المشاركة الاختياري"} value={title} maxLength={120} onChange={e=>setTitle(e.target.value)} placeholder={intent==="question"?"اكتب سؤالك بشكل واضح":"أضف عنواناً يلفت الانتباه"}/></label><textarea aria-label="نص المنشور" value={body} maxLength={5000} onChange={e=>setBody(e.target.value)} placeholder="إيه اللي حصل في الماتش؟ عندك لقطة جامدة؟ ميم تستاهل المشاركة؟"/><div className="composer-fields"><label>نوع المحتوى<select value={contentType} onChange={e=>setContentType(e.target.value as CommunityContentType)}>{contentTypes.map(x=><option key={x} value={x}>{typeLabels[x]}</option>)}</select></label><label>المواضيع المرتبطة<select multiple size={3} value={selectedTopicIds} onChange={event=>setSelectedTopicIds(Array.from(event.target.selectedOptions).map(option=>option.value))}>{availableTopics.map(topic=><option key={topic.id} value={topic.id}>{topic.name}</option>)}</select><small>يمكن اختيار أكثر من موضوع باستخدام Ctrl أو Command.</small></label><label className="composer-media-url">رابط صورة أو فيديو<input value={mediaUrl.startsWith("data:")?"":mediaUrl} onChange={e=>setMediaUrl(e.target.value)} placeholder="https://..."/></label><label>رفع صورة (حتى 2MB)<input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={event=>handleImageFile(event.target.files?.[0],()=>{event.currentTarget.value="";})}/></label><label>صيغة الوسائط<select value={mediaKind} onChange={e=>selectMediaKind(e.target.value as "image"|"video")}><option value="image">صورة</option><option value="video">فيديو</option></select></label></div><>{uploadingMedia&&<div className="workspace-upload-progress"><label htmlFor="community-upload-progress">تجهيز الصورة · {uploadProgress}%</label><progress id="community-upload-progress" max={100} value={uploadProgress}/></div>}{uploadingMedia&&<button type="button" className="workspace-button secondary" onClick={cancelUpload}>إلغاء تجهيز الصورة</button>}</>{mediaUrl&&mediaKind==="image"&&<img className="community-composer-preview" src={mediaUrl} alt={mediaAlt.trim()||"معاينة الصورة قبل النشر"}/>}{mediaUrl&&<label className="composer-media-alt">وصف الوسائط لقارئات الشاشة<input value={mediaAlt} maxLength={240} onChange={e=>setMediaAlt(e.target.value)} placeholder="صف ما يظهر في الصورة أو الفيديو باختصار"/></label>}{mediaUrl&&<button type="button" className="workspace-button secondary" onClick={removeMedia}>إزالة الوسائط</button>}{mediaKind==="video"&&<p className="workspace-muted">رفع ملفات الفيديو غير متاح في هذه النسخة. استخدم رابط فيديو مباشر يمكن للمتصفح تشغيله؛ قد تختلف الصيغ المدعومة حسب المصدر.</p>}{error&&<p role="alert" className="auth-error">{error}</p>}<div className="composer-actions"><span>نشر تجريبي محلي · {body.length}/5000</span><button className="workspace-button" onClick={publish} disabled={publishing||uploadingMedia||(!body.trim()&&!mediaUrl.trim())||(intent==="question"&&!title.trim())||((intent==="question"||intent==="analysis_request")&&selectedTopicIds.length===0)}>{uploadingMedia?"جارٍ تجهيز الصورة...":publishing?"جارٍ النشر...":"نشر"}</button></div></section>}</>;
}
