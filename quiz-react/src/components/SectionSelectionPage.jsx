import { ArrowLeft, ArrowRight, BookOpenText, BrainCircuit, BriefcaseBusiness, Calculator, CheckCircle2, Clock3 } from "lucide-react";
import React, { useState } from "react";
import { companyPyqTests, getCompanyDifficultyLevels, getCompanyQuestionSet, getSectionLabel } from "../data/companyPyqs.js";
import { accuracyGoals, aptitudeRoadmap, reasoningRoadmap, verbalRoadmap } from "../data/prepContent.js";
import { getQuestionBank } from "../data/questionStore";
import { Button, Card, SectionTag } from "./ui.jsx";

const difficultyLabels = ["Easy", "Moderate", "Difficult"];
const quizLabels = ["Quiz1", "Quiz2", "Quiz3"];
const testTypeLabels = ["Chapterwise", "Module Test", "Full Mock Test"];
const moduleTests = aptitudeRoadmap;
const moduleRoadmapsBySection = {
  Quantitative: moduleTests,
  "Logical Reasoning": reasoningRoadmap,
  Verbal: verbalRoadmap
};

function getModuleOptions(sectionName) {
  const roadmap = moduleRoadmapsBySection[sectionName] || moduleTests;

  return roadmap.map(module => ({
    label: module.module.replace("Module ", "Module"),
    value: module.title,
    title: module.title
  }));
}

const syllabusStorageKey = "quiz-admin-syllabus";

export const assessmentSections = [
  {
    label: "Quantitative Aptitude",
    section: "Quantitative",
    icon: Calculator,
    accent: "from-sky-500 to-blue-600",
    selected: "border-blue-600 bg-blue-600 text-white",
    muted: "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-200",
    panel: "border-blue-100/90 bg-gradient-to-br from-blue-50/92 via-white/92 to-sky-50/88 shadow-blue-200/24",
    soft: "bg-blue-50/72"
  },
  {
    label: "Reasoning Ability",
    section: "Logical Reasoning",
    icon: BrainCircuit,
    accent: "from-emerald-500 to-teal-600",
    selected: "border-emerald-600 bg-emerald-600 text-white",
    muted: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-200",
    panel: "border-emerald-100/90 bg-gradient-to-br from-emerald-50/92 via-white/92 to-teal-50/88 shadow-emerald-200/24",
    soft: "bg-emerald-50/72"
  },
  {
    label: "Verbal Ability",
    section: "Verbal",
    icon: BookOpenText,
    accent: "from-amber-400 to-orange-600",
    selected: "border-orange-600 bg-orange-600 text-white",
    muted: "bg-orange-50 text-orange-700 dark:bg-orange-500/15 dark:text-orange-200",
    panel: "border-orange-100/90 bg-gradient-to-br from-orange-50/92 via-white/92 to-amber-50/88 shadow-orange-200/24",
    soft: "bg-orange-50/72"
  }
];

