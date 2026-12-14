import { TopicDetailPage } from "@/modules/discovery/ui/topic-detail-page";
import { DEMO_TOPICS } from "@/modules/discovery/infrastructure/demo-topic-repository";

export function generateStaticParams() {
 return DEMO_TOPICS.map(({ slug }) => ({ slug }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <TopicDetailPage slug={slug} />;
}
