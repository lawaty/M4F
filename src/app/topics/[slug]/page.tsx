import { TopicDetailPage } from "@/modules/discovery/ui/topic-detail-page";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <TopicDetailPage slug={decodeURIComponent(slug)} />;
}