function countQuestions(questions, sectionName) {
  return questions.filter(question => question.section === sectionName).length;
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

function countSelectedQuestions(questions, sectionName, difficulty, quiz, testType, chapter) {
  return questions.filter(question => {
    if (question.section !== sectionName) return false;
    if (question.difficulty !== difficulty) return false;
    if ((question.quiz || "Quiz1") !== quiz) return false;
    if (testType === "Chapterwise" && question.chapter !== chapter) return false;
    return true;
  }).length;
}

function buildInitialChoices(questions, defaultTestType = "Chapterwise") {
  return assessmentSections.reduce((choices, section) => {
    const chapters = getChapters(questions, section.section);
    const moduleOptions = getModuleOptions(section.section);

    return {
      ...choices,
      [section.section]: {
        difficulty: "Easy",
        quiz: "Quiz1",
        testType: defaultTestType,
        chapter: chapters[0] || "General",
        module: moduleOptions[0]?.value || "Module 1"
      }
    };
  }, {});
}

function buildCompanySelection(company, questionCount, part = null, sectionPart = null) {
  const effectivePattern = part
    ? {
        ...company,
        ...part,
        ...(sectionPart || {}),
        company: company.company,
        accent: company.accent,
        partId: part.id,
        sectionPartId: sectionPart?.id || "",
        nextSectionId: sectionPart?.nextSectionId || ""
      }
    : company;

  return {
    label: sectionPart?.label || part?.label || `${company.company} PYQ Test`,
    section: "Company PYQ",
    company: company.company,
    nqtPart: part?.id || "",
    advancedSectionId: sectionPart?.advancedSectionId || "",
    sectionPartId: sectionPart?.id || "",
    nextSectionId: sectionPart?.nextSectionId || "",
    companyPattern: effectivePattern,
    sections: effectivePattern.sections,
    difficulty: effectivePattern.difficulty,
    quiz: "PYQ",
    testType: "Company PYQ",
    chapter: sectionPart?.shortLabel || part?.shortLabel || "Quant, Reasoning, Verbal",
    activeQuestions: questionCount,
    durationMinutes: effectivePattern.durationMinutes
  };
}

export default function SectionSelectionPage({ candidate, defaultCompany = "", defaultTestType = "Chapterwise", onBack, onSelect }) {
  const [availableQuestions] = useState(getQuestionBank);
  const [choices, setChoices] = useState(() => buildInitialChoices(availableQuestions, defaultTestType));
  const isCompanyLaunch = defaultTestType === "Company PYQ" && Boolean(defaultCompany);

  const updateChoice = (sectionName, values) => {
    setChoices(current => ({
      ...current,
      [sectionName]: {
        ...current[sectionName],
        ...values
      }
    }));
  };
  const companyCards = companyPyqTests
    .map(company => ({
      ...company,
      questions: getCompanyQuestionSet(availableQuestions, company),
      partCards: company.parts?.map(part => {
        const effectivePattern = {
          ...company,
          ...part,
          company: company.company,
          accent: company.accent,
          partId: part.id
        };

        return {
          ...part,
          questions: getCompanyQuestionSet(availableQuestions, effectivePattern),
          sectionCards: part.sectionParts?.map(sectionPart => ({
            ...sectionPart,
            questions: getCompanyQuestionSet(availableQuestions, {
              ...effectivePattern,
              ...sectionPart,
              company: company.company,
              accent: company.accent,
              partId: part.id,
              sectionPartId: sectionPart.id
            })
          })) || []
        };
      }) || []
    }))
    .sort((first, second) => Number(second.company === defaultCompany) - Number(first.company === defaultCompany));
  const visibleCompanyCards = isCompanyLaunch
    ? companyCards.filter(company => company.company === defaultCompany)
    : companyCards;

  return (
    <main className="login-shell min-h-screen overflow-x-hidden px-4 py-5 text-slate-950 dark:text-white sm:px-8 lg:px-12">
      <div className="login-ambient" aria-hidden="true">
        <span className="login-ambient__grid" />
        <span className="login-ambient__arc login-ambient__arc--one" />
        <span className="login-ambient__arc login-ambient__arc--two" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-2.5rem)] max-w-5xl flex-col justify-start py-3">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <SectionTag>Choose your test</SectionTag>
          </div>
          <Button className="w-fit rounded-full px-2.5" size="sm" variant="ghost" onClick={onBack}><ArrowLeft size={16} /> Back</Button>
        </div>

        {!isCompanyLaunch ? (
        <div className="mt-5 grid gap-4 lg:grid-cols-3">
          {assessmentSections.map(item => {
            const Icon = item.icon;
            const chapters = getChapters(availableQuestions, item.section);
            const moduleOptions = getModuleOptions(item.section);
            const choice = choices[item.section];
            const totalQuestions = countQuestions(availableQuestions, item.section);
            const selectedQuestions = countSelectedQuestions(availableQuestions, item.section, choice.difficulty, choice.quiz, choice.testType, choice.chapter);
            const goal = accuracyGoals[choice.difficulty] || accuracyGoals.Easy;

            return (
              <Card className={`group overflow-hidden p-0 shadow-2xl backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-2xl dark:border-white/10 dark:bg-slate-900/80 ${item.panel}`} key={item.label}>
                <div className={`h-0.5 bg-gradient-to-r ${item.accent}`} />
                <div className="p-3">
                  <div className="flex items-start justify-between gap-3">
                    <span className={`grid h-8 w-8 place-items-center rounded-xl ${item.muted}`}>
                      <Icon size={16} />
                    </span>
                    <span className={`rounded-full px-2.5 py-1 text-[11px] font-black text-slate-600 ring-1 ring-slate-200/70 dark:bg-slate-800 dark:text-slate-300 dark:ring-white/10 ${item.soft}`}>
                      {totalQuestions} questions
                    </span>
                  </div>

                  <h2 className="mt-3 text-lg font-black tracking-normal">{item.label}</h2>

                  <div className="mt-3">
                    <p className="text-[11px] font-black uppercase tracking-wide text-slate-500 dark:text-slate-300">Difficulty levels</p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {difficultyLabels.map(label => (
                        <button
                          className={`min-h-7 rounded-full border px-2.5 text-[11px] font-black transition ${choice.difficulty === label ? item.selected : "border-slate-200 bg-white/82 text-slate-700 hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"}`}
                          key={label}
                          onClick={() => updateChoice(item.section, { difficulty: label })}
                          type="button"
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-2.5">
                    <p className="text-[11px] font-black uppercase tracking-wide text-slate-500 dark:text-slate-300">Quiz</p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {quizLabels.map(label => (
                        <button
                          className={`min-h-7 rounded-full border px-2.5 text-[11px] font-black transition ${choice.quiz === label ? item.selected : "border-slate-200 bg-white/82 text-slate-700 hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"}`}
                          key={label}
                          onClick={() => updateChoice(item.section, { quiz: label })}
                          type="button"
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-2.5">
                    <p className="text-[11px] font-black uppercase tracking-wide text-slate-500 dark:text-slate-300">Test format</p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {testTypeLabels.map(label => (
                        <button
                          className={`min-h-7 rounded-full border px-2.5 text-[11px] font-black transition ${choice.testType === label ? item.selected : "border-transparent bg-white/70 text-slate-700 hover:bg-white dark:bg-slate-800 dark:text-slate-200"}`}
                          key={label}
                          onClick={() => updateChoice(item.section, { testType: label })}
                          type="button"
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {choice.testType === "Chapterwise" ? (
                    <label className="mt-2.5 block">
                      <span className="text-[11px] font-black uppercase tracking-wide text-slate-500 dark:text-slate-300">Chapter</span>
                      <select
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white/86 px-3 py-2 text-sm font-bold outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-800 dark:bg-slate-950"
                        onChange={event => updateChoice(item.section, { chapter: event.target.value })}
                        value={choice.chapter}
                      >
                        {chapters.map(chapter => (
                          <option key={chapter}>{chapter}</option>
                        ))}
                      </select>
                    </label>
                  ) : null}

                  {choice.testType === "Module Test" ? (
                    <label className="mt-2.5 block">
                      <span className="text-[11px] font-black uppercase tracking-wide text-slate-500 dark:text-slate-300">Module</span>
                      <select
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white/86 px-3 py-2 text-sm font-bold outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-800 dark:bg-slate-950"
                        onChange={event => updateChoice(item.section, { module: event.target.value, chapter: event.target.value })}
                        value={choice.module || moduleOptions[0]?.value}
                      >
                        {moduleOptions.map(module => (
                          <option key={module.value} value={module.value}>{module.label} - {module.title}</option>
                        ))}
                      </select>
                    </label>
                  ) : null}

                  <div className="mt-2.5 flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400">
                    <CheckCircle2 className="text-emerald-500" size={16} />
                    {selectedQuestions} active questions
                  </div>

                  <div className="mt-2.5 rounded-xl border border-white/80 bg-white/72 px-3 py-2 text-xs font-black text-slate-600 shadow-[0_12px_30px_-28px_rgba(15,23,42,0.65)] dark:border-white/10 dark:bg-white/[0.055] dark:text-slate-300">
                    Target Accuracy: {goal.target} <span className="text-slate-300">|</span> Recommended Time: {goal.recommendedTime}
                  </div>

                  <Button
                    className="mt-3 w-full rounded-xl text-sm"
                    size="sm"
                    onClick={() => onSelect({
                      ...item,
                      ...choice,
                      chapter: choice.testType === "Module Test" ? choice.module : choice.chapter,
                      activeQuestions: selectedQuestions
                    })}
                  >
                    Start {item.label} <ArrowRight size={16} />
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
        ) : null}

        <div className={isCompanyLaunch ? "mt-5" : "mt-6"}>
          {!isCompanyLaunch ? (
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.16em] text-orange-600 dark:text-orange-300">Company PYQ/Mock</p>
              <h2 className="mt-1 text-xl font-black tracking-normal text-slate-950 dark:text-white">Start a company-wise previous-year style test</h2>
            </div>
            <p className="max-w-xl text-sm font-semibold leading-6 text-slate-500 dark:text-slate-400">
              Mixed Quant, Reasoning, and Verbal tests use only verified real PYQs tagged for the company and matching difficulty.
            </p>
          </div>
          ) : null}

          <div className={`${isCompanyLaunch ? "mx-auto max-w-xl" : "mt-4 md:grid-cols-2 xl:grid-cols-3"} grid gap-4`}>
            {visibleCompanyCards.map(company => {
              const isDefaultCompany = company.company === defaultCompany;
              const questionCount = company.questions.length;
              const countLabel = company.countLabel || "Total Questions";
              const durationLabel = company.durationLabel || `${company.durationMinutes}m`;
              const requiredDifficulties = company.parts
                ? [...new Set(company.parts.flatMap(part => getCompanyDifficultyLevels(part)))].join(", ")
                : getCompanyDifficultyLevels(company).join(", ");
              const sectionCounts = company.sections.map(section => ({
                label: getSectionLabel(section),
                count: company.questions.filter(question => question.section === section).length
              }));

              return (
                <Card className={`group flex h-full flex-col overflow-hidden p-0 shadow-xl transition hover:-translate-y-1 hover:shadow-2xl dark:bg-slate-900/80 ${
                  isDefaultCompany
                    ? "border-blue-300 bg-blue-50/95 ring-4 ring-blue-500/10 dark:border-blue-400/30"
                    : "border-slate-200/80 bg-white/90 dark:border-white/10"
                }`} key={company.company}>
                  <div className={`h-1 bg-gradient-to-r ${company.accent}`} />
                  <div className="flex h-full flex-col p-4">
                    <div className="flex items-start justify-between gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-orange-50 text-orange-700 dark:bg-orange-500/15 dark:text-orange-200">
                        <BriefcaseBusiness size={19} />
                      </span>
                      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-black text-slate-600 dark:bg-white/10 dark:text-slate-300">
                        {company.difficulty}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-black text-slate-950 dark:text-white">
                      {company.company}{company.parts ? " NQT" : ""}
                    </h3>
                    <p className="mt-2 text-sm font-semibold leading-6 text-slate-500 dark:text-slate-400">{company.overview}</p>

                    <div className="mt-4 grid grid-cols-2 gap-2">
                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-white/10 dark:bg-white/[0.055]">
                        <p className="text-[10px] font-black uppercase tracking-wide text-slate-400">{countLabel}</p>
                        <p className="mt-1 text-lg font-black text-slate-950 dark:text-white">{questionCount}</p>
                      </div>
                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-white/10 dark:bg-white/[0.055]">
                        <p className="text-[10px] font-black uppercase tracking-wide text-slate-400">Duration</p>
                        <p className="mt-1 flex items-center gap-1.5 text-lg font-black text-slate-950 dark:text-white"><Clock3 size={15} /> {durationLabel}</p>
                      </div>
                    </div>

                    {!company.parts ? (
                      <div className="mt-3">
                        <p className="text-[10px] font-black uppercase tracking-wide text-slate-400">Sections</p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {sectionCounts.map(section => (
                            <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-black text-blue-700 dark:bg-blue-500/15 dark:text-blue-200" key={section.label}>
                              {section.label} | {section.count}
                            </span>
                          ))}
                        </div>
                      </div>
                    ) : null}

                    <div className={`mt-3 rounded-xl border px-3 py-2 text-xs font-black ${
                      questionCount
                        ? "border-emerald-100 bg-emerald-50 text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/15 dark:text-emerald-200"
                        : "border-amber-100 bg-amber-50 text-amber-700 dark:border-amber-500/20 dark:bg-amber-500/15 dark:text-amber-200"
                    }`}>
                      {questionCount
                        ? `Verified real PYQs only | Difficulty: ${requiredDifficulties}`
                        : `Import verified ${company.company} PYQs first | Difficulty: ${requiredDifficulties}`}
                    </div>

                    {company.partCards.length ? (
                      <div className="mt-auto grid gap-2 pt-3">
                        {company.partCards.map(part => {
                          const partQuestionCount = part.questions.length;

                          return part.sectionCards.length ? (
                            <div className="grid gap-2" key={part.id}>
                              <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-black text-slate-600 dark:border-white/10 dark:bg-white/[0.055] dark:text-slate-300">
                                {part.shortLabel} Part | {part.durationMinutes}m total
                              </div>
                              {part.sectionCards.map(sectionPart => {
                                const sectionQuestionCount = sectionPart.questions.length;

                                return (
                                  <Button
                                    className="w-full justify-between rounded-xl"
                                    disabled={!sectionQuestionCount}
                                    key={sectionPart.id}
                                    onClick={() => onSelect(buildCompanySelection(company, sectionQuestionCount, part, sectionPart))}
                                    style={{ background: "linear-gradient(135deg, #dbeafe 0%, #ccfbf1 100%)", borderColor: "#93c5fd", color: "#0f172a" }}
                                    variant="secondary"
                                  >
                                    <span>{sectionPart.shortLabel}</span>
                                    <span className="flex items-center gap-2 text-xs">
                                      {sectionQuestionCount} Q | {sectionPart.durationMinutes}m <ArrowRight size={16} />
                                    </span>
                                  </Button>
                                );
                              })}
                            </div>
                          ) : (
                            <Button
                              className="w-full justify-between rounded-xl"
                              disabled={!partQuestionCount}
                              key={part.id}
                              onClick={() => onSelect(buildCompanySelection(company, partQuestionCount, part))}
                              style={part.id === "advanced"
                                ? { backgroundColor: "#ffffff", borderColor: "#bfdbfe", color: "#1d4ed8" }
                                : { background: "linear-gradient(135deg, #dbeafe 0%, #ccfbf1 100%)", borderColor: "#93c5fd", color: "#0f172a" }}
                              variant="secondary"
                            >
                              <span>{part.shortLabel} Part</span>
                              <span className="flex items-center gap-2 text-xs">
                                {partQuestionCount} Q | {part.durationMinutes}m <ArrowRight size={16} />
                              </span>
                            </Button>
                          );
                        })}
                      </div>
                    ) : (
                      <Button
                        className="mt-auto w-full rounded-xl"
                        disabled={!questionCount}
                        onClick={() => onSelect(buildCompanySelection(company, questionCount))}
                      >
                        {questionCount ? "Start Test" : "No verified PYQs"} <ArrowRight size={16} />
                      </Button>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

      </div>
    </main>
  );
}
