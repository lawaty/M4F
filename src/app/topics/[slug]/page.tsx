import { TopicDetailPage } from "@/modules/discovery/ui/topic-detail-page";
import { MOCK_TOPICS } from "@/modules/discovery/infrastructure/mock-topic-repository";

export function generateStaticParams() {
 return MOCK_TOPICS.map(({ slug }) => ({ slug }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <TopicDetailPage slug={slug} />;
}
