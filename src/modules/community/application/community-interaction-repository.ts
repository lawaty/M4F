import type { CommunityFeedItem } from "@/platform/data/contracts";
import type { AnalysisRequest } from "../domain/analysis-request";
import type { CommunityComment } from "../domain/comment";
import type { Question } from "../domain/question";

export interface CommunityAnswer {
  id: string;
  body: string;
  authorId?: string;
}

export interface CommunityAnalysisEntry {
  id: string;
  body: string;
  authorId?: string;
}

export interface CommunityPostWorkflow {
  question?: Question;
  answers?: CommunityAnswer[];
  analysis?: AnalysisRequest;
  analysisEntries?: CommunityAnalysisEntry[];
}

export interface MemberCommunityInteractions {
  liked: string[];
  saved: string[];
  following: string[];
}

export interface CommunityInteractionRepository {
  ownPosts(): CommunityFeedItem[];
  saveOwnPosts(posts: CommunityFeedItem[]): void;
  comments(): Record<string, CommunityComment[]>;
  commentsForPost(postId: string): CommunityComment[];
  saveComments(comments: Record<string, CommunityComment[]>): void;
  saveCommentsForPost(postId: string, comments: CommunityComment[]): void;
  memberInteractions(memberId: string): MemberCommunityInteractions;
  saveMemberInteractions(memberId: string, interactions: MemberCommunityInteractions): void;
  workflow(postId: string): CommunityPostWorkflow | null;
  saveWorkflow(postId: string, workflow: CommunityPostWorkflow): void;
}
