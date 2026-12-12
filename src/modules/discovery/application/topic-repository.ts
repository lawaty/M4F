import type { Topic } from "../domain/topic";
export interface TopicRepository { list(): Promise<Topic[]> }
