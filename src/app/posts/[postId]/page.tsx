import { SocialPostDetail } from "@/modules/community/ui/social-post-detail";
export default async function PostPage({params}:{params:Promise<{postId:string}>}) {
 const {postId}=await params;
 return <SocialPostDetail postId={postId}/>;
}
