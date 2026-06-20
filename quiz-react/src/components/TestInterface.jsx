import { AlertTriangle, ArrowLeft, ArrowRight, CheckCircle2, Clock3, Expand, Flag, Save, Send } from "lucide-react";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getCompanyQuestionSet, getSectionLabel } from "../data/companyPyqs.js";
import { getQuestionBank } from "../data/questionStore";
import { Button, Card, Modal } from "./ui.jsx";

const TEST_DURATION_SECONDS = 30 * 60;
const completedResultsStorageKey = "quiz-completed-results";

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, "0");
  const seconds = (totalSeconds % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function buildSectionStats(questions, answers, selectedSection) {
  return questions.reduce((stats, question) => {
    const statKey = selectedSection.testType === "Company PYQ" ? getSectionLabel(question.section) : question.section;
    const current = stats[statKey] || { total: 0, answered: 0, correct: 0, timeSpent: 0 };
    const selected = answers[question.id];
    const isManualQuestion = question.questionType === "coding" || question.questionType === "writing";

    current.total += 1;
    if (String(selected || "").trim()) current.answered += 1;
    if (!isManualQuestion && selected === question.answer) current.correct += 1;

    return { ...stats, [statKey]: current };
  }, {});
}

function saveCompletedResult(candidate, selectedSection, result) {
  try {
    const savedResults = JSON.parse(localStorage.getItem(completedResultsStorageKey)) || [];
    const completedResult = {
      id: `result-${Date.now()}`,
      submittedAt: new Date().toISOString(),
      candidateName: candidate.name,
      candidateEmail: candidate.email || "",
      candidateRole: candidate.role || "",
      assessmentSection: selectedSection.label,
      difficulty: selectedSection.difficulty,
      quiz: selectedSection.quiz || "Quiz1",
      testType: selectedSection.testType,
      chapter: selectedSection.testType === "Chapterwise" || selectedSection.testType === "Module Test" || selectedSection.testType === "Company PYQ" ? selectedSection.chapter : "All chapters",
      company: selectedSection.company || "",
      nqtPart: selectedSection.nqtPart || "",
      advancedSectionId: selectedSection.advancedSectionId || "",
      sectionPartId: selectedSection.sectionPartId || "",
      score: result.score,
      total: result.total,
      answered: result.answered,
      percentile: result.percentile,
      accuracy: result.accuracy,
      timeTaken: result.timeTaken,
      tabWarnings: result.tabWarnings,
      sectionStats: result.sectionStats
    };

    localStorage.setItem(completedResultsStorageKey, JSON.stringify([completedResult, ...savedResults]));
  } catch {
    // The result page still works if local result history cannot be saved.
  }
}

export default function TestInterface({ API, candidate, selectedSection, onFinish }) {
  const durationSeconds = (Number(selectedSection.durationMinutes) || 30) * 60;
  const storageKey = `assessment-progress-${candidate.name}-${selectedSection.section}-${selectedSection.company || "general"}-${selectedSection.nqtPart || "all"}-${selectedSection.sectionPartId || selectedSection.advancedSectionId || "all-sections"}-${selectedSection.difficulty}-${selectedSection.quiz || "Quiz1"}-${selectedSection.testType}-${selectedSection.chapter || "full"}`;
  const [questions] = useState(() =>
    selectedSection.testType === "Company PYQ"
      ? getCompanyQuestionSet(getQuestionBank(), selectedSection.companyPattern)
      : getQuestionBank().filter(question => {
      if (question.section !== selectedSection.section) return false;
      if (question.difficulty !== selectedSection.difficulty) return false;
      if ((question.quiz || "Quiz1") !== (selectedSection.quiz || "Quiz1")) return false;
      if (selectedSection.testType === "Chapterwise" && question.chapter !== selectedSection.chapter) return false;
      return true;
    })
  );
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(storageKey))?.answers || {};
    } catch {
      return {};
    }
  });
  const [review, setReview] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(storageKey))?.review || {};
    } catch {
      return {};
    }
  });
  const [selectedLanguage, setSelectedLanguage] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(storageKey))?.selectedLanguage || "";
    } catch {
      return "";
    }
  });
  const [timeLeft, setTimeLeft] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(storageKey))?.timeLeft || durationSeconds;
    } catch {
      return durationSeconds;
    }
  });
  const [tabWarnings, setTabWarnings] = useState(0);
  const [showSubmit, setShowSubmit] = useState(false);
  const [savedAt, setSavedAt] = useState("Just now");
  const submittedRef = useRef(false);
  const codeEditorRef = useRef(null);
  const currentQuestion = questions[index];
  const sections = useMemo(() => [...new Set(questions.map(question => question.section))], [questions]);
  const isCodingTest = questions.some(question => question.questionType === "coding");
  const isManualAnswerTest = questions.some(question => question.questionType === "coding" || question.questionType === "writing");
  const languageOptions = currentQuestion?.languageOptions || questions.find(question => question.languageOptions)?.languageOptions || ["C", "C++", "Java", "Perl", "Python"];
  const answeredCount = Object.values(answers).filter(value => String(value || "").trim()).length;
  const progress = questions.length ? Math.round((answeredCount / questions.length) * 100) : 0;
  const isTimerWarning = timeLeft <= 120;

  useEffect(() => {
    const payload = { answers, review, selectedLanguage, timeLeft, updatedAt: Date.now() };
    localStorage.setItem(storageKey, JSON.stringify(payload));
    setSavedAt(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
  }, [answers, review, selectedLanguage, storageKey, timeLeft]);

  useEffect(() => {
    if (!codeEditorRef.current || currentQuestion?.questionType !== "coding") return;
    codeEditorRef.current.style.height = "auto";
    codeEditorRef.current.style.height = `${Math.max(codeEditorRef.current.scrollHeight, 560)}px`;
  }, [answers, currentQuestion?.id, currentQuestion?.questionType, selectedLanguage]);

  const finishTest = useCallback(() => {
    if (submittedRef.current) return;
    submittedRef.current = true;

    const score = questions.filter(question => (
      question.questionType !== "coding" && question.questionType !== "writing" && answers[question.id] === question.answer
    )).length;
    const timeTaken = durationSeconds - timeLeft;
    const sectionStats = buildSectionStats(questions, answers, selectedSection);
    const solutions = questions.map((question, solutionIndex) => ({
      id: question.id,
      number: solutionIndex + 1,
      section: selectedSection.testType === "Company PYQ" ? getSectionLabel(question.section) : question.section,
      chapter: question.chapter,
      questionType: question.questionType || "mcq",
      question: question.question,
      options: question.options,
      selected: answers[question.id] || "",
      selectedLanguage: question.questionType === "coding" ? selectedLanguage : "",
      answer: question.answer,
      isCorrect: question.questionType !== "coding" && question.questionType !== "writing" && answers[question.id] === question.answer
    }));
    const result = {
      assessmentSection: selectedSection.label,
      difficulty: selectedSection.difficulty,
      quiz: selectedSection.quiz || "Quiz1",
      testType: selectedSection.testType,
      chapter: selectedSection.testType === "Chapterwise" || selectedSection.testType === "Module Test" || selectedSection.testType === "Company PYQ" ? selectedSection.chapter : "All chapters",
      company: selectedSection.company || "",
      nqtPart: selectedSection.nqtPart || "",
      advancedSectionId: selectedSection.advancedSectionId || "",
      sectionPartId: selectedSection.sectionPartId || "",
      nextSectionId: selectedSection.nextSectionId || selectedSection.companyPattern?.nextSectionId || "",
      score,
      total: questions.length,
      answered: answeredCount,
      percentile: Math.min(99, 52 + score * 4),
      accuracy: answeredCount ? Math.round((score / answeredCount) * 100) : 0,
      timeTaken,
      sectionStats,
      solutions,
      selectedLanguage: isManualAnswerTest ? selectedLanguage : "",
      tabWarnings
    };

    saveCompletedResult(candidate, selectedSection, result);

    fetch(`${API}/save-score`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: candidate.name,
        email: candidate.email || "",
        assessmentSection: selectedSection.label,
        difficulty: selectedSection.difficulty,
        quiz: selectedSection.quiz || "Quiz1",
        testType: selectedSection.testType,
        chapter: selectedSection.testType === "Chapterwise" || selectedSection.testType === "Module Test" || selectedSection.testType === "Company PYQ" ? selectedSection.chapter : "All chapters",
        company: selectedSection.company || "",
        nqtPart: selectedSection.nqtPart || "",
        advancedSectionId: selectedSection.advancedSectionId || "",
        score,
        total: questions.length,
        accuracy: result.accuracy,
        timeTaken,
        sections: sectionStats
      })
    }).catch(() => {});

    localStorage.removeItem(storageKey);
    onFinish(result);
  }, [API, answers, answeredCount, candidate, durationSeconds, isManualAnswerTest, onFinish, questions, selectedLanguage, selectedSection, storageKey, tabWarnings, timeLeft]);

  useEffect(() => {
    if (submittedRef.current) return undefined;
    if (timeLeft <= 0) {
      finishTest();
      return undefined;
    }

    const interval = setInterval(() => setTimeLeft(value => value - 1), 1000);
    return () => clearInterval(interval);
  }, [finishTest, timeLeft]);

  useEffect(() => {
    const warnTabSwitch = () => {
      if (document.hidden && !submittedRef.current) {
        setTabWarnings(value => value + 1);
      }
    };

    document.addEventListener("visibilitychange", warnTabSwitch);
    return () => document.removeEventListener("visibilitychange", warnTabSwitch);
  }, []);

  useEffect(() => {
    document.documentElement.requestFullscreen?.().catch(() => {});
  }, []);

  const selectAnswer = option => {
    setAnswers(current => ({ ...current, [currentQuestion.id]: option }));
  };

  const questionStatus = question => {
    if (review[question.id]) return "review";
    if (String(answers[question.id] || "").trim()) return "answered";
    return "pending";
  };

  if (!currentQuestion) {
    return (
      <main className="grid min-h-screen place-items-center bg-slate-100 px-4 text-slate-950 dark:bg-slate-950 dark:text-white">
        <Card className="max-w-lg p-6 text-center">
          <h1 className="text-xl font-black">No questions found</h1>
          <p className="mt-2 text-sm font-semibold text-slate-500 dark:text-slate-400">This test pattern does not have active questions yet.</p>
        </Card>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100 text-slate-950 dark:bg-slate-950 dark:text-white">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/85 px-4 py-3 backdrop-blur dark:border-slate-800 dark:bg-slate-950/85">
        <div className="mx-auto flex w-full max-w-[118rem] flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-300">Live Assessment</p>
            <h1 className="text-lg font-black">{selectedSection.label}</h1>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {selectedSection.difficulty} | {selectedSection.quiz || "Quiz1"} | {selectedSection.testType}
              {selectedSection.company ? ` | ${selectedSection.company}` : ""}
              {selectedSection.testType === "Chapterwise" || selectedSection.testType === "Module Test" || selectedSection.testType === "Company PYQ" ? ` | ${selectedSection.chapter}` : ""}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
              <Save size={16} /> Saved {savedAt}
            </span>
            <span
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-lg font-black ${isTimerWarning ? "bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-200" : "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-200"}`}
            >
              <Clock3 size={18} /> {formatTime(timeLeft)}
            </span>
            <Button variant="secondary" onClick={() => document.documentElement.requestFullscreen?.()}>
              <Expand size={16} /> Fullscreen
            </Button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-[118rem] items-start gap-3 px-4 py-4 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <section className={isCodingTest ? "grid min-w-0 gap-3" : "grid min-w-0 gap-3"}>
          <Card className={isCodingTest ? "p-4" : "p-4"}>
            {isCodingTest ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    {sections.map(section => (
                      <button
                        className={`rounded-full px-4 py-2 text-sm font-bold transition ${section === currentQuestion.section ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-indigo-700 dark:bg-slate-800 dark:text-slate-300"}`}
                        key={section}
                        onClick={() => setIndex(questions.findIndex(question => question.section === section))}
                      >
                        {selectedSection.testType === "Company PYQ" ? getSectionLabel(section) : section}
                      </button>
                    ))}
                    <span className="rounded-full bg-slate-100 px-3 py-2 text-sm font-black text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {progress}% complete
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-black uppercase tracking-wide text-indigo-600 dark:text-indigo-300">Language</span>
                    {languageOptions.map(language => (
                      <button
                        className={`rounded-xl border px-4 py-2 text-sm font-black transition ${
                          selectedLanguage === language
                            ? "border-indigo-600 bg-indigo-600 text-white"
                            : "border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:bg-indigo-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
                        }`}
                        key={language}
                        onClick={() => setSelectedLanguage(language)}
                        type="button"
                      >
                        {language}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div className="h-full bg-indigo-600 dark:bg-indigo-300" style={{ width: `${progress}%` }} />
                </div>
                {!selectedLanguage ? (
                  <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-sm font-bold text-amber-700 dark:border-amber-500/20 dark:bg-amber-500/15 dark:text-amber-200">
                    Choose a language before writing code.
                  </p>
                ) : null}
              </>
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {sections.map(section => (
                      <button
                        className={`min-h-10 rounded-full px-5 text-sm font-bold transition ${section === currentQuestion.section ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-indigo-700 dark:bg-slate-800 dark:text-slate-300"}`}
                        key={section}
                        onClick={() => setIndex(questions.findIndex(question => question.section === section))}
                      >
                        {selectedSection.testType === "Company PYQ" ? getSectionLabel(section) : section}
                      </button>
                    ))}
                  </div>
                  <p className="text-sm font-bold text-slate-500 dark:text-slate-400">{progress}% complete</p>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div className="h-full bg-indigo-600 dark:bg-indigo-300" style={{ width: `${progress}%` }} />
                </div>
              </>
            )}
          </Card>

          <Card className={isCodingTest ? "p-3 sm:p-4" : "p-4 sm:p-6"}>
            <div key={currentQuestion.id}>
                <div className={currentQuestion.questionType === "coding" ? "flex flex-wrap items-center justify-between gap-3" : "flex flex-wrap items-start justify-between gap-4"}>
                  <div>
                    <p className={currentQuestion.questionType === "coding" ? "text-xs font-black uppercase tracking-wide text-indigo-600 dark:text-indigo-300" : "text-sm font-bold text-indigo-600 dark:text-indigo-300"}>{currentQuestion.section}</p>
                    <h2 className={currentQuestion.questionType === "coding" ? "mt-0.5 text-lg font-black leading-tight" : "mt-2 text-2xl font-black leading-tight"}>Question {index + 1}</h2>
                  </div>
                  <Button
                    variant={review[currentQuestion.id] ? "primary" : "secondary"}
                    onClick={() => setReview(current => ({ ...current, [currentQuestion.id]: !current[currentQuestion.id] }))}
                  >
                    <Flag size={17} /> {review[currentQuestion.id] ? "Marked" : "Mark Review"}
                  </Button>
                </div>

                {currentQuestion.questionType === "coding" ? (
                  <div className="mt-3 grid gap-3 xl:grid-cols-[minmax(0,0.95fr)_minmax(30rem,1.05fr)]">
                    <div className="min-w-0 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/40">
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <p className="text-xs font-black uppercase tracking-wide text-slate-600 dark:text-slate-300">Question</p>
                        <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-black text-slate-500 ring-1 ring-slate-200 dark:bg-white/10 dark:text-slate-300 dark:ring-white/10">
                          Problem {index + 1}
                        </span>
                      </div>
                      <p className="whitespace-pre-wrap text-sm font-bold leading-6 text-slate-900 dark:text-slate-100">{currentQuestion.question}</p>
                      {currentQuestion.expectedComplexity ? (
                        <p className="mt-3 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-black text-blue-700 dark:border-blue-500/20 dark:bg-blue-500/15 dark:text-blue-200">
                          Expected complexity: {currentQuestion.expectedComplexity}
                        </p>
                      ) : null}
                    </div>

                    <div className="min-w-0">
                      <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                        <p className="text-xs font-black uppercase tracking-wide text-slate-600 dark:text-slate-300">
                          Answer editor {selectedLanguage ? `| ${selectedLanguage}` : ""}
                        </p>
                        <p className="text-xs font-bold text-slate-500 dark:text-slate-400">Autosaved</p>
                      </div>
                      <textarea
                        className="min-h-[35rem] w-full resize-none overflow-hidden rounded-xl border border-slate-200 bg-slate-950 px-4 py-3 font-mono text-sm leading-6 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/10 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700"
                        disabled={!selectedLanguage}
                        onChange={event => {
                          selectAnswer(event.target.value);
                          event.target.style.height = "auto";
                          event.target.style.height = `${Math.max(event.target.scrollHeight, 560)}px`;
                        }}
                        placeholder={selectedLanguage ? `Write your ${selectedLanguage} solution here...` : "Select a language first."}
                        ref={codeEditorRef}
                        spellCheck="false"
                        value={answers[currentQuestion.id] || ""}
                      />
                    </div>
                  </div>
                ) : currentQuestion.questionType === "writing" ? (
                  <div className="mt-6 grid gap-3">
                    <p className="text-xl font-bold leading-9 text-slate-900 dark:text-slate-100">{currentQuestion.question}</p>
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/40">
                      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                        <p className="text-xs font-black uppercase tracking-wide text-slate-600 dark:text-slate-300">English Writing Answer</p>
                        <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-black text-slate-500 ring-1 ring-slate-200 dark:bg-white/10 dark:text-slate-300 dark:ring-white/10">
                          Manual evaluation
                        </span>
                      </div>
                      <textarea
                        className="min-h-72 w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold leading-6 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                        onChange={event => selectAnswer(event.target.value)}
                        placeholder="Write your essay response here..."
                        value={answers[currentQuestion.id] || ""}
                      />
                    </div>
                  </div>
                ) : (
                  <>
                  <p className="mt-5 text-xl font-bold leading-8 text-slate-900 dark:text-slate-100">{currentQuestion.question}</p>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {(currentQuestion.options || []).map(option => {
                      const isSelected = answers[currentQuestion.id] === option;

                      return (
                        <button
                          className={`min-h-14 rounded-xl border px-4 py-3 text-left font-semibold transition hover:-translate-y-0.5 hover:shadow-soft ${isSelected ? "border-indigo-500 bg-indigo-50 text-indigo-800 ring-4 ring-indigo-500/10 dark:border-indigo-300 dark:bg-indigo-500/15 dark:text-indigo-100" : "border-slate-200 bg-white text-slate-700 hover:border-indigo-200 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"}`}
                          key={option}
                          onClick={() => selectAnswer(option)}
                        >
                          <span className="flex items-center justify-between gap-3">
                            {option}
                            {isSelected ? <CheckCircle2 className="text-indigo-600 dark:text-indigo-300" size={20} /> : null}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  </>
                )}
            </div>
          </Card>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <Button variant="secondary" disabled={index === 0} onClick={() => setIndex(value => Math.max(0, value - 1))}>
              <ArrowLeft size={17} /> Previous
            </Button>
            <div className="flex gap-3">
              <Button variant="secondary" disabled={index === questions.length - 1} onClick={() => setIndex(value => Math.min(questions.length - 1, value + 1))}>
                Next <ArrowRight size={17} />
              </Button>
              <Button onClick={() => setShowSubmit(true)}>
                <Send size={17} /> Submit
              </Button>
            </div>
          </div>
        </section>

        <aside className="grid min-w-0 gap-3 self-start lg:sticky lg:top-24">
          <Card className="p-4">
            <h3 className="text-base font-black">Palette</h3>
            <div className="mt-3 grid grid-cols-4 gap-2">
              {questions.map((question, itemIndex) => {
                const status = questionStatus(question);
                const colors = {
                  answered: "bg-emerald-500 text-white",
                  review: "bg-amber-400 text-amber-950",
                  pending: "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-300"
                };

                return (
                  <button
                    className={`aspect-square min-h-12 rounded-lg text-sm font-black transition ring-offset-2 dark:ring-offset-slate-900 ${colors[status]} ${itemIndex === index ? "ring-2 ring-indigo-500" : ""}`}
                    key={question.id}
                    onClick={() => setIndex(itemIndex)}
                    title={question.section}
                  >
                    {itemIndex + 1}
                  </button>
                );
              })}
            </div>
          </Card>

          <Card className="p-4">
            <h3 className="text-base font-black">Status</h3>
            <div className="mt-3 grid gap-2 text-sm font-semibold text-slate-600 dark:text-slate-300">
              <p>Answered: {answeredCount}</p>
              <p>Marked: {Object.values(review).filter(Boolean).length}</p>
              <p>Unanswered: {questions.length - answeredCount}</p>
              <p className="flex items-center gap-2 text-amber-600 dark:text-amber-300"><AlertTriangle size={16} /> Tab warnings: {tabWarnings}</p>
            </div>
          </Card>
        </aside>
      </div>

      {showSubmit ? (
        <Modal
          title="Submit assessment?"
          description="Please confirm your submission. You cannot change answers after this step."
          actions={
            <>
              <Button variant="secondary" onClick={() => setShowSubmit(false)}>Review Again</Button>
              <Button onClick={finishTest}>Confirm Submit</Button>
            </>
          }
        >
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-950">
              <p className="text-2xl font-black">{answeredCount}</p>
              <p className="text-xs text-slate-500">Answered</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-950">
              <p className="text-2xl font-black">{questions.length - answeredCount}</p>
              <p className="text-xs text-slate-500">Pending</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-950">
              <p className="text-2xl font-black">{Object.values(review).filter(Boolean).length}</p>
              <p className="text-xs text-slate-500">Review</p>
            </div>
          </div>
        </Modal>
      ) : null}
    </main>
  );
}
