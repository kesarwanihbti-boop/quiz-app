import { ArrowLeft, BookOpenCheck, ClipboardList, FileSpreadsheet, GripVertical, Plus, Search, Send, Sparkles, Trash2, UploadCloud, Users } from "lucide-react";
import React, { useEffect, useMemo, useState } from "react";
import { companyPyqTests, getCompanyDifficultyLevels } from "../data/companyPyqs.js";
import { getQuestionBank, saveCustomQuestions } from "../data/questionStore";
import { Button, Card, MetricCard, SectionTag } from "./ui.jsx";

const difficultyOptions = ["Easy", "Moderate", "Difficult"];
const quizOptions = ["Quiz1", "Quiz2", "Quiz3"];
const defaultSections = ["Quantitative", "Logical Reasoning", "Verbal"];
const syllabusStorageKey = "quiz-admin-syllabus";
const completedResultsStorageKey = "quiz-completed-results";
const defaultSyllabusTopics = {
  Quantitative: [
    "Number System",
    "Surds and Indices",
    "Average",
    "Problems on Ages",
    "Ratio and Proportion",
    "Partnership",
    "Percentages",
    "Profit and Loss",
    "Simple Interest and Compound Interest",
    "Mixture and Allegation",
    "Time and Work",
    "Pipes and Cisterns",
    "Time, Speed and Distance",
    "Boats and Streams",
    "Set Theory",
    "Permutation and Combination",
    "Probability",
    "Mensuration (2D and 3D)",
    "Data Interpretations",
    "Number Series",
    "Logarithms",
    "Data Sufficiency"
  ],
  "Logical Reasoning": [
    "Direction Sense Test",
    "Blood Relations",
    "Order and Ranking",
    "Analogy & Classification, Alphabet Series",
    "Coding and Decoding",
    "Mathematical Operations",
    "Clocks and Calendars",
    "Inequalities",
    "Syllogism",
    "Venn Diagrams",
    "Data Sufficiency",
    "Linear & Circular Seating Arrangement",
    "Mixed Seating & Puzzle Practice",
    "Input Output",
    "Puzzle Solving",
    "Logical Sequence and Pattern Recognition",
    "Analytical Reasoning and Logical Deduction",
    "Figure Completion, Figure Series & Pattern Recognition",
    "Mirror Images & Water Images",
    "Embedded & Counting Figures",
    "Paper Folding & Paper Cutting",
    "Matrix Reasoning & Logical Venn Diagram",
    "Cube and Dice"
  ],
  Verbal: [
    "Basic Grammar (Nouns, Pronouns, Verbs, Adjectives, Adverbs, Conjunctions, Articles, Prepositions, Tenses, Subject Verb Agreement)",
    "Vocabulary (Synonyms, Antonyms, Word Usage, Contextual Vocabulary, Spelling Correction)",
    "One Word Substitution",
    "Idioms and Phrases",
    "Fill in the Blanks and Sentence Completion",
    "Error Detection and Sentence Correction",
    "Sentence Improvement",
    "Active and Passive Voice",
    "Direct and Indirect Speech",
    "Cloze Test",
    "Sentence Arrangement and Para Jumbles",
    "Para Completion and Passage Completion",
    "Reading Comprehension and Reading Speed Accuracy",
    "Critical Reasoning (Statement and Conclusion, Statement and Assumption, Theme Detection, Verbal Analogies, Odd One Out)"
  ]
};

const adminTools = [
  { id: "ai", label: "Create with AI", icon: Sparkles },
  { id: "bulk", label: "Bulk Upload", icon: UploadCloud },
  { id: "add", label: "Add Question", icon: Plus },
  { id: "syllabus", label: "Syllabus", icon: BookOpenCheck },
  { id: "bank", label: "Question Bank", icon: Search },
  { id: "reports", label: "Results", icon: Users }
];

function buildInitialSyllabus(questions) {
  return defaultSections.reduce((syllabus, section) => {
    const topics = questions
      .filter(question => question.section === section)
      .map(question => question.chapter)
      .filter(Boolean);

    return {
      ...syllabus,
      [section]: [...new Set([...(defaultSyllabusTopics[section] || []), ...topics])]
    };
  }, {});
}

function mergeSyllabus(baseSyllabus, savedSyllabus) {
  if (!savedSyllabus || typeof savedSyllabus !== "object" || Array.isArray(savedSyllabus)) {
    return baseSyllabus;
  }

  return [...new Set([...Object.keys(baseSyllabus), ...Object.keys(savedSyllabus)])].reduce((syllabus, section) => {
    const baseTopics = Array.isArray(baseSyllabus[section]) ? baseSyllabus[section] : [];
    const savedTopics = Array.isArray(savedSyllabus[section]) ? savedSyllabus[section] : [];

    return {
      ...syllabus,
      [section]: [...new Set([...baseTopics, ...savedTopics].map(topic => String(topic).trim()).filter(Boolean))]
    };
  }, {});
}

function getInitialSyllabus() {
  const baseSyllabus = buildInitialSyllabus(getQuestionBank());

  try {
    const savedSyllabus = JSON.parse(localStorage.getItem(syllabusStorageKey));
    if (savedSyllabus && typeof savedSyllabus === "object" && !Array.isArray(savedSyllabus)) {
      return [...new Set([...Object.keys(baseSyllabus), ...Object.keys(savedSyllabus)])].reduce((syllabus, section) => {
        const savedTopics = Array.isArray(savedSyllabus[section]) ? savedSyllabus[section] : null;

        return {
          ...syllabus,
          [section]: savedTopics
            ? savedTopics.map(topic => String(topic).trim()).filter(Boolean)
            : baseSyllabus[section]
        };
      }, {});
    }

    return baseSyllabus;
  } catch {
    return baseSyllabus;
  }
}

function normalizeOptions(options, answer) {
  const cleanOptions = options.map(option => String(option).trim()).filter(Boolean);
  const uniqueOptions = [...new Set([answer, ...cleanOptions].filter(Boolean))];

  while (uniqueOptions.length < 4) {
    uniqueOptions.push(`Option ${String.fromCharCode(65 + uniqueOptions.length)}`);
  }

  return uniqueOptions.slice(0, 4);
}

function parseJsonQuestions(text, defaults) {
  try {
    const parsed = JSON.parse(text);
    const list = Array.isArray(parsed) ? parsed : parsed.questions;

    if (!Array.isArray(list)) return [];

    return list
      .map((item, index) => {
        const answer = String(item.answer || item.correctAnswer || "").trim();
        const question = String(item.question || item.prompt || "").trim();

        if (!question || !answer) return null;

        return {
          id: `ai-bulk-${Date.now()}-${index}`,
          section: item.section || defaults.section,
          chapter: item.chapter || defaults.chapter,
          difficulty: item.difficulty || defaults.difficulty,
          quiz: item.quiz || defaults.quiz || "Quiz1",
          company: item.company || defaults.company || "",
          sourceType: item.sourceType || defaults.sourceType || "",
          sourceName: item.sourceName || defaults.sourceName || "",
          sourceUrl: item.sourceUrl || defaults.sourceUrl || "",
          year: item.year || defaults.year || "",
          isPyq: Boolean(item.isPyq || defaults.isPyq),
          difficultyVerified: Boolean(item.difficultyVerified || defaults.difficultyVerified),
          question,
          options: normalizeOptions(Array.isArray(item.options) ? item.options : [], answer),
          answer
        };
      })
      .filter(Boolean);
  } catch {
    return [];
  }
}

function parseTextQuestions(text, defaults) {
  const blocks = text
    .split(/\n\s*\n|(?=\n?\s*(?:Q(?:uestion)?\.?\s*\d*[:.)]))/i)
    .map(block => block.trim())
    .filter(Boolean);

  return blocks
    .map((block, index) => {
      const lines = block.split("\n").map(line => line.trim()).filter(Boolean);
      const answerLine = lines.find(line => /^(answer|correct answer)\s*[:.)-]/i.test(line));
      const answer = answerLine?.replace(/^(answer|correct answer)\s*[:.)-]\s*/i, "").trim();

      if (!answer) return null;

      const optionLines = lines.filter(line => /^[A-Da-d][).:-]\s+/.test(line) || /^option\s+[A-Da-d]\s*[:.)-]\s+/i.test(line));
      const options = optionLines.map(line => line.replace(/^(?:option\s+)?[A-Da-d]\s*[:.)-]\s*/i, "").trim());
      const questionLines = lines.filter(line => line !== answerLine && !optionLines.includes(line));
      const question = questionLines
        .join(" ")
        .replace(/^(?:Q(?:uestion)?\.?\s*\d*[:.)]\s*)/i, "")
        .trim();

      if (!question) return null;

      return {
        id: `ai-bulk-${Date.now()}-${index}`,
        section: defaults.section,
        chapter: defaults.chapter,
        difficulty: defaults.difficulty,
        quiz: defaults.quiz || "Quiz1",
        company: defaults.company || "",
        sourceType: defaults.sourceType || "",
        sourceName: defaults.sourceName || "",
        sourceUrl: defaults.sourceUrl || "",
        year: defaults.year || "",
        nqtPart: defaults.nqtPart || "",
        isPyq: Boolean(defaults.isPyq),
        difficultyVerified: Boolean(defaults.difficultyVerified),
        question,
        options: normalizeOptions(options, answer),
        answer
      };
    })
    .filter(Boolean);
}

function parseBulkQuestions(text, defaults) {
  const jsonQuestions = parseJsonQuestions(text, defaults);
  return jsonQuestions.length ? jsonQuestions : parseTextQuestions(text, defaults);
}

function getCompanyPyqTest(company) {
  return companyPyqTests.find(test => test.company === company) || companyPyqTests[0];
}

function getCompanyPyqPartOptions(companyTest) {
  if (!companyTest?.parts?.length) return [];

  return companyTest.parts;
}

