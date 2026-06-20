import questionBank from "./questionBank";

export const questionStorageKey = "quiz-admin-questions";

const baseQuestionIds = new Set(questionBank.map(question => question.id));

function cleanQuestion(question, index) {
  const answer = String(question.answer || "").trim();
  const prompt = String(question.question || "").trim();

  if (!answer || !prompt) return null;

  return {
    id: question.id || `saved-question-${Date.now()}-${index}`,
    section: question.section || "Quantitative",
    chapter: question.chapter || "General",
    difficulty: question.difficulty || "Easy",
    quiz: question.quiz || "Quiz1",
    company: question.company || "",
    sourceType: question.sourceType || "",
    sourceName: question.sourceName || "",
    sourceUrl: question.sourceUrl || "",
    year: question.year || "",
    nqtPart: question.nqtPart || "",
    isPyq: Boolean(question.isPyq),
    difficultyVerified: Boolean(question.difficultyVerified),
    question: prompt,
    options: Array.isArray(question.options) ? question.options.map(option => String(option).trim()).filter(Boolean) : [answer],
    answer
  };
}

export function getSavedQuestions() {
  try {
    const savedQuestions = JSON.parse(localStorage.getItem(questionStorageKey));

    if (!Array.isArray(savedQuestions)) return [];

    return savedQuestions
      .map(cleanQuestion)
      .filter(Boolean);
  } catch {
    return [];
  }
}

export function getQuestionBank() {
  const savedQuestions = getSavedQuestions();
  const savedQuestionIds = new Set(savedQuestions.map(question => question.id));
  const baseQuestions = questionBank
    .filter(question => !savedQuestionIds.has(question.id))
    .map(question => ({ ...question, quiz: question.quiz || "Quiz1" }));

  return [...savedQuestions, ...baseQuestions];
}

export function saveCustomQuestions(questions) {
  const customQuestions = questions
    .filter(question => !baseQuestionIds.has(question.id))
    .map(cleanQuestion)
    .filter(Boolean);

  localStorage.setItem(questionStorageKey, JSON.stringify(customQuestions));
}
