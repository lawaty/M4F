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
  readOnly?: boolean;
}

export function CommunityFeed({
  items,
  principal,
  following,
  liked,
  saved,
  comments,
  actions,
  readOnly = false,
}: CommunityFeedProps) {
  return <div className="community-feed">{items.map(item=>readOnly?<article className="community-post" key={item.id}><div className="community-post-head"><span className="workspace-avatar">{item.author.avatarInitials}</span><div className="community-author"><b>{item.author.displayName}</b><small>{item.author.membershipLabel} · {item.publishedAt}</small></div></div>{item.title&&<h3>{item.title}</h3>}{item.excerpt&&<p className="community-post-copy">{item.excerpt}</p>}{item.mediaUrl&&(item.isVideo?<p className="workspace-muted">الوسائط متاحة عند استعادة التفاعلات.</p>:<img className="community-composer-preview" src={item.mediaUrl} alt={item.mediaAlt||"محتوى مشارك من المجتمع"}/>)}<div className="community-post-meta"><span>#{item.topic}</span><span>{item.intent}</span></div></article>:<CommunityPostCard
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
