import {describe,expect,it} from "vitest";
import {addComment,createPost,toggleReaction,type CommunityPost} from "./post";
const post:CommunityPost={id:"p",authorId:"u",body:"hello",type:"general",mediaUrl:null,createdAt:"2026-12-12T00:00:00Z",comments:[],reactions:[]};
describe("community posts",()=>{
it("requires text or media",()=>expect(createPost({authorId:"u",body:" ",type:"general"},"p","now")).toEqual({ok:false,error:"body_required"}));
it("rejects unsafe media URLs",()=>expect(createPost({authorId:"u",body:"x",type:"general",mediaUrl:"javascript:alert(1)"},"p","now")).toEqual({ok:false,error:"media_url_invalid"}));
it("toggles reactions",()=>expect(toggleReaction(toggleReaction(post,"u"),"u").reactions).toEqual([]));
it("adds comments immutably",()=>{const next=addComment(post,{id:"c",authorId:"u2",body:"ok",createdAt:"now"});expect(post.comments).toHaveLength(0);expect(next.comments).toHaveLength(1)});
});
