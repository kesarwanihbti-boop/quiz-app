import { Moon, Sun } from "lucide-react";
import React, { useEffect, useLayoutEffect, useState } from "react";
import { flushSync } from "react-dom";
import AdminDashboard from "./components/AdminDashboard.jsx";
import InstructionsPage from "./components/InstructionsPage.jsx";
import LandingPage from "./components/LandingPage.jsx";
import LoginPage from "./components/LoginPage.jsx";
import ResultDashboard from "./components/ResultDashboard.jsx";
import SectionSelectionPage, { assessmentSections } from "./components/SectionSelectionPage.jsx";
import TestInterface from "./components/TestInterface.jsx";
import { Button } from "./components/ui.jsx";
import { companyPyqTests, getCompanyQuestionSet } from "./data/companyPyqs.js";
import { getQuestionBank } from "./data/questionStore.js";

const API = import.meta.env.VITE_API_URL || window.location.origin;
const syllabusStorageKey = "quiz-admin-syllabus";

function resetPageScroll() {
  const scrollTarget = document.scrollingElement || document.documentElement;
  scrollTarget.scrollTop = 0;
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
  scrollTarget.scrollTo?.({ top: 0, left: 0, behavior: "auto" });
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  document.getElementById("app-scroll-top")?.scrollIntoView?.({ block: "start", inline: "nearest", behavior: "auto" });
  document.querySelector("[data-page-root]")?.scrollTo?.(0, 0);
}

function getInitialDarkMode() {
  try {
    const savedTheme = localStorage.getItem("quiz-theme");
    if (savedTheme) return savedTheme === "dark";
  } catch {
    return false;
  }

  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
}

function getSavedSyllabus() {
  try {
    const savedSyllabus = JSON.parse(localStorage.getItem(syllabusStorageKey));
    return savedSyllabus && typeof savedSyllabus === "object" && !Array.isArray(savedSyllabus) ? savedSyllabus : {};
  } catch {
    return {};
  }
}

function getChapters(questions, sectionName) {
  const questionChapters = questions
    .filter(question => question.section === sectionName)
    .map(question => question.chapter);
  const savedChapters = Array.isArray(getSavedSyllabus()[sectionName]) ? getSavedSyllabus()[sectionName] : [];

  return [...new Set([...questionChapters, ...savedChapters].map(chapter => String(chapter).trim()).filter(Boolean))];
}

function buildDefaultSelection(section) {
  const questions = getQuestionBank();
  const chapters = getChapters(questions, section.section);
  const firstQuestion = questions.find(question => question.section === section.section);
  const difficulty = firstQuestion?.difficulty || "Easy";
  const quiz = firstQuestion?.quiz || "Quiz1";
  const chapter = firstQuestion?.chapter || chapters[0] || "General";

  return {
    ...section,
    difficulty,
    quiz,
    testType: "Chapterwise",
    chapter,
    activeQuestions: questions.filter(question => (
      question.section === section.section &&
      question.difficulty === difficulty &&
      (question.quiz || "Quiz1") === quiz &&
      question.chapter === chapter
    )).length
  };
}

function buildCompanySelection(companyName, partId = "", sectionPartId = "") {
  const companyPattern = companyPyqTests.find(item => item.company === companyName) || companyPyqTests[0];
  const partPattern = companyPattern.parts?.find(part => part.id === partId);
  const sectionPartPattern = partPattern?.sectionParts?.find(sectionPart => sectionPart.id === sectionPartId);
  const effectivePattern = partPattern
    ? {
        ...companyPattern,
        ...partPattern,
        ...(sectionPartPattern || {}),
        company: companyPattern.company,
        accent: companyPattern.accent,
        partId: partPattern.id,
        sectionPartId: sectionPartPattern?.id || "",
        nextSectionId: sectionPartPattern?.nextSectionId || ""
      }
    : companyPattern;
  const activeQuestions = getCompanyQuestionSet(getQuestionBank(), effectivePattern).length;

  return {
    label: sectionPartPattern?.label || partPattern?.label || `${companyPattern.company} PYQ Test`,
    section: "Company PYQ",
    company: companyPattern.company,
    nqtPart: partPattern?.id || "",
    advancedSectionId: sectionPartPattern?.advancedSectionId || "",
    sectionPartId: sectionPartPattern?.id || "",
    nextSectionId: sectionPartPattern?.nextSectionId || "",
    companyPattern: effectivePattern,
    sections: effectivePattern.sections,
    difficulty: effectivePattern.difficulty,
    quiz: "PYQ",
    testType: "Company PYQ",
    chapter: sectionPartPattern?.shortLabel || partPattern?.shortLabel || "Quant, Reasoning, Verbal",
    activeQuestions,
    durationMinutes: effectivePattern.durationMinutes
  };
}

function buildCombinedResult(results) {
  if (!results.length) return null;

  const sectionStats = results.reduce((stats, result) => {
    Object.entries(result.sectionStats || {}).forEach(([section, sectionResult]) => {
      const current = stats[section] || { total: 0, answered: 0, correct: 0, timeSpent: 0 };
      stats[section] = {
        total: current.total + (Number(sectionResult.total) || 0),
        answered: current.answered + (Number(sectionResult.answered) || 0),
        correct: current.correct + (Number(sectionResult.correct) || 0),
        timeSpent: current.timeSpent + (Number(sectionResult.timeSpent) || 0)
      };
    });
    return stats;
  }, {});
  const score = results.reduce((sum, result) => sum + (Number(result.score) || 0), 0);
  const total = results.reduce((sum, result) => sum + (Number(result.total) || 0), 0);
  const answered = results.reduce((sum, result) => sum + (Number(result.answered) || 0), 0);
  const timeTaken = results.reduce((sum, result) => sum + (Number(result.timeTaken) || 0), 0);
  const tabWarnings = results.reduce((sum, result) => sum + (Number(result.tabWarnings) || 0), 0);

  return {
    assessmentSection: "Combined Assessment",
    difficulty: "All submitted tests",
    quiz: "",
    testType: "",
    chapter: "",
    score,
    total,
    answered,
    accuracy: answered ? Math.round((score / answered) * 100) : 0,
    timeTaken,
    sectionStats,
    tabWarnings
  };
}

