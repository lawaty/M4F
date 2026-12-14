import { SocialPostDetail } from "@/modules/community/ui/social-post-detail";
import { demoProviders } from "@/platform/data/demo-providers";

export async function generateStaticParams() {
 const posts = await demoProviders.community.feed();
 return posts.map((post) => ({ postId: post.id }));
}

export default async function PostPage({params}:{params:Promise<{postId:string}>}) {
 const {postId}=await params;
 return <SocialPostDetail postId={postId}/>;
}
