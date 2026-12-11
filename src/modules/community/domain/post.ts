export const POST_TYPES = ["general", "question", "discussion", "analysis", "guide"] as const;
export type PostType = (typeof POST_TYPES)[number];
export interface PostComment { id: string; authorId: string; body: string; createdAt: string }
export interface CommunityPost { id: string; authorId: string; body: string; type: PostType; mediaUrl: string | null; createdAt: string; comments: PostComment[]; reactions: string[] }
export type CreatePostResult = { ok: true; post: CommunityPost } | { ok: false; error: "body_required" | "body_too_long" | "media_url_invalid" };
export function createPost(input: {authorId:string;body:string;type:PostType;mediaUrl?:string}, id:string, createdAt:string):CreatePostResult {
 const body=input.body.trim(), mediaUrl=input.mediaUrl?.trim() || null;
 if(!body && !mediaUrl) return {ok:false,error:"body_required"};
 if(body.length>5000) return {ok:false,error:"body_too_long"};
 if(mediaUrl){try{const url=new URL(mediaUrl);if(url.protocol!=="https:"&&url.protocol!=="http:")return {ok:false,error:"media_url_invalid"}}catch{return {ok:false,error:"media_url_invalid"}}}
 return {ok:true,post:{id,authorId:input.authorId,body,type:input.type,mediaUrl,createdAt,comments:[],reactions:[]}};
}
export function addComment(post:CommunityPost,comment:PostComment):CommunityPost{return {...post,comments:[...post.comments,comment]}}
export function toggleReaction(post:CommunityPost,userId:string):CommunityPost{return {...post,reactions:post.reactions.includes(userId)?post.reactions.filter(id=>id!==userId):[...post.reactions,userId]}}