function App() {
  const [page, setPage] = useState("landing");
  const [candidate, setCandidate] = useState(null);
  const [selectedSection, setSelectedSection] = useState(null);
  const [result, setResult] = useState(null);
  const [sessionResults, setSessionResults] = useState([]);
  const [darkMode, setDarkMode] = useState(getInitialDarkMode);
  const [defaultTestType, setDefaultTestType] = useState("Chapterwise");
  const [defaultCompany, setDefaultCompany] = useState("");

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    try {
      localStorage.setItem("quiz-theme", darkMode ? "dark" : "light");
    } catch {
      // Theme still works for this session if browser storage is unavailable.
    }

    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  useLayoutEffect(() => {
    resetPageScroll();
    const frame = window.requestAnimationFrame(resetPageScroll);
    const timeout = window.setTimeout(resetPageScroll, 0);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
    };
  }, [page, selectedSection?.label, selectedSection?.sectionPartId]);

  const goToPage = nextPage => {
    resetPageScroll();
    flushSync(() => {
      setPage(nextPage);
    });
    resetPageScroll();
    window.requestAnimationFrame(resetPageScroll);
    window.requestAnimationFrame(() => window.requestAnimationFrame(resetPageScroll));
    window.setTimeout(resetPageScroll, 25);
    window.setTimeout(resetPageScroll, 100);
  };

  const restart = () => {
    setCandidate(null);
    setSelectedSection(null);
    setResult(null);
    setSessionResults([]);
    goToPage("landing");
  };

  const startSection = section => {
    resetPageScroll();
    setSelectedSection(section);
    goToPage("instructions");
  };

  const startNextTcsAdvancedSection = () => {
    if (!result?.nextSectionId) return;
    startSection(buildCompanySelection("TCS", "advanced", result.nextSectionId));
  };

  const retest = () => {
    setSelectedSection(null);
    goToPage("section-select");
  };

  const startLogin = options => {
    resetPageScroll();
    setDefaultTestType(options?.testType || "Chapterwise");
    setDefaultCompany(options?.company || "");
    goToPage("login");
  };

  const renderPage = () => {
    if (page === "admin") {
      return <AdminDashboard onBack={() => goToPage(result ? "results" : "landing")} />;
    }

    if (page === "login") {
      return (
        <LoginPage
          onBack={() => goToPage("landing")}
          onContinue={details => {
            resetPageScroll();
            setCandidate(details);
            const defaultCompanyPattern = companyPyqTests.find(item => item.company === defaultCompany);
            const nextSelection = defaultTestType === "Company PYQ" && defaultCompany && !defaultCompanyPattern?.parts ? buildCompanySelection(defaultCompany) : null;
            setSelectedSection(nextSelection);
            setResult(null);
            setSessionResults([]);
            goToPage(nextSelection ? "instructions" : "section-select");
          }}
        />
      );
    }

    if (page === "section-select" && candidate) {
      return (
        <SectionSelectionPage
          candidate={candidate}
          defaultCompany={defaultCompany}
          defaultTestType={defaultTestType}
          onBack={() => goToPage(result ? "results" : "login")}
          onSelect={startSection}
        />
      );
    }

    if (page === "instructions" && candidate && selectedSection) {
      return (
        <InstructionsPage
          candidate={candidate}
          selectedSection={selectedSection}
          onBack={() => goToPage("section-select")}
          onBegin={() => goToPage("test")}
        />
      );
    }

    if (page === "test" && candidate && selectedSection) {
      return (
        <TestInterface
          API={API}
          candidate={candidate}
          selectedSection={selectedSection}
          onFinish={testResult => {
            resetPageScroll();
            setSessionResults(current => [...current, testResult]);
            setResult(testResult);
            goToPage("results");
          }}
        />
      );
    }

    if (page === "results" && candidate && result) {
      return (
        <ResultDashboard
          candidate={candidate}
          result={result}
          combinedResult={buildCombinedResult(sessionResults)}
          submittedResults={sessionResults}
          completedCount={sessionResults.length}
          remainingSections={assessmentSections.filter(section => !sessionResults.some(item => item.sectionStats?.[section.section]))}
          onAdmin={() => goToPage("admin")}
          onStartNextSection={result?.nextSectionId ? startNextTcsAdvancedSection : null}
          nextSectionLabel={result?.nextSectionId ? "Start Advanced Section 2" : ""}
          onRestart={restart}
          onRetest={retest}
          onStartSection={section => startSection(buildDefaultSelection(section))}
        />
      );
    }

    return <LandingPage onAdmin={() => goToPage("admin")} onStart={startLogin} />;
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-950 antialiased transition-colors dark:bg-slate-950 dark:text-white">
      <span aria-hidden="true" className="block h-0 w-0" id="app-scroll-top" />
      <div className="fixed bottom-4 right-4 z-50">
        <Button
          aria-label="Toggle theme"
          className="h-11 w-11 rounded-full p-0"
          variant="secondary"
          onClick={() => setDarkMode(value => !value)}
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </Button>
      </div>

      <div data-page-root key={`${page}-${selectedSection?.label || ""}-${selectedSection?.sectionPartId || ""}`}>
        {renderPage()}
      </div>
    </div>
  );
}

export default App;
