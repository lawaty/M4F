import { DiscussionDetail } from "@/modules/community/ui/discussion-detail";

export default async function DiscussionPage({
  params,
}: {
  params: Promise<{ discussionId: string }>;
}) {
  const { discussionId } = await params;
  return <DiscussionDetail discussionId={discussionId} />;
}
