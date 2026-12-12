"use client";

import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from "react";
import type { CommunityContentType, CommunityFeedItem, CommunityIntent } from "@/platform/data/contracts";
import { useM4FData } from "@/platform/data/provider-context";
import { readDemoDisplayName } from "@/platform/demo/member-profile";
import type { Principal } from "@/modules/team/domain/capabilities";
import type { Topic } from "@/modules/discovery/domain/topic";
import type { SocialPostRepository } from "../application/social-post-repository";
import { createSocialPost } from "../domain/social-post";
import { validateDemoImageUpload } from "../domain/media-upload";
import { typeLabels, type FeedMode } from "./community-options";

interface UseCommunityComposerInput {
  principal: Principal;
  socialPosts: SocialPostRepository;
  availableTopics: Topic[];
  setItems: Dispatch<SetStateAction<CommunityFeedItem[]>>;
  setFilter: Dispatch<SetStateAction<"all" | CommunityContentType>>;
  setIntentFilter: Dispatch<SetStateAction<"all" | CommunityIntent>>;
  setFeedMode: Dispatch<SetStateAction<FeedMode>>;
  onError(message: string): void;
}

export function useCommunityComposer({
  principal,
  socialPosts,
  availableTopics,
  setItems,
  setFilter,
  setIntentFilter,
  setFeedMode,
  onError,
}: UseCommunityComposerInput) {
  const { storage } = useM4FData();
  const [composerOpen, setComposerOpen] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [body, setBody] = useState("");
  const [title, setTitle] = useState("");
  const [contentType, setContentType] = useState<CommunityContentType>("general");
  const [intent, setIntent] = useState<CommunityIntent>("general");
  const [mediaUrl, setMediaUrl] = useState("");
  const [mediaAlt, setMediaAlt] = useState("");
  const [uploadingMedia, setUploadingMedia] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [mediaKind, setMediaKind] = useState<"image" | "video">("image");
  const [selectedTopicIds, setSelectedTopicIds] = useState<string[]>([]);
  const uploadReader = useRef<FileReader | null>(null);

  useEffect(() => () => {
    const reader = uploadReader.current;
    uploadReader.current = null;
    reader?.abort();
  }, []);

  async function publish(): Promise<void> {
    onError("");
    if (!principal.authenticated || principal.verified === false) {
      onError("يلزم تسجيل الدخول وتأكيد الحساب قبل المشاركة.");
      return;
    }

    const domainCategory = contentType === "guide" ? "guide_tip" : contentType;
    const result = createSocialPost({
      authorId: principal.memberId,
      title,
      caption: body,
      category: domainCategory as "funny" | "gameplay" | "highlight" | "guide_tip" | "general",
      intent,
      media: mediaUrl.trim()
        ? [{
            kind: mediaKind,
            url: mediaUrl.trim(),
            alt: mediaAlt.trim() || "محتوى MLBB مشارك من المجتمع",
          }]
        : [],
      topics: availableTopics
        .filter(topic => selectedTopicIds.includes(topic.id))
        .map(topic => topic.name),
    }, "demo:" + principal.memberId + ":" + crypto.randomUUID(), new Date().toISOString());

    if (!result.ok) {
      onError(
        result.error === "invalid_media_url"
          ? "رابط الصورة أو الفيديو غير صالح."
          : result.error === "title_required"
            ? "اكتب عنواناً واضحاً للسؤال."
            : result.error === "title_too_long"
            ? "عنوان المشاركة أطول من 120 حرفاً."
            : result.error === "topics_required"
              ? "اختر موضوعاً واحداً على الأقل لهذا النوع من المشاركة."
              : result.error === "caption_too_long"
            ? "النص أطول من المسموح."
            : "أضف نصاً أو صورة أو فيديو قبل النشر.",
      );
      return;
    }

    setPublishing(true);
    try {
      await socialPosts.save(result.post);
    } catch {
      setPublishing(false);
      onError("تعذر حفظ المنشور في مساحة العرض المحلية. تحقق من المساحة المتاحة ثم حاول مجدداً.");
      return;
    }
    setPublishing(false);

    const item: CommunityFeedItem = {
      id: result.post.id,
      intent: result.post.intent,
      contentType,
      title: result.post.title || typeLabels[contentType],
      excerpt: result.post.caption,
      author: {
        id: principal.memberId,
        displayName: readDemoDisplayName(principal.memberId, storage, principal.memberId === "demo-member" ? "Lawaty" : principal.memberId),
        handle: "@" + principal.memberId,
        avatarInitials: principal.memberId.slice(0, 1).toUpperCase(),
        membershipLabel: principal.teamMember ? "M4F Expert Team Member" : "عضو جديد",
      },
      topic: result.post.topics[0] || "Community",
      topics: result.post.topics,
      publishedAt: "الآن",
      responseCount: 0,
      likesCount: 0,
      mediaUrl: result.post.media[0]?.url,
      mediaAlt: result.post.media[0]?.alt,
      isVideo: result.post.media[0]?.kind === "video",
    };

    setItems(current => [item, ...current]);
    setBody("");
    setTitle("");
    setMediaUrl("");
    setMediaAlt("");
    setMediaKind("image");
    setSelectedTopicIds([]);
    setComposerOpen(false);
    setFilter("all");
    setIntentFilter("all");
    setFeedMode("for-you");
  }

  function handleImageFile(file: File | undefined, resetInput?: () => void): void {
    if (!file) return;
    const previousReader = uploadReader.current;
    uploadReader.current = null;
    previousReader?.abort();
    setUploadingMedia(false);
    setUploadProgress(0);

    const validation = validateDemoImageUpload(file);
    if (!validation.ok) {
      resetInput?.();
      onError(
        validation.error === "file_too_large"
          ? "حجم الصورة يجب ألا يتجاوز 2MB في النسخة التجريبية."
          : validation.error === "invalid_file_size"
            ? "ملف الصورة فارغ أو غير صالح."
            : "الصيغ المدعومة: PNG وJPEG وWebP وGIF.",
      );
      return;
    }

    const reader = new FileReader();
    uploadReader.current = reader;
    setUploadingMedia(true);
    setUploadProgress(0);
    reader.onprogress = event => {
      if (uploadReader.current === reader && event.lengthComputable) {
        setUploadProgress(Math.round(event.loaded / event.total * 100));
      }
    };
    reader.onload = () => {
      if (uploadReader.current !== reader) return;
      uploadReader.current = null;
      setUploadProgress(100);
      setUploadingMedia(false);
      if (typeof reader.result === "string") {
        setMediaUrl(reader.result);
        setMediaAlt(file.name.replace(/\.[^.]+$/, ""));
        setMediaKind("image");
        onError("");
      }
    };
    reader.onerror = () => {
      if (uploadReader.current !== reader) return;
      uploadReader.current = null;
      setUploadingMedia(false);
      setUploadProgress(0);
      onError("تعذر قراءة الصورة.");
    };
    reader.onabort = () => {
      if (uploadReader.current === reader) {
        uploadReader.current = null;
        setUploadingMedia(false);
        setUploadProgress(0);
      }
    };
    reader.readAsDataURL(file);
  }

  function cancelUpload(): void {
    const reader = uploadReader.current;
    uploadReader.current = null;
    reader?.abort();
    setUploadingMedia(false);
    setUploadProgress(0);
  }

  function selectMediaKind(next: "image" | "video"): void {
    if (next !== mediaKind) {
      cancelUpload();
      setMediaUrl("");
      setMediaAlt("");
    }
    setMediaKind(next);
  }

  function removeMedia(): void {
    cancelUpload();
    setMediaUrl("");
    setMediaAlt("");
  }

  return {
    composerOpen,
    setComposerOpen,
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
  };
}