function getDefaultCompanyPyqPartId(companyTest) {
  const partOptions = getCompanyPyqPartOptions(companyTest);
  return partOptions.find(part => part.id === "advanced")?.id || partOptions[0]?.id || "";
}

function getCompanyPyqPattern(companyTest, nqtPart) {
  if (!companyTest?.parts?.length) return companyTest;

  return companyTest.parts.find(part => part.id === nqtPart) || companyTest.parts[0] || companyTest;
}

function getTcsSectionChoices(pattern) {
  if (!pattern || pattern.id === "foundation") {
    return [
      { label: "Quantitative Aptitude", section: "Quantitative", chapter: "Number System" },
      { label: "Verbal Ability", section: "Verbal", chapter: "Grammar" },
      { label: "Reasoning Ability", section: "Logical Reasoning", chapter: "Series" }
    ];
  }

  return [
    { label: "Advanced Aptitude", section: "Quantitative", chapter: "Advanced Quantitative" },
    { label: "Advanced Coding", section: "Coding", chapter: "Advanced Coding" }
  ];
}

function getBulkSectionChoices(companyTest, pattern, fallbackSections) {
  if (companyTest?.company === "TCS") return getTcsSectionChoices(pattern);

  return fallbackSections.map(section => ({ label: section, section, chapter: "" }));
}

function formatDuration(seconds = 0) {
  const minutes = Math.floor(Number(seconds) / 60);
  const remaining = Number(seconds) % 60;
  return `${minutes}m ${remaining}s`;
}

function readCompletedResults() {
  try {
    const savedResults = JSON.parse(localStorage.getItem(completedResultsStorageKey));
    return Array.isArray(savedResults) ? savedResults : [];
  } catch {
    return [];
  }
}

