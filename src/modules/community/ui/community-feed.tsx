"use client";

import type { CommunityFeedItem } from "@/platform/data/contracts";
import type { Principal } from "@/modules/team/domain/capabilities";
import type { CommunityComment } from "../domain/comment";
import { useCommunityFeedActions } from "./use-community-feed-actions";
import { CommunityPostCard } from "./community-post-card";

interface CommunityFeedProps {
  items: CommunityFeedItem[];
  principal: Principal;
  following: string[];
  liked: string[];
  saved: string[];
  comments: Record<string, CommunityComment[]>;
  actions: ReturnType<typeof useCommunityFeedActions>;
}

export function CommunityFeed({
  items,
  principal,
  following,
  liked,
  saved,
  comments,
  actions,
}: CommunityFeedProps) {
  return <div className="community-feed">{items.map(item=><CommunityPostCard
   key={item.id}
   item={item}
   principal={principal}
   following={following}
   liked={liked}
   saved={saved}
   comments={comments[item.id]||[]}
   editing={actions.editingPostId===item.id}
   editDraft={actions.editDraft}
   commenting={actions.commentingOn===item.id}
   commentDraft={actions.commentDraft}
   failedMedia={actions.failedMedia.includes(item.id)}
   onFollow={actions.toggleFollow}
   onEdit={()=>actions.startEditing(item)}
   onDelete={()=>actions.deletePost(item.id)}
   onEditDraftChange={actions.setEditDraft}
   onSaveEdit={()=>actions.savePostEdit(item.id)}
   onCancelEdit={actions.cancelEditing}
   onMediaError={()=>actions.markMediaFailed(item.id)}
   onLike={()=>actions.toggleLike(item.id)}
   onCommentToggle={()=>actions.toggleComment(item.id)}
   onSaveToggle={()=>actions.toggleSave(item.id)}
   onShare={()=>actions.share(item)}
   onCommentDraftChange={actions.setCommentDraft}
   onAddComment={()=>actions.addComment(item.id)}
 />)}</div>;
}
