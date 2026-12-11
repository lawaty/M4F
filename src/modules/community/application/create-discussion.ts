import {
  createDiscussion,
  type CreateDiscussionInput,
  type CreateDiscussionResult,
} from "../domain/discussion";
import type { DiscussionRepository } from "./discussion-repository";

export interface CreateDiscussionDependencies {
  repository: DiscussionRepository;
  newId: () => string;
  now: () => Date;
}

export async function createDiscussionUseCase(
  input: CreateDiscussionInput,
  dependencies: CreateDiscussionDependencies,
): Promise<CreateDiscussionResult> {
  const result = createDiscussion(
    input,
    dependencies.newId(),
    dependencies.now().toISOString(),
  );

  if (!result.ok) return result;

  await dependencies.repository.save(result.discussion);
  return result;
}
