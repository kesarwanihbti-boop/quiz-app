import { ArrowRight, BarChart3, Clock3, Download, Mail, RotateCcw, Target, Trophy } from "lucide-react";
import { motion, useSpring, useTransform } from "framer-motion";
import React, { useMemo } from "react";
import { Button, Card } from "./ui.jsx";
import { getAccuracyStatus } from "../data/prepContent.js";

const completedResultsStorageKey = "quiz-completed-results";

function formatDuration(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remaining = seconds % 60;
  return `${minutes}m ${remaining}s`;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function getCandidateKey(result) {
  const email = String(result.candidateEmail || result.email || "").trim().toLowerCase();
  const name = String(result.candidateName || result.name || "").trim().toLowerCase();

  if (email && email !== "candidate@example.com") return email;
  return name || email;
}

function getPercentile(result) {
  if (Number.isFinite(Number(result.percentile))) return Number(result.percentile);
  const score = Number(result.score) || 0;
  const total = Number(result.total) || 0;

  return total ? Math.round((score / total) * 100) : 0;
}

function getRankTime(result) {
  const timeTaken = Number(result.timeTaken);
  return Number.isFinite(timeTaken) && timeTaken >= 0 ? timeTaken : Number.MAX_SAFE_INTEGER;
}

function compareLeaderboard(first, second) {
  return (
    second.score - first.score ||
    first.rankTime - second.rankTime ||
    first.name.localeCompare(second.name)
  );
}

const MotionCard = motion(Card);

const fadeUp = {
  hidden: { opacity: 0, y: 18, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1 }
};

const staggerGroup = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08
    }
  }
};

function AnimatedNumber({ value, formatter = value => Math.round(value) }) {
  const spring = useSpring(0, { damping: 28, stiffness: 120, mass: 0.7 });
  const display = useTransform(spring, latest => formatter(latest));

  React.useEffect(() => {
    spring.set(Number(value) || 0);
  }, [spring, value]);

  return <motion.span>{display}</motion.span>;
}

function AnimatedMetricValue({ metricResult, label, value }) {
  if (label === "Score") {
    return (
      <>
        <AnimatedNumber value={metricResult.score} />/{metricResult.total}
      </>
    );
  }

  if (label === "Accuracy") {
    return (
      <>
        <AnimatedNumber value={metricResult.accuracy} />%
      </>
    );
  }

  if (label === "Warnings") {
    return <AnimatedNumber value={metricResult.tabWarnings} />;
  }

  if (label === "Time spent") {
    return (
      <AnimatedNumber
        value={metricResult.timeTaken}
        formatter={latest => formatDuration(Math.max(0, Math.round(latest)))}
      />
    );
  }

  return value;
}

function buildLeaderboard(candidate, displayResult) {
  let savedResults = [];

  try {
    savedResults = JSON.parse(localStorage.getItem(completedResultsStorageKey)) || [];
  } catch {
    savedResults = [];
  }

  const currentEntry = {
    candidateName: candidate.name,
    candidateEmail: candidate.email || "",
    score: displayResult.score,
    total: displayResult.total,
    accuracy: displayResult.accuracy,
    percentile: displayResult.percentile,
    timeTaken: displayResult.timeTaken,
    tabWarnings: displayResult.tabWarnings,
    answered: displayResult.answered,
    assessmentSection: displayResult.assessmentSection
  };
  const results = [currentEntry, ...savedResults].filter(item => getCandidateKey(item));
  const bestByCandidate = results.reduce((map, item) => {
    const key = getCandidateKey(item);
    const score = Number(item.score) || 0;
    const accuracy = Number(item.accuracy) || 0;
    const timeTaken = Number(item.timeTaken) || 0;
    const rankTime = getRankTime(item);
    const current = map.get(key);

    if (
      !current ||
      score > current.score ||
      (score === current.score && rankTime < current.rankTime)
    ) {
      map.set(key, {
        key,
        name: item.candidateName || item.name || "Student",
        score,
        total: Number(item.total) || 0,
        accuracy,
        percentile: getPercentile(item),
        timeTaken,
        rankTime,
        tabWarnings: Number(item.tabWarnings) || 0,
        answered: Number(item.answered) || 0,
        assessmentSection: item.assessmentSection || item.candidateRole || "Assessment"
      });
    }

    return map;
  }, new Map());
  const ranked = [...bestByCandidate.values()]
    .sort(compareLeaderboard)
    .map((item, index) => ({ ...item, rank: index + 1 }));
  const currentKey = getCandidateKey(currentEntry);

  return {
    topTen: ranked.slice(0, 10),
    currentRank: ranked.find(item => item.key === currentKey)
  };
}

