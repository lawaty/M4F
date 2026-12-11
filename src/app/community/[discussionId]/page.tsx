import { DiscussionDetail } from "@/modules/community/ui/discussion-detail";
import "../detail.css";

export default async function DiscussionPage({
  params,
}: {
  params: Promise<{ discussionId: string }>;
}) {
  const { discussionId } = await params;
  return <DiscussionDetail discussionId={discussionId} />;
}
