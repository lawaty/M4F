import type { CommunityPost } from "../domain/post";
export interface PostRepository { list():Promise<CommunityPost[]>; saveAll(posts:CommunityPost[]):Promise<void> }
