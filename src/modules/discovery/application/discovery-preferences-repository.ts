export interface DiscoveryPreferencesRepository {
  followedTopicIds(memberId: string): string[];
  saveFollowedTopicIds(memberId: string, topicIds: string[]): void;
}
