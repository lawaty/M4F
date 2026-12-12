export interface ContentVisibilityRepository {
  hiddenContentIds(): string[];
  hideContent(contentId: string): void;
}
