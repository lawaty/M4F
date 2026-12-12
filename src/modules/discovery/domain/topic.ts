export type TopicCategory = "hero" | "role" | "strategy" | "rank" | "general";
export type Topic = { id: string; slug: string; name: string; category: TopicCategory };
export function normalizeTopicQuery(value: string): string { return value.trim().toLocaleLowerCase().replace(/\s+/g, " "); }
export function searchTopics(topics: Topic[], query: string): Topic[] {
  const normalized = normalizeTopicQuery(query);
  if (!normalized) return topics;
  return topics.filter(topic => normalizeTopicQuery(topic.name).includes(normalized) || normalizeTopicQuery(topic.slug).includes(normalized));
}
export function toggleFollowTopic(current: string[], topicId: string): string[] {
  return current.includes(topicId) ? current.filter(id => id !== topicId) : [...current, topicId];
}