function escapeCsv(value) {
  const text = String(value ?? "");
  return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

function escapeCell(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function buildResultsCsv(results) {
  const headers = [
    "Submitted At",
    "Student Name",
    "Email",
    "Assessment",
    "Difficulty",
    "Quiz",
    "Test Type",
    "Chapter",
    "Score",
    "Total",
    "Answered",
    "Accuracy",
    "Percentile",
    "Time Taken",
    "Tab Warnings"
  ];
  const rows = results.map(result => [
    result.submittedAt ? new Date(result.submittedAt).toLocaleString() : "",
    result.candidateName,
    result.candidateEmail,
    result.assessmentSection,
    result.difficulty,
    result.quiz,
    result.testType,
    result.chapter,
    result.score,
    result.total,
    result.answered,
    `${result.accuracy}%`,
    `${result.percentile}%`,
    formatDuration(result.timeTaken),
    result.tabWarnings
  ]);

  return [headers, ...rows].map(row => row.map(escapeCsv).join(",")).join("\n");
}

function buildResultsWorkbook(results) {
  const headers = [
    "Submitted At",
    "Student Name",
    "Email",
    "Assessment",
    "Difficulty",
    "Quiz",
    "Test Type",
    "Chapter",
    "Score",
    "Total",
    "Answered",
    "Accuracy",
    "Percentile",
    "Time Taken",
    "Tab Warnings"
  ];
  const rows = results.map(result => [
    result.submittedAt ? new Date(result.submittedAt).toLocaleString() : "",
    result.candidateName,
    result.candidateEmail,
    result.assessmentSection,
    result.difficulty,
    result.quiz,
    result.testType,
    result.chapter,
    result.score,
    result.total,
    result.answered,
    `${result.accuracy}%`,
    `${result.percentile}%`,
    formatDuration(result.timeTaken),
    result.tabWarnings
  ]);

  return `
    <html>
      <head>
        <meta charset="utf-8" />
      </head>
      <body>
        <table>
          <thead>
            <tr>${headers.map(header => `<th>${escapeCell(header)}</th>`).join("")}</tr>
          </thead>
          <tbody>
            ${rows.map(row => `<tr>${row.map(cell => `<td>${escapeCell(cell)}</td>`).join("")}</tr>`).join("")}
          </tbody>
        </table>
      </body>
    </html>
  `;
}

function downloadFile(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export default function AdminDashboard({ onBack }) {
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_API_URL || "";
  const [activeTool, setActiveTool] = useState("ai");
  const [questions, setQuestions] = useState(getQuestionBank);
  const [completedResults, setCompletedResults] = useState(readCompletedResults);
  const [authorityEmail, setAuthorityEmail] = useState("");
  const [draggedTopic, setDraggedTopic] = useState(null);
  const [syllabus, setSyllabus] = useState(getInitialSyllabus);
  const [syllabusDraft, setSyllabusDraft] = useState({ section: "Quantitative", topic: "" });
  const [draft, setDraft] = useState({
    uploadType: "chapterwise",
    section: "Quantitative",
    chapter: "Number System",
    difficulty: "Easy",
    quiz: "Quiz1",
    company: companyPyqTests[0]?.company || "",
    companyTestType: "PYQ",
    nqtPart: getDefaultCompanyPyqPartId(companyPyqTests[0]),
    sourceName: "",
    question: "",
    answer: ""
  });
  const [bulkDraft, setBulkDraft] = useState({
    uploadType: "chapterwise",
    section: "Quantitative",
    chapter: "Number System",
    difficulty: "Easy",
    quiz: "Quiz1",
    company: companyPyqTests[0]?.company || "",
    companyTestType: "PYQ",
    nqtPart: getDefaultCompanyPyqPartId(companyPyqTests[0]),
    sourceName: "",
    year: "",
    content: ""
  });
  const [aiDraft, setAiDraft] = useState({
    uploadType: "chapterwise",
    section: "Quantitative",
    chapter: "Number System",
    difficulty: "Easy",
    quiz: "Quiz1",
    company: companyPyqTests[0]?.company || "",
    companyTestType: "PYQ",
    nqtPart: getDefaultCompanyPyqPartId(companyPyqTests[0]),
    sourceName: "",
    topic: "Number System",
    count: 5
  });
  const [bulkPreview, setBulkPreview] = useState([]);
  const [aiPreview, setAiPreview] = useState([]);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState("");
  const sections = useMemo(() => [...new Set([...defaultSections, ...questions.map(question => question.section)])], [questions]);
  const subjectDifficultyMetrics = useMemo(() => {
    return sections.map((section, index) => {
      const sectionQuestions = questions.filter(question => question.section === section);
      const detail = difficultyOptions
        .map(difficulty => `${difficulty}: ${sectionQuestions.filter(question => question.difficulty === difficulty).length}`)
        .join(" | ");

      return {
        section,
        count: sectionQuestions.length,
        detail,
        accent: ["blue", "emerald", "violet", "amber", "rose"][index % 5]
      };
    });
  }, [questions, sections]);
  const quizMetrics = useMemo(() => {
    const quizzes = [...new Set(questions.map(question => question.quiz || "Quiz1"))];

    return quizzes.map((quiz, index) => {
      const quizQuestions = questions.filter(question => (question.quiz || "Quiz1") === quiz);
      const detail = sections
        .map(section => `${section}: ${quizQuestions.filter(question => question.section === section).length}`)
        .join(" | ");

      return {
        quiz,
        count: quizQuestions.length,
        detail,
        accent: ["rose", "blue", "emerald", "violet", "amber"][index % 5]
      };
    });
  }, [questions, sections]);
  const groupedQuestionBank = useMemo(() => {
    return questions.reduce((groups, question) => {
      const section = question.section || "Unassigned";
      const difficulty = question.difficulty || "Unmarked";
      const quiz = question.quiz || "Quiz1";
      const chapter = question.chapter || "General";

      if (!groups[section]) groups[section] = {};
      if (!groups[section][difficulty]) groups[section][difficulty] = {};
      if (!groups[section][difficulty][quiz]) groups[section][difficulty][quiz] = {};
      if (!groups[section][difficulty][quiz][chapter]) groups[section][difficulty][quiz][chapter] = [];

      groups[section][difficulty][quiz][chapter].push(question);
      return groups;
    }, {});
  }, [questions]);
  const topicsFor = section => syllabus[section]?.length ? syllabus[section] : ["General"];
  const selectedBulkCompanyTest = useMemo(() => getCompanyPyqTest(bulkDraft.company), [bulkDraft.company]);
  const bulkCompanyPartOptions = useMemo(() => getCompanyPyqPartOptions(selectedBulkCompanyTest), [selectedBulkCompanyTest]);
  const selectedBulkCompanyPattern = useMemo(() => getCompanyPyqPattern(selectedBulkCompanyTest, bulkDraft.nqtPart), [bulkDraft.nqtPart, selectedBulkCompanyTest]);
  const bulkSectionChoices = bulkDraft.uploadType === "company-pyq"
    ? getBulkSectionChoices(selectedBulkCompanyTest, selectedBulkCompanyPattern, selectedBulkCompanyPattern.sections)
    : sections.map(section => ({ label: section, section, chapter: "" }));
  const bulkChapterOptions = bulkDraft.uploadType === "company-pyq"
    ? selectedBulkCompanyPattern.chapters
    : topicsFor(bulkDraft.section);
  const bulkDifficultyOptions = bulkDraft.uploadType === "company-pyq"
    ? getCompanyDifficultyLevels(selectedBulkCompanyPattern)
    : difficultyOptions;
  const getCompanyFormOptions = form => {
    const companyTest = getCompanyPyqTest(form.company);
    const partOptions = getCompanyPyqPartOptions(companyTest);
    const pattern = getCompanyPyqPattern(companyTest, form.nqtPart);
    const sectionChoices = getBulkSectionChoices(companyTest, pattern, pattern.sections);

    return {
      companyTest,
      partOptions,
      pattern,
      sectionChoices,
      difficultyOptions: getCompanyDifficultyLevels(pattern)
    };
  };
  const reviewedAiQuestions = aiPreview.filter(question => question.question.trim() && question.answer.trim());
  const uniqueStudentCount = useMemo(() => {
    const studentKeys = completedResults.map(result => (
      (result.candidateEmail || result.candidateName || result.id || "").trim().toLowerCase()
    )).filter(Boolean);

    return new Set(studentKeys).size;
  }, [completedResults]);
  const averageAccuracy = useMemo(() => {
    if (!completedResults.length) return 0;
    const totalAccuracy = completedResults.reduce((sum, result) => sum + (Number(result.accuracy) || 0), 0);
    return Math.round(totalAccuracy / completedResults.length);
  }, [completedResults]);
  const averageScore = useMemo(() => {
    if (!completedResults.length) return "0/0";
    const scored = completedResults.reduce((sum, result) => sum + (Number(result.score) || 0), 0);
    const total = completedResults.reduce((sum, result) => sum + (Number(result.total) || 0), 0);
    return `${scored}/${total}`;
  }, [completedResults]);
  const sidebarMetrics = useMemo(() => [
    {
      label: "Student results",
      value: uniqueStudentCount,
      detail: `${completedResults.length} total submissions`,
      accent: "blue",
      icon: Users
    },
    {
      label: "Total questions",
      value: questions.length,
      detail: "Available in question bank",
      accent: "emerald",
      icon: ClipboardList
    },
    ...subjectDifficultyMetrics.map(metric => ({
      label: metric.section,
      value: metric.count,
      detail: metric.detail,
      accent: metric.accent,
      icon: ClipboardList
    })),
    ...quizMetrics.map(metric => ({
      label: metric.quiz,
      value: metric.count,
      detail: metric.detail,
      accent: metric.accent,
      icon: Search
    }))
  ], [completedResults.length, questions.length, quizMetrics, subjectDifficultyMetrics, uniqueStudentCount]);

  useEffect(() => {
    localStorage.setItem(syllabusStorageKey, JSON.stringify(syllabus));
  }, [syllabus]);

  useEffect(() => {
    saveCustomQuestions(questions);
  }, [questions]);

  const refreshReports = () => {
    setCompletedResults(readCompletedResults());
  };

  const exportReportsCsv = () => {
    if (!completedResults.length) {
      alert("No submitted student results are available yet.");
      return;
    }

    downloadFile(
      `student-assessment-results-${new Date().toISOString().slice(0, 10)}.xls`,
      buildResultsWorkbook(completedResults),
      "application/vnd.ms-excel;charset=utf-8"
    );
  };

  const emailReportsToAuthority = () => {
    const recipient = authorityEmail.trim();

    if (!recipient) {
      alert("Enter the institute authority email.");
      return;
    }

    if (!completedResults.length) {
      alert("No submitted student results are available yet.");
      return;
    }

    const csv = buildResultsCsv(completedResults);
    const subject = `Student assessment results - ${new Date().toLocaleDateString()}`;
    const body = [
      "Dear Authority,",
      "",
      `Please find the assessment result data below for ${uniqueStudentCount} student(s) and ${completedResults.length} submitted test(s).`,
      "",
      "This CSV can be pasted into Google Sheets or saved as a .csv file for Excel.",
      "",
      csv
    ].join("\n");
    const composeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipient)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const composeWindow = window.open(composeUrl, "_blank");

    if (!composeWindow) {
      window.location.href = composeUrl;
    }
  };

  const setAiSection = section => {
    setAiDraft(current => {
      if (current.uploadType === "company-pyq") {
        const { pattern, sectionChoices } = getCompanyFormOptions(current);
        const sectionChoice = sectionChoices.find(choice => choice.section === section);
        const chapter = sectionChoice?.chapter || pattern.chapters[0] || "General";
        return { ...current, section, chapter, topic: chapter };
      }

      const chapter = topicsFor(section)[0] || "General";
      return { ...current, section, chapter, topic: chapter };
    });
  };

  const setCompanyFormUploadType = (setter, setPreview, uploadType) => {
    if (uploadType === "company-pyq") {
      const companyTest = getCompanyPyqTest(companyPyqTests[0]?.company);
      const partId = getDefaultCompanyPyqPartId(companyTest);
      const pattern = getCompanyPyqPattern(companyTest, partId);
      const sectionChoice = getBulkSectionChoices(companyTest, pattern, pattern.sections)[0];
      const chapter = sectionChoice?.chapter || pattern.chapters[0] || "General";

      setter(current => ({
        ...current,
        uploadType,
        company: companyTest.company,
        companyTestType: current.companyTestType || "PYQ",
        nqtPart: partId,
        section: sectionChoice?.section || pattern.sections[0] || "Quantitative",
        chapter,
        topic: current.topic === current.chapter ? chapter : current.topic,
        difficulty: getCompanyDifficultyLevels(pattern)[0] || "Moderate",
        sourceName: current.sourceName || `${companyTest.company} Mock 1`
      }));
      setPreview?.([]);
      return;
    }

    const chapter = topicsFor(defaultSections[0])[0] || "General";
    setter(current => ({
      ...current,
      uploadType,
      section: defaultSections[0],
      chapter,
      topic: current.topic === current.chapter ? chapter : current.topic,
      difficulty: difficultyOptions[0],
      nqtPart: "",
      sourceName: ""
    }));
    setPreview?.([]);
  };

  const setCompanyFormCompany = (setter, setPreview, company) => {
    const companyTest = getCompanyPyqTest(company);
    const partId = getDefaultCompanyPyqPartId(companyTest);
    const pattern = getCompanyPyqPattern(companyTest, partId);
    const sectionChoice = getBulkSectionChoices(companyTest, pattern, pattern.sections)[0];
    const chapter = sectionChoice?.chapter || pattern.chapters[0] || "General";

    setter(current => ({
      ...current,
      company: companyTest.company,
      nqtPart: partId,
      section: sectionChoice?.section || pattern.sections[0] || current.section,
      chapter,
      topic: current.topic === current.chapter ? chapter : current.topic,
      difficulty: getCompanyDifficultyLevels(pattern)[0] || current.difficulty,
      sourceName: current.sourceName || `${companyTest.company} Mock 1`
    }));
    setPreview?.([]);
  };

  const setCompanyFormPattern = (setter, setPreview, form, nqtPart) => {
    const companyTest = getCompanyPyqTest(form.company);
    const pattern = getCompanyPyqPattern(companyTest, nqtPart);
    const sectionChoice = getBulkSectionChoices(companyTest, pattern, pattern.sections)[0];
    const chapter = sectionChoice?.chapter || pattern.chapters[0] || "General";

    setter(current => ({
      ...current,
      nqtPart,
      section: sectionChoice?.section || pattern.sections[0] || current.section,
      chapter,
      topic: current.topic === current.chapter ? chapter : current.topic,
      difficulty: getCompanyDifficultyLevels(pattern)[0] || current.difficulty
    }));
    setPreview?.([]);
  };

  const setBulkUploadType = uploadType => {
    if (uploadType === "company-pyq") {
      const companyTest = getCompanyPyqTest(bulkDraft.company);
      const partId = getDefaultCompanyPyqPartId(companyTest);
      const companyPattern = getCompanyPyqPattern(companyTest, partId);
      const sectionChoice = getBulkSectionChoices(companyTest, companyPattern, companyPattern.sections)[0];

      setBulkDraft(current => ({
        ...current,
        uploadType,
        section: sectionChoice?.section || companyPattern.sections[0] || "Quantitative",
        chapter: sectionChoice?.chapter || companyPattern.chapters[0] || "General",
        difficulty: getCompanyDifficultyLevels(companyPattern)[0] || "Moderate",
        company: companyTest.company,
        nqtPart: partId,
        sourceName: current.sourceName || `${companyTest.company} Mock 1`
      }));
      setBulkPreview([]);
      return;
    }

    setBulkDraft(current => ({
      ...current,
      uploadType,
      section: defaultSections[0],
      chapter: topicsFor(defaultSections[0])[0] || "General",
      difficulty: difficultyOptions[0],
      nqtPart: "",
      sourceName: ""
    }));
    setBulkPreview([]);
  };

  const setBulkCompany = company => {
    const companyTest = getCompanyPyqTest(company);
    const partId = getDefaultCompanyPyqPartId(companyTest);
    const companyPattern = getCompanyPyqPattern(companyTest, partId);
    const sectionChoice = getBulkSectionChoices(companyTest, companyPattern, companyPattern.sections)[0];

    setBulkDraft(current => ({
      ...current,
      company: companyTest.company,
      section: sectionChoice?.section || companyPattern.sections[0] || current.section,
      chapter: sectionChoice?.chapter || companyPattern.chapters[0] || current.chapter,
      difficulty: getCompanyDifficultyLevels(companyPattern)[0] || current.difficulty,
      nqtPart: partId,
      sourceName: current.sourceName || `${companyTest.company} Mock 1`
    }));
    setBulkPreview([]);
  };

  const setBulkSection = section => {
    const sectionChoice = bulkSectionChoices.find(choice => choice.section === section);
    const chapter = bulkDraft.uploadType === "company-pyq"
      ? sectionChoice?.chapter || selectedBulkCompanyPattern.chapters[0] || "General"
      : topicsFor(section)[0] || "General";

    setBulkDraft(current => ({ ...current, section, chapter }));
    setBulkPreview([]);
  };

  const setDraftSection = section => {
    setDraft(current => {
      if (current.uploadType === "company-pyq") {
        const { pattern, sectionChoices } = getCompanyFormOptions(current);
        const sectionChoice = sectionChoices.find(choice => choice.section === section);
        return { ...current, section, chapter: sectionChoice?.chapter || pattern.chapters[0] || "General" };
      }

      return { ...current, section, chapter: topicsFor(section)[0] || "General" };
    });
  };

  const addQuestion = event => {
    event.preventDefault();
    if (!draft.question.trim() || !draft.answer.trim()) {
      alert("Add a question and answer.");
      return;
    }

    const companyDefaults = draft.uploadType === "company-pyq"
      ? {
          company: getCompanyPyqTest(draft.company).company,
          sourceType: draft.companyTestType === "Mock" ? "mock" : "real-pyq",
          sourceName: draft.sourceName || `${draft.company} ${draft.companyTestType}`,
          nqtPart: draft.nqtPart || "",
          isPyq: draft.companyTestType === "PYQ",
          difficultyVerified: draft.companyTestType === "PYQ"
        }
      : {};

    setQuestions(current => [
      {
        id: `custom-${Date.now()}`,
        section: draft.section,
        chapter: draft.chapter,
        difficulty: draft.difficulty,
        quiz: draft.quiz,
        ...companyDefaults,
        question: draft.question.trim(),
        options: [draft.answer.trim(), "Option B", "Option C", "Option D"],
        answer: draft.answer.trim()
      },
      ...current
    ]);
    setDraft(current => ({ ...current, question: "", answer: "" }));
  };

  const addSyllabusTopic = event => {
    event.preventDefault();
    const topic = syllabusDraft.topic.trim();

    if (!topic) {
      alert("Enter a syllabus topic.");
      return;
    }

    setSyllabus(current => ({
      ...current,
      [syllabusDraft.section]: [...new Set([...(current[syllabusDraft.section] || []), topic])]
    }));
    setSyllabusDraft(current => ({ ...current, topic: "" }));
  };

  const removeSyllabusTopic = (section, topic) => {
    const remainingTopic = topicsFor(section).find(item => item !== topic) || "General";

    setSyllabus(current => ({
      ...current,
      [section]: (current[section] || []).filter(item => item !== topic)
    }));
    setAiDraft(current => current.section === section && current.chapter === topic ? { ...current, chapter: remainingTopic, topic: remainingTopic } : current);
    setBulkDraft(current => current.section === section && current.chapter === topic ? { ...current, chapter: remainingTopic } : current);
    setDraft(current => current.section === section && current.chapter === topic ? { ...current, chapter: remainingTopic } : current);
  };

  const reorderSyllabusTopic = (section, targetTopic) => {
    if (!draggedTopic || draggedTopic.section !== section || draggedTopic.topic === targetTopic) {
      setDraggedTopic(null);
      return;
    }

    setSyllabus(current => {
      const topics = [...(current[section] || [])];
      const fromIndex = topics.indexOf(draggedTopic.topic);
      const toIndex = topics.indexOf(targetTopic);

      if (fromIndex < 0 || toIndex < 0) return current;

      const [movedTopic] = topics.splice(fromIndex, 1);
      topics.splice(toIndex, 0, movedTopic);

      return { ...current, [section]: topics };
    });
    setDraggedTopic(null);
  };

  const getBulkDefaults = () => {
    if (bulkDraft.uploadType !== "company-pyq") return bulkDraft;

    return {
      ...bulkDraft,
      company: selectedBulkCompanyTest.company,
      sourceType: bulkDraft.companyTestType === "Mock" ? "mock" : "real-pyq",
      sourceName: bulkDraft.sourceName || `${selectedBulkCompanyTest.company} ${bulkDraft.companyTestType}`,
      isPyq: bulkDraft.companyTestType === "PYQ",
      difficultyVerified: bulkDraft.companyTestType === "PYQ"
    };
  };

  const analyzeBulkQuestions = () => {
    const parsed = parseBulkQuestions(bulkDraft.content, getBulkDefaults());

    if (!parsed.length) {
      alert("Paste JSON or formatted questions with options and an Answer line.");
      return;
    }

    setBulkPreview(parsed);
  };

  const importBulkQuestions = () => {
    const questionsToImport = bulkPreview.length ? bulkPreview : parseBulkQuestions(bulkDraft.content, getBulkDefaults());

    if (!questionsToImport.length) {
      alert("Paste JSON or formatted questions with options and an Answer line.");
      return;
    }

    setQuestions(current => [...questionsToImport, ...current]);
    setBulkPreview([]);
    setBulkDraft(current => ({ ...current, content: "" }));
  };

  const importAiQuestions = () => {
    const companyDefaults = aiDraft.uploadType === "company-pyq"
      ? {
          company: getCompanyPyqTest(aiDraft.company).company,
          sourceType: aiDraft.companyTestType === "Mock" ? "mock" : "real-pyq",
          sourceName: aiDraft.sourceName || `${aiDraft.company} ${aiDraft.companyTestType}`,
          nqtPart: aiDraft.nqtPart || "",
          isPyq: aiDraft.companyTestType === "PYQ",
          difficultyVerified: aiDraft.companyTestType === "PYQ"
        }
      : {};
    const validQuestions = aiPreview
      .filter(question => question.question.trim() && question.answer.trim())
      .map(question => ({
        ...question,
        section: question.section || aiDraft.section,
        chapter: question.chapter || aiDraft.chapter,
        difficulty: question.difficulty || aiDraft.difficulty,
        quiz: question.quiz || aiDraft.quiz,
        ...companyDefaults,
        question: question.question.trim(),
        answer: question.answer.trim(),
        options: normalizeOptions(question.options, question.answer.trim())
      }));

    if (!validQuestions.length) {
      alert("Review questions first. Each imported question needs question text and a correct answer.");
      return;
    }

    setQuestions(current => [...validQuestions, ...current]);
    setAiPreview([]);
  };

  const uploadBulkFile = event => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setBulkDraft(current => ({ ...current, content: String(reader.result || "") }));
      setBulkPreview([]);
    };
    reader.readAsText(file);
    event.target.value = "";
  };

  const createAiQuestions = async () => {
    const count = Math.min(20, Math.max(1, Number(aiDraft.count) || 1));

    setAiLoading(true);
    setAiError("");

    try {
      const response = await fetch(`${apiBaseUrl}/generate-questions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          section: aiDraft.section,
          chapter: aiDraft.chapter,
        difficulty: aiDraft.difficulty,
        quiz: aiDraft.quiz,
        topic: aiDraft.topic,
          count
        })
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || "AI question generation failed.");
      }

      setAiPreview(data.questions || []);
    } catch (error) {
      const message = error instanceof TypeError
        ? `Cannot reach the AI server at ${apiBaseUrl || "the current host"}. Start the backend server and try again.`
        : error.message || "AI question generation failed.";

      setAiError(message);
      setAiPreview([]);
    } finally {
      setAiLoading(false);
    }
  };

  const updateAiPreviewQuestion = (id, field, value) => {
    setAiPreview(current => current.map(question => (
      question.id === id ? { ...question, [field]: value } : question
    )));
  };

  const updateAiPreviewOption = (id, optionIndex, value) => {
    setAiPreview(current => current.map(question => {
      if (question.id !== id) return question;

      const options = [...question.options];
      options[optionIndex] = value;
      return { ...question, options };
    }));
  };

  const addAiPreviewQuestion = () => {
    setAiPreview(current => [
      ...current,
      {
        id: `ai-review-${Date.now()}`,
        section: aiDraft.section,
        chapter: aiDraft.topic.trim() || aiDraft.chapter,
        difficulty: aiDraft.difficulty,
        quiz: aiDraft.quiz,
        ...(aiDraft.uploadType === "company-pyq" ? {
          company: getCompanyPyqTest(aiDraft.company).company,
          sourceType: aiDraft.companyTestType === "Mock" ? "mock" : "real-pyq",
          sourceName: aiDraft.sourceName || `${aiDraft.company} ${aiDraft.companyTestType}`,
          nqtPart: aiDraft.nqtPart || "",
          isPyq: aiDraft.companyTestType === "PYQ",
          difficultyVerified: aiDraft.companyTestType === "PYQ"
        } : {}),
        question: "",
        options: ["", "", "", ""],
        answer: ""
      }
    ]);
  };

  const deleteAiPreviewQuestion = id => {
    setAiPreview(current => current.filter(question => question.id !== id));
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.08),transparent_24rem),linear-gradient(180deg,#f8fafc_0%,#eef4fb_100%)] px-4 py-3 text-slate-950 dark:bg-slate-950 dark:text-white sm:px-5">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <SectionTag>Admin workspace</SectionTag>
            <h1 className="mt-1.5 text-lg font-black sm:text-xl">Assessment control center</h1>
          </div>
          <Button variant="secondary" size="sm" className="min-h-8 px-3" onClick={onBack}><ArrowLeft size={15} /> Back</Button>
        </div>

        <div className="mt-3 grid gap-4 lg:grid-cols-[17rem_minmax(0,1fr)] lg:items-start">
          <aside className="grid gap-2 lg:sticky lg:top-4">
            {sidebarMetrics.map(metric => (
              <MetricCard
                accent={metric.accent}
                icon={metric.icon}
                key={metric.label}
                label={metric.label}
                value={metric.value}
                detail={metric.detail}
              />
            ))}
          </aside>

          <section className="min-w-0">
            <div className="grid gap-1.5 rounded-xl border border-white/80 bg-white/80 p-1.5 shadow-soft backdrop-blur dark:border-slate-800 dark:bg-slate-900 sm:grid-cols-2 xl:grid-cols-6">
              {adminTools.map(({ id, label, icon: Icon }) => (
                <button
                  className={`inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg px-2.5 text-xs font-black transition ${activeTool === id ? "bg-slate-950 text-white shadow-soft dark:bg-white dark:text-slate-950" : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"}`}
                  key={id}
                  onClick={() => setActiveTool(id)}
                  type="button"
                >
                  <Icon size={15} /> {label}
                </button>
              ))}
            </div>

            <div className="mt-5">
          {activeTool === "add" ? (
            <Card className="mx-auto max-w-2xl p-5">
              <h2 className="text-xl font-black">Add question</h2>
              <form className="mt-5 grid gap-4" onSubmit={addQuestion}>
                <div className="inline-grid rounded-xl bg-slate-100 p-1 text-sm font-black dark:bg-slate-900 sm:grid-cols-2">
                  {[
                    { id: "chapterwise", label: "Chapterwise" },
                    { id: "company-pyq", label: "Company PYQ" }
                  ].map(option => (
                    <button
                      className={`rounded-lg px-4 py-2 transition ${draft.uploadType === option.id ? "bg-white text-slate-950 shadow-sm dark:bg-slate-950 dark:text-white" : "text-slate-500 hover:text-slate-900 dark:hover:text-white"}`}
                      key={option.id}
                      onClick={() => setCompanyFormUploadType(setDraft, null, option.id)}
                      type="button"
                    >
                      {option.label}
                    </button>
                  ))}
                </div>

                {draft.uploadType === "company-pyq" ? (
                  <div className="grid gap-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-500/20 dark:bg-emerald-500/10">
                    <div className="grid gap-3 md:grid-cols-3">
                      <label className="grid gap-2">
                        <span className="text-xs font-black uppercase tracking-wide text-slate-500">Company</span>
                        <select className="rounded-xl border border-emerald-200 bg-white px-3 py-2 text-sm font-bold outline-none focus:border-emerald-400 dark:border-emerald-500/30 dark:bg-slate-950" onChange={event => setCompanyFormCompany(setDraft, null, event.target.value)} value={draft.company}>
                          {companyPyqTests.map(companyTest => <option key={companyTest.company}>{companyTest.company}</option>)}
                        </select>
                      </label>
                      <label className="grid gap-2">
                        <span className="text-xs font-black uppercase tracking-wide text-slate-500">Test Type</span>
                        <select className="rounded-xl border border-emerald-200 bg-white px-3 py-2 text-sm font-bold outline-none focus:border-emerald-400 dark:border-emerald-500/30 dark:bg-slate-950" onChange={event => setDraft(current => ({ ...current, companyTestType: event.target.value, sourceName: current.sourceName || `${getCompanyPyqTest(current.company).company} ${event.target.value === "Mock" ? "Mock 1" : "PYQ"}` }))} value={draft.companyTestType}>
                          <option>PYQ</option>
                          <option>Mock</option>
                        </select>
                      </label>
                      <label className="grid gap-2">
                        <span className="text-xs font-black uppercase tracking-wide text-slate-500">Pattern Level</span>
                        <select className="rounded-xl border border-emerald-200 bg-white px-3 py-2 text-sm font-bold outline-none focus:border-emerald-400 dark:border-emerald-500/30 dark:bg-slate-950 disabled:opacity-70" disabled={!getCompanyFormOptions(draft).partOptions.length} onChange={event => setCompanyFormPattern(setDraft, null, draft, event.target.value)} value={draft.nqtPart}>
                          {getCompanyFormOptions(draft).partOptions.length ? getCompanyFormOptions(draft).partOptions.map(part => <option key={part.id} value={part.id}>{part.shortLabel || part.label}</option>) : <option>Default</option>}
                        </select>
                      </label>
                    </div>

                    <div className="grid gap-3 md:grid-cols-3">
                      <label className="grid gap-2">
                        <span className="text-xs font-black uppercase tracking-wide text-slate-500">Section</span>
                        <select className="rounded-xl border border-emerald-200 bg-white px-3 py-2 text-sm font-bold outline-none focus:border-emerald-400 dark:border-emerald-500/30 dark:bg-slate-950" onChange={event => setDraftSection(event.target.value)} value={draft.section}>
                          {getCompanyFormOptions(draft).sectionChoices.map(choice => <option key={`${choice.section}-${choice.chapter || choice.label}`} value={choice.section}>{choice.label}</option>)}
                        </select>
                      </label>
                      <label className="grid gap-2">
                        <span className="text-xs font-black uppercase tracking-wide text-slate-500">Test Name</span>
                        <input className="rounded-xl border border-emerald-200 bg-white px-3 py-2 text-sm font-bold outline-none focus:border-emerald-400 dark:border-emerald-500/30 dark:bg-slate-950" onChange={event => setDraft(current => ({ ...current, sourceName: event.target.value }))} placeholder={`${getCompanyPyqTest(draft.company).company} Mock 1`} value={draft.sourceName} />
                      </label>
                      <label className="grid gap-2">
                        <span className="text-xs font-black uppercase tracking-wide text-slate-500">Difficulty</span>
                        <select className="rounded-xl border border-emerald-200 bg-white px-3 py-2 text-sm font-bold outline-none focus:border-emerald-400 dark:border-emerald-500/30 dark:bg-slate-950" onChange={event => setDraft(current => ({ ...current, difficulty: event.target.value }))} value={draft.difficulty}>
                          {getCompanyFormOptions(draft).difficultyOptions.map(difficulty => <option key={difficulty}>{difficulty}</option>)}
                        </select>
                      </label>
                    </div>
                  </div>
                ) : (
                <>
                  <label className="grid gap-2">
                    <span className="text-sm font-bold text-slate-600 dark:text-slate-300">Section</span>
                    <select
                      className="rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-indigo-400 dark:border-slate-800 dark:bg-slate-950"
                      onChange={event => setDraftSection(event.target.value)}
                      value={draft.section}
                    >
                      {sections.map(section => <option key={section}>{section}</option>)}
                    </select>
                  </label>
                  <div className="grid gap-3 sm:grid-cols-3">
                  <label className="grid gap-2">
                    <span className="text-sm font-bold text-slate-600 dark:text-slate-300">Chapter</span>
                    <select
                      className="rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-indigo-400 dark:border-slate-800 dark:bg-slate-950"
                      onChange={event => setDraft(current => ({ ...current, chapter: event.target.value }))}
                      value={draft.chapter}
                    >
                      {topicsFor(draft.section).map(chapter => <option key={chapter}>{chapter}</option>)}
                    </select>
                  </label>
                  <label className="grid gap-2">
                    <span className="text-sm font-bold text-slate-600 dark:text-slate-300">Difficulty</span>
                    <select
                      className="rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-indigo-400 dark:border-slate-800 dark:bg-slate-950"
                      onChange={event => setDraft(current => ({ ...current, difficulty: event.target.value }))}
                      value={draft.difficulty}
                    >
                      {difficultyOptions.map(difficulty => <option key={difficulty}>{difficulty}</option>)}
                    </select>
                  </label>
                  <label className="grid gap-2">
                    <span className="text-sm font-bold text-slate-600 dark:text-slate-300">Quiz</span>
                    <select
                      className="rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-indigo-400 dark:border-slate-800 dark:bg-slate-950"
                      onChange={event => setDraft(current => ({ ...current, quiz: event.target.value }))}
                      value={draft.quiz}
                    >
                      {quizOptions.map(quiz => <option key={quiz}>{quiz}</option>)}
                    </select>
                  </label>
                </div>
                </>
                )}
                <label className="grid gap-2">
                  <span className="text-sm font-bold text-slate-600 dark:text-slate-300">Question</span>
                  <textarea
                    className="min-h-28 rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-indigo-400 dark:border-slate-800 dark:bg-slate-950"
                    onChange={event => setDraft(current => ({ ...current, question: event.target.value }))}
                    value={draft.question}
                  />
                </label>
                <label className="grid gap-2">
                  <span className="text-sm font-bold text-slate-600 dark:text-slate-300">Correct answer</span>
                  <input
                    className="rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-indigo-400 dark:border-slate-800 dark:bg-slate-950"
                    onChange={event => setDraft(current => ({ ...current, answer: event.target.value }))}
                    value={draft.answer}
                  />
                </label>
                <Button type="submit"><Plus size={17} /> Add Question</Button>
              </form>
            </Card>
          ) : null}

          {activeTool === "syllabus" ? (
            <Card className="p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-black">Syllabus topics</h2>
                  <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">Add, reorder, or remove topics used by AI and uploads.</p>
                </div>
                <form className="grid w-full gap-3 sm:grid-cols-[12rem_1fr_auto]" onSubmit={addSyllabusTopic}>
                  <select
                    className="rounded-xl border border-slate-200 bg-white px-4 py-3 font-bold outline-none focus:border-indigo-400 dark:border-slate-800 dark:bg-slate-950"
                    onChange={event => setSyllabusDraft(current => ({ ...current, section: event.target.value }))}
                    value={syllabusDraft.section}
                  >
                    {sections.map(section => <option key={section}>{section}</option>)}
                  </select>
                  <input
                    className="rounded-xl border border-slate-200 bg-white px-4 py-3 font-bold outline-none focus:border-indigo-400 dark:border-slate-800 dark:bg-slate-950"
                    onChange={event => setSyllabusDraft(current => ({ ...current, topic: event.target.value }))}
                    placeholder="e.g. LCM HCF"
                    value={syllabusDraft.topic}
                  />
                  <Button type="submit"><Plus size={17} /> Add</Button>
                </form>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {sections.map(section => (
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950" key={section}>
                    <p className="text-sm font-black">{section}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {topicsFor(section).map(topic => (
                        <span
                          className={`inline-flex cursor-grab items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 transition active:cursor-grabbing dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 ${draggedTopic?.section === section && draggedTopic.topic === topic ? "opacity-50 ring-2 ring-indigo-400" : "hover:border-indigo-200 hover:bg-indigo-50 dark:hover:bg-indigo-500/10"}`}
                          draggable
                          key={topic}
                          onDragEnd={() => setDraggedTopic(null)}
                          onDragOver={event => event.preventDefault()}
                          onDragStart={event => {
                            event.dataTransfer.effectAllowed = "move";
                            setDraggedTopic({ section, topic });
                          }}
                          onDrop={() => reorderSyllabusTopic(section, topic)}
                          title="Drag to reorder"
                        >
                          <GripVertical className="shrink-0 text-slate-400" size={13} />
                          {topic}
                          <button className="text-rose-500 transition hover:text-rose-700" draggable={false} onClick={() => removeSyllabusTopic(section, topic)} title="Remove topic" type="button">
                            <Trash2 size={13} />
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          ) : null}

          {activeTool === "ai" ? (
            <Card className="mx-auto max-w-2xl overflow-hidden p-0">
              <div className="border-b border-slate-200 bg-gradient-to-r from-white via-blue-50 to-emerald-50 p-4 dark:border-slate-800 dark:from-indigo-500/10 dark:to-blue-500/10">
                <div className="flex items-start gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-slate-950 text-white shadow-sm dark:bg-white dark:text-slate-950">
                    <Sparkles size={17} />
                  </span>
                  <div>
                    <h2 className="text-base font-black">Create questions with AI</h2>
                    <p className="mt-0.5 text-xs font-semibold leading-5 text-slate-500 dark:text-slate-400">Generate, review, edit, and import questions.</p>
                  </div>
                </div>
              </div>

              <div className="grid gap-3 p-4">
                <div className="inline-grid rounded-xl bg-slate-100 p-1 text-sm font-black dark:bg-slate-900 sm:grid-cols-2">
                  {[
                    { id: "chapterwise", label: "Chapterwise" },
                    { id: "company-pyq", label: "Company PYQ" }
                  ].map(option => (
                    <button
                      className={`rounded-lg px-4 py-2 transition ${aiDraft.uploadType === option.id ? "bg-white text-slate-950 shadow-sm dark:bg-slate-950 dark:text-white" : "text-slate-500 hover:text-slate-900 dark:hover:text-white"}`}
                      key={option.id}
                      onClick={() => setCompanyFormUploadType(setAiDraft, setAiPreview, option.id)}
                      type="button"
                    >
                      {option.label}
                    </button>
                  ))}
                </div>

                {aiDraft.uploadType === "company-pyq" ? (
                  <div className="grid gap-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-500/20 dark:bg-emerald-500/10">
                    <div className="grid gap-3 md:grid-cols-3">
                      <label className="grid gap-2">
                        <span className="text-xs font-black uppercase tracking-wide text-slate-500">Company</span>
                        <select className="rounded-xl border border-emerald-200 bg-white px-3 py-2 text-sm font-bold outline-none focus:border-emerald-400 dark:border-emerald-500/30 dark:bg-slate-950" onChange={event => setCompanyFormCompany(setAiDraft, setAiPreview, event.target.value)} value={aiDraft.company}>
                          {companyPyqTests.map(companyTest => <option key={companyTest.company}>{companyTest.company}</option>)}
                        </select>
                      </label>
                      <label className="grid gap-2">
                        <span className="text-xs font-black uppercase tracking-wide text-slate-500">Test Type</span>
                        <select className="rounded-xl border border-emerald-200 bg-white px-3 py-2 text-sm font-bold outline-none focus:border-emerald-400 dark:border-emerald-500/30 dark:bg-slate-950" onChange={event => {
                          setAiDraft(current => ({
                            ...current,
                            companyTestType: event.target.value,
                            sourceName: current.sourceName || `${getCompanyPyqTest(current.company).company} ${event.target.value === "Mock" ? "Mock 1" : "PYQ"}`
                          }));
                          setAiPreview([]);
                        }} value={aiDraft.companyTestType}>
                          <option>PYQ</option>
                          <option>Mock</option>
                        </select>
                      </label>
                      <label className="grid gap-2">
                        <span className="text-xs font-black uppercase tracking-wide text-slate-500">Pattern Level</span>
                        <select className="rounded-xl border border-emerald-200 bg-white px-3 py-2 text-sm font-bold outline-none focus:border-emerald-400 dark:border-emerald-500/30 dark:bg-slate-950 disabled:opacity-70" disabled={!getCompanyFormOptions(aiDraft).partOptions.length} onChange={event => setCompanyFormPattern(setAiDraft, setAiPreview, aiDraft, event.target.value)} value={aiDraft.nqtPart}>
                          {getCompanyFormOptions(aiDraft).partOptions.length ? getCompanyFormOptions(aiDraft).partOptions.map(part => <option key={part.id} value={part.id}>{part.shortLabel || part.label}</option>) : <option>Default</option>}
                        </select>
                      </label>
                    </div>

                    <div className="grid gap-3 md:grid-cols-3">
                      <label className="grid gap-2">
                        <span className="text-xs font-black uppercase tracking-wide text-slate-500">Section</span>
                        <select className="rounded-xl border border-emerald-200 bg-white px-3 py-2 text-sm font-bold outline-none focus:border-emerald-400 dark:border-emerald-500/30 dark:bg-slate-950" onChange={event => setAiSection(event.target.value)} value={aiDraft.section}>
                          {getCompanyFormOptions(aiDraft).sectionChoices.map(choice => <option key={`${choice.section}-${choice.chapter || choice.label}`} value={choice.section}>{choice.label}</option>)}
                        </select>
                      </label>
                      <label className="grid gap-2">
                        <span className="text-xs font-black uppercase tracking-wide text-slate-500">Test Name</span>
                        <input className="rounded-xl border border-emerald-200 bg-white px-3 py-2 text-sm font-bold outline-none focus:border-emerald-400 dark:border-emerald-500/30 dark:bg-slate-950" onChange={event => setAiDraft(current => ({ ...current, sourceName: event.target.value }))} placeholder={`${getCompanyPyqTest(aiDraft.company).company} Mock 1`} value={aiDraft.sourceName} />
                      </label>
                      <label className="grid gap-2">
                        <span className="text-xs font-black uppercase tracking-wide text-slate-500">Difficulty</span>
                        <select className="rounded-xl border border-emerald-200 bg-white px-3 py-2 text-sm font-bold outline-none focus:border-emerald-400 dark:border-emerald-500/30 dark:bg-slate-950" onChange={event => {
                          setAiDraft(current => ({ ...current, difficulty: event.target.value }));
                          setAiPreview([]);
                        }} value={aiDraft.difficulty}>
                          {getCompanyFormOptions(aiDraft).difficultyOptions.map(difficulty => <option key={difficulty}>{difficulty}</option>)}
                        </select>
                      </label>
                    </div>
                  </div>
                ) : (
                <div className="grid gap-3 md:grid-cols-4">
                  <label className="grid gap-2">
                    <span className="text-xs font-black uppercase tracking-wide text-slate-500">Section</span>
                    <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-bold outline-none focus:border-indigo-400 dark:border-slate-800 dark:bg-slate-950" onChange={event => setAiSection(event.target.value)} value={aiDraft.section}>
                      {sections.map(section => <option key={section}>{section}</option>)}
                    </select>
                  </label>
                  <label className="grid gap-2">
                    <span className="text-xs font-black uppercase tracking-wide text-slate-500">Chapter</span>
                    <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-bold outline-none focus:border-indigo-400 dark:border-slate-800 dark:bg-slate-950" onChange={event => setAiDraft(current => ({ ...current, chapter: event.target.value, topic: event.target.value }))} value={aiDraft.chapter}>
                      {topicsFor(aiDraft.section).map(chapter => <option key={chapter}>{chapter}</option>)}
                    </select>
                  </label>
                  <label className="grid gap-2">
                    <span className="text-xs font-black uppercase tracking-wide text-slate-500">Difficulty</span>
                    <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-bold outline-none focus:border-indigo-400 dark:border-slate-800 dark:bg-slate-950" onChange={event => setAiDraft(current => ({ ...current, difficulty: event.target.value }))} value={aiDraft.difficulty}>
                      {difficultyOptions.map(difficulty => <option key={difficulty}>{difficulty}</option>)}
                    </select>
                  </label>
                  <label className="grid gap-2">
                    <span className="text-xs font-black uppercase tracking-wide text-slate-500">Quiz</span>
                    <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-bold outline-none focus:border-indigo-400 dark:border-slate-800 dark:bg-slate-950" onChange={event => setAiDraft(current => ({ ...current, quiz: event.target.value }))} value={aiDraft.quiz}>
                      {quizOptions.map(quiz => <option key={quiz}>{quiz}</option>)}
                    </select>
                  </label>
                </div>
                )}

                <div className="grid gap-3 md:grid-cols-[1fr_9rem]">
                  <label className="grid gap-2">
                    <span className="text-xs font-black uppercase tracking-wide text-slate-500">Topic</span>
                    <input className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-bold outline-none focus:border-blue-400 dark:border-slate-800 dark:bg-slate-950" onChange={event => setAiDraft(current => ({ ...current, topic: event.target.value }))} placeholder="Topic, chapter, or skill" value={aiDraft.topic} />
                  </label>
                  <label className="grid gap-2">
                    <span className="text-xs font-black uppercase tracking-wide text-slate-500">Count</span>
                    <input className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-bold outline-none focus:border-blue-400 dark:border-slate-800 dark:bg-slate-950" max="20" min="1" onChange={event => setAiDraft(current => ({ ...current, count: event.target.value }))} type="number" value={aiDraft.count} />
                  </label>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Button className="flex-1 bg-gradient-to-r from-slate-950 to-blue-950" disabled={aiLoading} onClick={createAiQuestions} size="sm" type="button">
                    <Sparkles size={16} /> {aiLoading ? "Generating..." : "Generate"}
                  </Button>
                  <Button disabled={!aiPreview.length} onClick={importAiQuestions} size="sm" type="button">
                    <Plus size={16} /> Import {aiPreview.length || ""}
                  </Button>
                </div>

                {aiError ? <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm font-bold text-rose-700 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-100">{aiError}</div> : null}

                {aiPreview.length ? (
                  <div className="rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-950">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-black">Review before import</h3>
                        <p className="mt-0.5 text-xs font-semibold text-slate-500 dark:text-slate-400">Edit, add, or delete generated questions.</p>
                      </div>
                      <Button onClick={addAiPreviewQuestion} size="sm" type="button" variant="secondary"><Plus size={15} /> Add</Button>
                    </div>

                    <div className="mt-3 grid max-h-96 gap-3 overflow-y-auto pr-1">
                      {aiPreview.map((question, index) => (
                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900" key={question.id}>
                          <div className="mb-2 flex items-center justify-between gap-2">
                            <span className="text-xs font-black uppercase tracking-wide text-slate-500">Question {index + 1}</span>
                            <button className="grid h-8 w-8 place-items-center rounded-lg border border-rose-100 bg-white text-rose-600 transition hover:bg-rose-50 dark:border-rose-500/20 dark:bg-slate-950 dark:hover:bg-rose-500/10" onClick={() => deleteAiPreviewQuestion(question.id)} title="Delete question" type="button">
                              <Trash2 size={15} />
                            </button>
                          </div>
                          <textarea className="min-h-20 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold leading-6 outline-none focus:border-indigo-400 dark:border-slate-800 dark:bg-slate-950" onChange={event => updateAiPreviewQuestion(question.id, "question", event.target.value)} placeholder="Question" value={question.question} />
                          <div className="mt-2 grid gap-2 sm:grid-cols-2">
                            {question.options.map((option, optionIndex) => (
                              <input className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold outline-none focus:border-indigo-400 dark:border-slate-800 dark:bg-slate-950" key={`${question.id}-${optionIndex}`} onChange={event => updateAiPreviewOption(question.id, optionIndex, event.target.value)} placeholder={`Option ${String.fromCharCode(65 + optionIndex)}`} value={option} />
                            ))}
                          </div>
                          <input className="mt-2 w-full rounded-lg border border-emerald-200 bg-white px-3 py-2 text-xs font-bold outline-none focus:border-emerald-400 dark:border-emerald-500/30 dark:bg-slate-950" onChange={event => updateAiPreviewQuestion(question.id, "answer", event.target.value)} placeholder="Correct answer" value={question.answer} />
                        </div>
                      ))}
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-bold text-emerald-800 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-100">
                      <span>{reviewedAiQuestions.length} of {aiPreview.length} questions ready.</span>
                      <Button disabled={!reviewedAiQuestions.length} onClick={importAiQuestions} size="sm" type="button"><Plus size={15} /> Import Reviewed</Button>
                    </div>
                  </div>
                ) : null}
              </div>
            </Card>
          ) : null}

          {activeTool === "bulk" ? (
            <Card className="mx-auto max-w-3xl overflow-hidden p-0">
              <div className="border-b border-slate-200 bg-gradient-to-r from-blue-50 to-emerald-50 p-5 dark:border-slate-800 dark:from-blue-500/10 dark:to-emerald-500/10">
                <div className="flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-emerald-700 shadow-sm dark:bg-slate-950 dark:text-emerald-200"><UploadCloud size={19} /></span>
                  <div>
                    <h2 className="text-lg font-black">Bulk upload</h2>
                    <p className="mt-1 text-sm font-semibold leading-6 text-slate-500 dark:text-slate-400">Paste or upload existing questions and preview before import.</p>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 p-5">
                <div className="inline-grid rounded-xl bg-slate-100 p-1 text-sm font-black dark:bg-slate-900 sm:grid-cols-2">
                  {[
                    { id: "chapterwise", label: "Chapterwise" },
                    { id: "company-pyq", label: "Company PYQ" }
                  ].map(option => (
                    <button
                      className={`rounded-lg px-4 py-2 transition ${bulkDraft.uploadType === option.id ? "bg-white text-slate-950 shadow-sm dark:bg-slate-950 dark:text-white" : "text-slate-500 hover:text-slate-900 dark:hover:text-white"}`}
                      key={option.id}
                      onClick={() => setBulkUploadType(option.id)}
                      type="button"
                    >
                      {option.label}
                    </button>
                  ))}
                </div>

                {bulkDraft.uploadType === "company-pyq" ? (
                  <div className="grid gap-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-500/20 dark:bg-emerald-500/10">
                    <div className="grid gap-3 md:grid-cols-3">
                      <label className="grid gap-2">
                        <span className="text-xs font-black uppercase tracking-wide text-slate-500">Company</span>
                        <select className="rounded-xl border border-emerald-200 bg-white px-3 py-2 text-sm font-bold outline-none focus:border-emerald-400 dark:border-emerald-500/30 dark:bg-slate-950" onChange={event => setBulkCompany(event.target.value)} value={bulkDraft.company}>
                          {companyPyqTests.map(companyTest => <option key={companyTest.company}>{companyTest.company}</option>)}
                        </select>
                      </label>
                      <label className="grid gap-2">
                        <span className="text-xs font-black uppercase tracking-wide text-slate-500">Test Type</span>
                        <select className="rounded-xl border border-emerald-200 bg-white px-3 py-2 text-sm font-bold outline-none focus:border-emerald-400 dark:border-emerald-500/30 dark:bg-slate-950" onChange={event => {
                          setBulkDraft(current => ({
                            ...current,
                            companyTestType: event.target.value,
                            sourceName: current.sourceName || `${selectedBulkCompanyTest.company} ${event.target.value === "Mock" ? "Mock 1" : "PYQ"}`
                          }));
                          setBulkPreview([]);
                        }} value={bulkDraft.companyTestType}>
                          <option>PYQ</option>
                          <option>Mock</option>
                        </select>
                      </label>
                      <label className="grid gap-2">
                        <span className="text-xs font-black uppercase tracking-wide text-slate-500">Pattern Level</span>
                        <select className="rounded-xl border border-emerald-200 bg-white px-3 py-2 text-sm font-bold outline-none focus:border-emerald-400 dark:border-emerald-500/30 dark:bg-slate-950 disabled:opacity-70" disabled={!bulkCompanyPartOptions.length} onChange={event => {
                          const companyPattern = getCompanyPyqPattern(selectedBulkCompanyTest, event.target.value);
                          const sectionChoice = getBulkSectionChoices(selectedBulkCompanyTest, companyPattern, companyPattern.sections)[0];

                          setBulkDraft(current => ({
                            ...current,
                            nqtPart: event.target.value,
                            section: sectionChoice?.section || companyPattern.sections[0] || current.section,
                            chapter: sectionChoice?.chapter || companyPattern.chapters[0] || current.chapter,
                            difficulty: getCompanyDifficultyLevels(companyPattern)[0] || current.difficulty
                          }));
                          setBulkPreview([]);
                        }} value={bulkDraft.nqtPart}>
                          {bulkCompanyPartOptions.length ? bulkCompanyPartOptions.map(part => <option key={part.id} value={part.id}>{part.shortLabel || part.label}</option>) : <option>Default</option>}
                        </select>
                      </label>
                    </div>

                    <div className="grid gap-3 md:grid-cols-3">
                      <label className="grid gap-2">
                        <span className="text-xs font-black uppercase tracking-wide text-slate-500">Section</span>
                        <select className="rounded-xl border border-emerald-200 bg-white px-3 py-2 text-sm font-bold outline-none focus:border-emerald-400 dark:border-emerald-500/30 dark:bg-slate-950" onChange={event => setBulkSection(event.target.value)} value={bulkDraft.section}>
                          {bulkSectionChoices.map(choice => <option key={`${choice.section}-${choice.chapter || choice.label}`} value={choice.section}>{choice.label}</option>)}
                        </select>
                      </label>
                      <label className="grid gap-2">
                        <span className="text-xs font-black uppercase tracking-wide text-slate-500">Test Name</span>
                        <input className="rounded-xl border border-emerald-200 bg-white px-3 py-2 text-sm font-bold outline-none focus:border-emerald-400 dark:border-emerald-500/30 dark:bg-slate-950" onChange={event => setBulkDraft(current => ({ ...current, sourceName: event.target.value }))} placeholder={`${selectedBulkCompanyTest.company} Mock 1`} value={bulkDraft.sourceName} />
                      </label>
                      <label className="grid gap-2">
                        <span className="text-xs font-black uppercase tracking-wide text-slate-500">Difficulty</span>
                        <select className="rounded-xl border border-emerald-200 bg-white px-3 py-2 text-sm font-bold outline-none focus:border-emerald-400 dark:border-emerald-500/30 dark:bg-slate-950" onChange={event => {
                          setBulkDraft(current => ({ ...current, difficulty: event.target.value }));
                          setBulkPreview([]);
                        }} value={bulkDraft.difficulty}>
                          {bulkDifficultyOptions.map(difficulty => <option key={difficulty}>{difficulty}</option>)}
                        </select>
                      </label>
                    </div>
                  </div>
                ) : (
                <div className="grid gap-3 md:grid-cols-4">
                  <label className="grid gap-2">
                    <span className="text-xs font-black uppercase tracking-wide text-slate-500">Section</span>
                    <select className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-bold outline-none focus:border-indigo-400 dark:border-slate-800 dark:bg-slate-950" onChange={event => setBulkSection(event.target.value)} value={bulkDraft.section}>
                      {bulkSectionChoices.map(choice => <option key={choice.section} value={choice.section}>{choice.label}</option>)}
                    </select>
                  </label>
                  <label className="grid gap-2">
                    <span className="text-xs font-black uppercase tracking-wide text-slate-500">Chapter</span>
                    <select className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-bold outline-none focus:border-indigo-400 dark:border-slate-800 dark:bg-slate-950" onChange={event => {
                      setBulkDraft(current => ({ ...current, chapter: event.target.value }));
                      setBulkPreview([]);
                    }} value={bulkDraft.chapter}>
                      {bulkChapterOptions.map(chapter => <option key={chapter}>{chapter}</option>)}
                    </select>
                  </label>
                  <label className="grid gap-2">
                    <span className="text-xs font-black uppercase tracking-wide text-slate-500">Difficulty</span>
                    <select className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-bold outline-none focus:border-indigo-400 dark:border-slate-800 dark:bg-slate-950" onChange={event => {
                      setBulkDraft(current => ({ ...current, difficulty: event.target.value }));
                      setBulkPreview([]);
                    }} value={bulkDraft.difficulty}>
                      {bulkDifficultyOptions.map(difficulty => <option key={difficulty}>{difficulty}</option>)}
                    </select>
                  </label>
                  <label className="grid gap-2">
                    <span className="text-xs font-black uppercase tracking-wide text-slate-500">Quiz</span>
                    <select className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-bold outline-none focus:border-indigo-400 dark:border-slate-800 dark:bg-slate-950" onChange={event => setBulkDraft(current => ({ ...current, quiz: event.target.value }))} value={bulkDraft.quiz}>
                      {quizOptions.map(quiz => <option key={quiz}>{quiz}</option>)}
                    </select>
                  </label>
                </div>
                )}

                <label className="grid gap-2">
                  <span className="text-xs font-black uppercase tracking-wide text-slate-500">Question bank content</span>
                  <textarea className="min-h-56 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-6 outline-none transition focus:border-indigo-400 dark:border-slate-800 dark:bg-slate-950" onChange={event => {
                    setBulkDraft(current => ({ ...current, content: event.target.value }));
                    setBulkPreview([]);
                  }} placeholder={"Question 1: What is 15 + 28?\nA) 33\nB) 43\nC) 53\nD) 63\nAnswer: 43"} value={bulkDraft.content} />
                </label>

                <div className="flex flex-wrap gap-2">
                  <label className="inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:hover:bg-slate-900">
                    <UploadCloud size={16} /> Upload file
                    <input accept=".txt,.csv,.json" className="hidden" onChange={uploadBulkFile} type="file" />
                  </label>
                  <Button onClick={analyzeBulkQuestions} size="sm" type="button"><Sparkles size={16} /> Preview</Button>
                  <Button disabled={!bulkPreview.length} onClick={importBulkQuestions} size="sm" type="button"><Plus size={16} /> Import {bulkPreview.length || ""}</Button>
                </div>

                {bulkPreview.length ? <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-bold text-emerald-800 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-100">{bulkPreview.length} uploaded questions ready to import.</div> : null}
              </div>
            </Card>
          ) : null}

          {activeTool === "reports" ? (
            <Card className="p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-xl font-black">Student results</h2>
                  <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">Submitted test history saved on this browser.</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button onClick={refreshReports} size="sm" type="button" variant="secondary"><Users size={15} /> Refresh</Button>
                </div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <MetricCard accent="blue" icon={Users} label="Students attempted" value={uniqueStudentCount} detail={`${completedResults.length} total submissions`} />
                <MetricCard accent="emerald" icon={ClipboardList} label="Average score" value={averageScore} detail="Across all submitted tests" />
                <MetricCard accent="violet" icon={FileSpreadsheet} label="Average accuracy" value={`${averageAccuracy}%`} detail="Ready for Excel or Google Sheets" />
              </div>

              <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
                <div className="grid gap-3 lg:grid-cols-[1fr_auto_auto]">
                  <label className="grid gap-2">
                    <span className="text-xs font-black uppercase tracking-wide text-slate-500">Institute authority email</span>
                    <input
                      className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-bold outline-none focus:border-blue-400 dark:border-slate-800 dark:bg-slate-900"
                      onChange={event => setAuthorityEmail(event.target.value)}
                      placeholder="authority@institute.edu"
                      type="email"
                      value={authorityEmail}
                    />
                  </label>
                  <Button className="self-end" disabled={!completedResults.length} onClick={emailReportsToAuthority} size="sm" type="button"><Send size={15} /> Email Result</Button>
                  <Button className="self-end" disabled={!completedResults.length} onClick={exportReportsCsv} size="sm" type="button" variant="secondary"><FileSpreadsheet size={15} /> Download Excel</Button>
                </div>
                <p className="mt-2 text-xs font-semibold leading-5 text-slate-500 dark:text-slate-400">Excel files open directly and can be imported into Google Sheets.</p>
              </div>

              <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                <table className="min-w-[58rem] w-full border-collapse bg-white text-left text-sm dark:bg-slate-950">
                  <thead className="bg-slate-100 text-xs font-black uppercase tracking-wide text-slate-500 dark:bg-slate-900">
                    <tr>
                      <th className="px-3 py-2">Student</th>
                      <th className="px-3 py-2">Assessment</th>
                      <th className="px-3 py-2">Score</th>
                      <th className="px-3 py-2">Accuracy</th>
                      <th className="px-3 py-2">Time</th>
                      <th className="px-3 py-2">Warnings</th>
                      <th className="px-3 py-2">Submitted</th>
                    </tr>
                  </thead>
                  <tbody>
                    {completedResults.length ? completedResults.map(result => (
                      <tr className="border-t border-slate-200 dark:border-slate-800" key={result.id}>
                        <td className="px-3 py-3">
                          <p className="font-black text-slate-900 dark:text-white">{result.candidateName}</p>
                          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{result.candidateEmail || "No email"}</p>
                        </td>
                        <td className="px-3 py-3">
                          <p className="font-bold">{result.assessmentSection}</p>
                          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{result.difficulty} - {result.quiz} - {result.testType}</p>
                        </td>
                        <td className="px-3 py-3 font-black">{result.score}/{result.total}</td>
                        <td className="px-3 py-3 font-bold">{result.accuracy}%</td>
                        <td className="px-3 py-3 font-bold">{formatDuration(result.timeTaken)}</td>
                        <td className="px-3 py-3 font-bold">{result.tabWarnings}</td>
                        <td className="px-3 py-3 text-xs font-semibold text-slate-500">{result.submittedAt ? new Date(result.submittedAt).toLocaleString() : "-"}</td>
                      </tr>
                    )) : (
                      <tr>
                        <td className="px-3 py-8 text-center text-sm font-bold text-slate-500" colSpan="7">No student has submitted a test on this browser yet.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </Card>
          ) : null}

          {activeTool === "bank" ? (
            <Card className="p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-black">Question bank</h2>
                <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-950">
                  <Search size={16} /> {questions.length} questions
                </div>
              </div>
              <div className="mt-5 grid gap-5">
                {Object.entries(groupedQuestionBank).map(([section, difficulties]) => {
                  const sectionCount = Object.values(difficulties).flatMap(quizzes => Object.values(quizzes).flatMap(chapters => Object.values(chapters).flat())).length;

                  return (
                    <details className="group rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950" key={section}>
                      <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-black text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-200">+ {section}</span>
                        <span className="text-xs font-bold text-slate-400">{sectionCount} questions</span>
                      </summary>

                      <div className="mt-4 grid gap-4">
                        {Object.entries(difficulties).map(([difficulty, quizzes]) => {
                          const difficultyCount = Object.values(quizzes).flatMap(chapters => Object.values(chapters).flat()).length;

                          return (
                            <details className="rounded-xl border border-slate-100 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900/50" key={difficulty}>
                              <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-2">
                                <h3 className="text-sm font-black uppercase tracking-wide text-slate-900 dark:text-white">+ {difficulty}</h3>
                                <span className="text-xs font-bold text-slate-400">{difficultyCount} questions</span>
                              </summary>

                              <div className="mt-3 grid gap-3">
                                {Object.entries(quizzes).map(([quiz, chapters]) => {
                                  const quizCount = Object.values(chapters).flat().length;

                                  return (
                                    <details className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-950" key={quiz}>
                                      <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-2">
                                        <span className="text-xs font-black text-blue-700 dark:text-blue-200">+ {quiz}</span>
                                        <span className="text-xs font-bold text-slate-400">{quizCount} questions</span>
                                      </summary>
                                      <div className="mt-3 grid gap-3">
                                        {Object.entries(chapters).map(([chapter, chapterQuestions]) => (
                                          <details className="rounded-lg bg-slate-50 px-3 py-2 dark:bg-slate-900" key={chapter}>
                                            <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-2">
                                              <h4 className="text-sm font-black text-slate-900 dark:text-white">+ {chapter}</h4>
                                              <span className="text-xs font-bold text-slate-400">{chapterQuestions.length} questions</span>
                                            </summary>
                                            <div className="mt-2 grid gap-2">
                                              {chapterQuestions.map((question, index) => (
                                                <div className="rounded-lg bg-white px-3 py-2 dark:bg-slate-950" key={question.id}>
                                                  <p className="text-sm font-semibold leading-6">
                                                    <span className="font-black text-slate-400">Q{index + 1}. </span>
                                                    {question.question}
                                                  </p>
                                                  <div className="mt-2 grid gap-1.5">
                                                    {(question.options || []).map((option, optionIndex) => {
                                                      const isCorrect = option === question.answer;

                                                      return (
                                                        <div className={`rounded-md px-2 py-1 text-xs font-bold ${isCorrect ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-200" : "bg-slate-50 text-slate-500 dark:bg-slate-900 dark:text-slate-300"}`} key={`${question.id}-option-${optionIndex}`}>
                                                          {String.fromCharCode(65 + optionIndex)}. {option}
                                                          {isCorrect ? " - Correct" : ""}
                                                        </div>
                                                      );
                                                    })}
                                                  </div>
                                                  <p className="mt-2 text-xs font-black text-emerald-700 dark:text-emerald-200">Correct answer: {question.answer}</p>
                                                </div>
                                              ))}
                                            </div>
                                          </details>
                                        ))}
                                      </div>
                                    </details>
                                  );
                                })}
                              </div>
                            </details>
                          );
                        })}
                      </div>
                    </details>
                  );
                })}
              </div>
              <div className="hidden">
                {questions.slice(0, 12).map(question => (
                  <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950" key={question.id}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-200">{question.section}</span>
                      <span className="text-xs font-bold text-slate-400">{question.difficulty} · {question.quiz || "Quiz1"} · {question.options.length} options</span>
                    </div>
                    <p className="mt-3 text-sm font-semibold leading-6">{question.question}</p>
                  </div>
                ))}
              </div>
            </Card>
          ) : null}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
