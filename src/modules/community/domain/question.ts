export type QuestionStatus = "open" | "answered" | "resolved";
export type Question = { id: string; authorId: string; status: QuestionStatus; acceptedAnswerId: string | null };
export function acceptAnswer(question: Question, actorId: string, answerId: string): Question {
  if (actorId !== question.authorId) throw new Error("permission_denied");
  if (question.status === "resolved") throw new Error("question_resolved");
  if (!answerId.trim()) throw new Error("answer_required");
  return { ...question, acceptedAnswerId: answerId, status: "answered" };
}
export function resolveQuestion(question: Question, actorId: string): Question {
  if (actorId !== question.authorId) throw new Error("permission_denied");
  if (!question.acceptedAnswerId) throw new Error("accepted_answer_required");
  return { ...question, status: "resolved" };
}
export function reopenQuestion(question: Question, actorId: string): Question {
  if (actorId !== question.authorId) throw new Error("permission_denied");
  return { ...question, status: "open", acceptedAnswerId: null };
}