export default function ResultDashboard({ candidate, result, combinedResult, submittedResults = [], completedCount = 1, nextSectionLabel = "", onRestart, onRetest, onAdmin, onStartNextSection }) {
  const displayResult = completedCount > 1 && combinedResult ? combinedResult : result;
  const leaderboard = useMemo(() => buildLeaderboard(candidate, displayResult), [candidate, displayResult]);
  const assessmentLine = [
    result.company,
    result.difficulty,
    result.quiz || "Quiz1",
    result.testType,
    result.chapter
  ].filter(Boolean).join(" - ");
  const buildMetrics = (metricResult, scoreDetail = "Final score") => [
    { icon: Trophy, label: "Score", value: `${metricResult.score}/${metricResult.total}`, detail: scoreDetail },
    { icon: Target, label: "Accuracy", value: `${metricResult.accuracy}%`, detail: `${metricResult.answered} answered` },
    { icon: Clock3, label: "Time spent", value: formatDuration(metricResult.timeTaken), detail: "Total duration" },
    { icon: BarChart3, label: "Warnings", value: metricResult.tabWarnings, detail: "Tab switches" }
  ];
  const metrics = buildMetrics(displayResult, completedCount > 1 ? "Combined score" : "Final score");
  const metricStyles = [
    { card: "border-blue-200 bg-blue-50/70 dark:border-blue-500/20 dark:bg-blue-500/10", icon: "bg-blue-600 text-white" },
    { card: "border-emerald-200 bg-emerald-50/70 dark:border-emerald-500/20 dark:bg-emerald-500/10", icon: "bg-emerald-600 text-white" },
    { card: "border-violet-200 bg-violet-50/70 dark:border-violet-500/20 dark:bg-violet-500/10", icon: "bg-violet-600 text-white" },
    { card: "border-rose-200 bg-rose-50/70 dark:border-rose-500/20 dark:bg-rose-500/10", icon: "bg-rose-600 text-white" }
  ];
  const submittedResultCards = submittedResults.length ? submittedResults : [result];
  const topicPerformance = Object.entries(displayResult.sectionStats || {}).map(([topic, stats]) => {
    const answered = Number(stats.answered) || 0;
    const correct = Number(stats.correct) || 0;
    const accuracy = answered ? Math.round((correct / answered) * 100) : 0;

    return { topic, accuracy, answered, correct };
  });
  const chartTopicPerformance = topicPerformance.length
    ? topicPerformance
    : [{
      topic: displayResult.assessmentSection || "Assessment",
      accuracy: Number(displayResult.accuracy) || 0,
      answered: Number(displayResult.answered) || 0,
      correct: Number(displayResult.score) || 0
    }];
  const weakTopics = topicPerformance.filter(item => item.accuracy < 60).map(item => item.topic);
  const strongTopics = topicPerformance.filter(item => item.accuracy >= 80).map(item => item.topic);
  const solutionReview = displayResult.solutions || result.solutions || [];
  const bestScore = Math.max(...submittedResultCards.map(item => Number(item.score) || 0), Number(displayResult.score) || 0);
  const averageAccuracy = submittedResultCards.length
    ? Math.round(submittedResultCards.reduce((sum, item) => sum + (Number(item.accuracy) || 0), 0) / submittedResultCards.length)
    : displayResult.accuracy;
  const lastPlayed = new Date().toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
  const readinessStatus = getAccuracyStatus(displayResult.accuracy);
  const reportLines = [
    "Assessment Report",
    `Candidate: ${candidate.name}`,
    `Email: ${candidate.email || "Not provided"}`,
    `Assessment: ${displayResult.assessmentSection || candidate.role}`,
    assessmentLine ? `Test: ${assessmentLine}` : null,
    `Score: ${displayResult.score}/${displayResult.total}`,
    `Accuracy: ${displayResult.accuracy}%`,
    `Answered: ${displayResult.answered}`,
    `Time spent: ${formatDuration(displayResult.timeTaken)}`,
    `Warnings: ${displayResult.tabWarnings}`
  ].filter(line => line !== null);

  const downloadPdf = () => {
    const reportWindow = window.open("", "_blank", "width=900,height=700");

    if (!reportWindow) {
      alert("Allow pop-ups to download the PDF report.");
      return;
    }

    const resultPanels = submittedResultCards.map((submittedResult, index) => {
      const subject = submittedResult.assessmentSection || `Test ${index + 1}`;
      const subjectLine = [
        submittedResult.company,
        submittedResult.difficulty,
        submittedResult.quiz || "Quiz1",
        submittedResult.testType,
        submittedResult.chapter
      ].filter(Boolean).join(" - ");

      return `
        <div class="subject">
          <h2>${escapeHtml(subject)}</h2>
          ${subjectLine ? `<p>${escapeHtml(subjectLine)}</p>` : ""}
          <div class="grid">
            ${buildMetrics(submittedResult).map(metric => `
              <div class="card">
                <div class="label">${escapeHtml(metric.label)}</div>
                <div class="value">${escapeHtml(metric.value)}</div>
                <p>${escapeHtml(metric.detail)}</p>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }).join("");

    reportWindow.document.write(`
      <!doctype html>
      <html>
        <head>
          <title>${escapeHtml(candidate.name)} assessment report</title>
          <style>
            * { box-sizing: border-box; }
            body { margin: 0; padding: 32px; color: #0f172a; font-family: Arial, sans-serif; }
            .header { border-bottom: 2px solid #2563eb; padding-bottom: 18px; }
            .eyebrow { color: #2563eb; font-size: 12px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; }
            h1 { margin: 8px 0 4px; font-size: 30px; }
            p { margin: 4px 0; color: #475569; }
            .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin: 24px 0; }
            .card { border: 1px solid #dbe3ef; border-radius: 12px; padding: 14px; }
            .label { color: #64748b; font-size: 12px; font-weight: 700; }
            .value { margin-top: 8px; color: #020617; font-size: 22px; font-weight: 800; }
            .subject { border: 1px solid #c7d2fe; border-radius: 16px; margin-top: 16px; padding: 18px; }
            .subject h2 { margin: 0 0 4px; font-size: 20px; }
            .subject .grid { margin-bottom: 0; }
            .toolbar { display: flex; justify-content: flex-end; margin-bottom: 18px; }
            button { border: 0; border-radius: 10px; background: #0f172a; color: white; cursor: pointer; font-size: 14px; font-weight: 700; padding: 12px 18px; }
            button:hover { background: #1e293b; }
            @media print {
              body { padding: 24px; }
              .no-print { display: none; }
            }
          </style>
        </head>
        <body>
          <div class="toolbar no-print">
            <button onclick="window.print()">Save as PDF</button>
          </div>
          <div class="header">
            <div class="eyebrow">Assessment complete</div>
            <h1>${completedCount > 1 ? "Combined Result Summary" : "Result Summary"}</h1>
            <p><strong>Candidate:</strong> ${escapeHtml(candidate.name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(candidate.email || "Not provided")}</p>
            <p><strong>Assessment:</strong> ${escapeHtml(displayResult.assessmentSection || candidate.role)}</p>
            ${assessmentLine ? `<p><strong>Test:</strong> ${escapeHtml(assessmentLine)}</p>` : ""}
          </div>

          <div class="grid">
            ${metrics.map(metric => `
              <div class="card">
                <div class="label">${escapeHtml(metric.label)}</div>
                <div class="value">${escapeHtml(metric.value)}</div>
                <p>${escapeHtml(metric.detail)}</p>
              </div>
            `).join("")}
          </div>

          ${resultPanels}

          <p class="no-print" style="margin-top:24px;">Review the report, then click Save as PDF when ready.</p>
        </body>
      </html>
    `);
    reportWindow.document.close();
  };

  const emailReport = () => {
    const recipient = (candidate.email || "").trim();

    if (!recipient) {
      alert("Candidate email is missing.");
      return;
    }

    const subject = `Assessment report - ${candidate.name}`;
    const body = [
      `Hi ${candidate.name},`,
      "",
      "Here is your assessment report summary:",
      "",
      ...reportLines,
      "",
      "You can download the PDF from the result page using the Download PDF button."
    ].join("\n");

    const composeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipient)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const composeWindow = window.open(composeUrl, "_blank");

    if (!composeWindow) {
      window.location.href = composeUrl;
    }
  };

  return (
    <motion.main
      className="min-h-screen bg-slate-100 px-4 py-6 text-slate-950 dark:bg-slate-950 dark:text-white sm:px-6 lg:px-8"
      initial="hidden"
      animate="visible"
      variants={staggerGroup}
    >
      <motion.div className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-[minmax(0,1fr)_18rem]" variants={fadeUp}>
        <section className="grid gap-4">
          <MotionCard className="rounded-lg border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-900" variants={fadeUp}>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-[11px] font-black uppercase tracking-wide text-indigo-600 dark:text-indigo-300">Assessment Result</p>
                <h1 className="mt-1 text-2xl font-black tracking-normal text-slate-950 dark:text-white">
                  {displayResult.assessmentSection || "Result Summary"}
                </h1>
                {assessmentLine ? (
                  <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">{assessmentLine}</p>
                ) : null}
              </div>
              <span className={`rounded-full px-3 py-1.5 text-xs font-black ${readinessStatus === "Ready for Next Level" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-200" : readinessStatus === "Recommended Revision" ? "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-200" : "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-200"}`}>
                {readinessStatus}
              </span>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {metrics.map(({ icon: Icon, label, value, detail }) => (
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/[0.04]" key={label}>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">{label}</p>
                      <p className="mt-2 text-2xl font-black text-slate-950 dark:text-white">
                        <AnimatedMetricValue metricResult={displayResult} label={label} value={value} />
                      </p>
                      <p className="mt-1 text-xs font-bold text-slate-500 dark:text-slate-400">{detail}</p>
                    </div>
                    <span className="grid h-9 w-9 place-items-center rounded-md bg-white text-indigo-600 ring-1 ring-slate-200 dark:bg-slate-950 dark:text-indigo-300 dark:ring-white/10">
                      <Icon size={18} />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </MotionCard>

          <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_18rem]">
            <MotionCard className="rounded-lg border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-900" variants={fadeUp}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-black text-slate-950 dark:text-white">Section Performance</h2>
                  <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">Accuracy by assessed area</p>
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-black text-slate-600 dark:bg-white/10 dark:text-slate-300">
                  {topicPerformance.length || 1} sections
                </span>
              </div>
              <div className="mt-4 grid gap-2">
                {chartTopicPerformance.map(item => (
                  <div className="rounded-md border border-slate-200 bg-slate-50 p-3 dark:border-white/10 dark:bg-white/[0.04]" key={item.topic}>
                    <div className="flex items-center justify-between gap-3 text-sm font-black">
                      <span className="truncate text-slate-800 dark:text-slate-100">{item.topic}</span>
                      <span className="text-slate-950 dark:text-white">{item.accuracy}%</span>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                      <div className="h-full rounded-full bg-indigo-600 dark:bg-indigo-300" style={{ width: `${Math.min(100, item.accuracy)}%` }} />
                    </div>
                    <p className="mt-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {item.correct}/{item.answered || item.correct} correct from answered questions
                    </p>
                  </div>
                ))}
              </div>
            </MotionCard>

            <MotionCard className="rounded-lg border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-900" variants={fadeUp}>
              <h2 className="text-lg font-black text-slate-950 dark:text-white">Focus</h2>
              <div className="mt-4 grid gap-3">
                <div className="rounded-md border border-rose-200 bg-rose-50 p-3 dark:border-rose-500/20 dark:bg-rose-500/10">
                  <p className="text-xs font-black uppercase tracking-wide text-rose-700 dark:text-rose-200">Revise</p>
                  <p className="mt-1 text-sm font-semibold text-rose-700 dark:text-rose-100">{weakTopics.length ? weakTopics.join(", ") : "No weak topic detected."}</p>
                </div>
                <div className="rounded-md border border-emerald-200 bg-emerald-50 p-3 dark:border-emerald-500/20 dark:bg-emerald-500/10">
                  <p className="text-xs font-black uppercase tracking-wide text-emerald-700 dark:text-emerald-200">Strengths</p>
                  <p className="mt-1 text-sm font-semibold text-emerald-700 dark:text-emerald-100">{strongTopics.length ? strongTopics.join(", ") : "Build one high-accuracy attempt."}</p>
                </div>
              </div>
            </MotionCard>
          </div>

          {solutionReview.length ? (
            <MotionCard className="rounded-lg border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-900" variants={fadeUp}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-black text-slate-950 dark:text-white">Review</h2>
                  <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">Answers and submitted code</p>
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-black text-slate-600 dark:bg-white/10 dark:text-slate-300">
                  {solutionReview.length} items
                </span>
              </div>
              <div className="mt-4 grid max-h-[28rem] gap-2 overflow-y-auto pr-1">
                {solutionReview.map(item => (
                  <div className="rounded-md border border-slate-200 bg-slate-50 p-3 dark:border-white/10 dark:bg-white/[0.04]" key={item.id}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">
                        Q{item.number} | {item.section}
                      </p>
                      <span className={`rounded-full px-2.5 py-1 text-[10px] font-black ${item.questionType === "coding" ? "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-200" : item.isCorrect ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-200" : "bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-200"}`}>
                        {item.questionType === "coding" ? (item.selected ? "Manual Review" : "Unattempted") : item.isCorrect ? "Correct" : item.selected ? "Incorrect" : "Unattempted"}
                      </span>
                    </div>
                    <p className={`mt-2 text-sm font-semibold leading-6 text-slate-800 dark:text-slate-100 ${item.questionType === "coding" ? "line-clamp-4 whitespace-pre-wrap" : ""}`}>{item.question}</p>
                    {item.questionType === "coding" ? (
                      <div className="mt-2 grid gap-2">
                        <p className="text-xs font-black text-slate-500 dark:text-slate-400">Language: {item.selectedLanguage || "Not selected"}</p>
                        <pre className="max-h-44 overflow-auto rounded-md bg-slate-950 px-3 py-2 text-xs font-semibold leading-5 text-slate-100">
                          {item.selected || "No code submitted"}
                        </pre>
                      </div>
                    ) : (
                      <div className="mt-2 grid gap-2 text-xs font-bold sm:grid-cols-2">
                        <p className="rounded-md bg-white px-3 py-2 text-slate-600 ring-1 ring-slate-200 dark:bg-slate-950 dark:text-slate-300 dark:ring-white/10">
                          Your answer: <span className="font-black text-slate-950 dark:text-white">{item.selected || "Not answered"}</span>
                        </p>
                        <p className="rounded-md bg-emerald-50 px-3 py-2 text-emerald-700 ring-1 ring-emerald-100 dark:bg-emerald-500/15 dark:text-emerald-100 dark:ring-emerald-300/15">
                          Correct: <span className="font-black">{item.answer}</span>
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </MotionCard>
          ) : null}
        </section>

        <aside className="grid gap-4 self-start lg:sticky lg:top-6">
          <MotionCard className="rounded-lg border-slate-200 bg-white p-3 shadow-sm dark:border-white/10 dark:bg-slate-900" variants={fadeUp}>
            <p className="text-[11px] font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">Actions</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {[
                onStartNextSection ? { label: "Next", icon: ArrowRight, onClick: onStartNextSection, className: "bg-indigo-600 text-white hover:bg-indigo-700" } : null,
                { label: "Retest", icon: RotateCcw, onClick: onRetest || onRestart, className: "bg-white text-slate-700 hover:bg-slate-50 dark:bg-white/10 dark:text-white dark:hover:bg-white/15" },
                { label: "PDF", icon: Download, onClick: downloadPdf, className: "bg-white text-slate-700 hover:bg-slate-50 dark:bg-white/10 dark:text-white dark:hover:bg-white/15" },
                { label: "Email", icon: Mail, onClick: emailReport, className: "bg-white text-slate-700 hover:bg-slate-50 dark:bg-white/10 dark:text-white dark:hover:bg-white/15" }
              ].filter(Boolean).map(({ label, icon: Icon, onClick, className }) => (
                <button
                  className={`flex h-14 flex-col items-center justify-center gap-1 rounded-md border border-slate-200 text-xs font-black transition dark:border-white/10 ${className}`}
                  key={label}
                  onClick={onClick}
                  type="button"
                >
                  <Icon size={16} />
                  {label}
                </button>
              ))}
            </div>
            <Button className="mt-2 h-9 w-full rounded-md text-xs" size="sm" variant="secondary" onClick={onAdmin}>
              Admin
            </Button>
          </MotionCard>

          <MotionCard className="rounded-lg border-slate-200 bg-white p-3 shadow-sm dark:border-white/10 dark:bg-slate-900" variants={fadeUp}>
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-black text-slate-950 dark:text-white">Top Scores</h2>
                <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400">Score, then speed</p>
              </div>
              {leaderboard.currentRank ? (
                <span className="rounded-full bg-indigo-50 px-2 py-1 text-[11px] font-black text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-200">
                  #{leaderboard.currentRank.rank}
                </span>
              ) : null}
            </div>
            <div className="mt-3 grid max-h-80 gap-1 overflow-y-auto">
              {leaderboard.topTen.length ? leaderboard.topTen.slice(0, 8).map(item => {
                const isCurrent = leaderboard.currentRank?.key === item.key;

                return (
                  <div
                    className={`grid grid-cols-[1.75rem_minmax(0,1fr)_3rem] items-center gap-2 rounded-md px-2 py-2 text-left transition ${isCurrent ? "bg-indigo-50 ring-1 ring-indigo-200 dark:bg-indigo-500/15 dark:ring-indigo-400/20" : "hover:bg-slate-50 dark:hover:bg-white/5"}`}
                    key={item.key}
                  >
                    <span className="grid h-7 w-7 place-items-center rounded-md bg-slate-100 text-xs font-black text-slate-600 dark:bg-white/10 dark:text-slate-300">{item.rank}</span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-black text-slate-800 dark:text-slate-100">{item.name}</span>
                      <span className="block text-[11px] font-bold text-slate-500 dark:text-slate-400">{item.accuracy}% acc</span>
                    </span>
                    <span className="text-right text-sm font-black text-slate-950 dark:text-white">{item.score}/{item.total}</span>
                  </div>
                );
              }) : (
                <p className="rounded-md bg-slate-50 p-3 text-sm font-semibold text-slate-500 dark:bg-white/5 dark:text-slate-400">No results yet.</p>
              )}
            </div>
          </MotionCard>

          <MotionCard className="rounded-lg border-slate-200 bg-white p-3 shadow-sm dark:border-white/10 dark:bg-slate-900" variants={fadeUp}>
            <h2 className="text-sm font-black text-slate-950 dark:text-white">Snapshot</h2>
            <div className="mt-3 grid gap-2 text-xs font-bold text-slate-600 dark:text-slate-300">
              <div className="flex justify-between gap-3"><span>Attempts</span><span className="font-black text-slate-950 dark:text-white">{submittedResultCards.length}</span></div>
              <div className="flex justify-between gap-3"><span>Best</span><span className="font-black text-slate-950 dark:text-white">{bestScore}/{displayResult.total}</span></div>
              <div className="flex justify-between gap-3"><span>Avg Acc</span><span className="font-black text-slate-950 dark:text-white">{averageAccuracy}%</span></div>
              <div className="flex justify-between gap-3"><span>Last</span><span className="font-black text-slate-950 dark:text-white">{lastPlayed}</span></div>
            </div>
          </MotionCard>
        </aside>
      </motion.div>
    </motion.main>
  );
}
