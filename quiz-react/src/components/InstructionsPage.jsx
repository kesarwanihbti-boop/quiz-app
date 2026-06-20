import { ArrowLeft, CheckCircle2, Clock3, Expand, ShieldAlert } from "lucide-react";
import React, { useLayoutEffect } from "react";
import { Button, Card, SectionTag } from "./ui.jsx";

function getInstructions(sectionLabel) {
  return [
  `This test contains only ${sectionLabel} questions.`,
  "The question set is based on the difficulty level and test format you selected.",
  "Questions can be visited in any order and marked for review.",
  "Avoid switching tabs. Submit only after reviewing the confirmation summary."
  ];
}

export default function InstructionsPage({ candidate, selectedSection, onBack, onBegin }) {
  const instructions = getInstructions(selectedSection.label);
  const durationMinutes = Number(selectedSection.durationMinutes) || 30;
  const patternRows = selectedSection.companyPattern?.rows || [];

  useLayoutEffect(() => {
    const snapToTop = () => {
      const scrollTarget = document.scrollingElement || document.documentElement;
      scrollTarget.scrollTop = 0;
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    };

    snapToTop();
    const frame = window.requestAnimationFrame(snapToTop);
    const timeout = window.setTimeout(snapToTop, 80);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
    };
  }, [selectedSection.label]);

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-gradient-to-br from-sky-100 via-indigo-50 to-emerald-100 px-4 py-3 text-slate-950 dark:from-slate-950 dark:via-slate-900 dark:to-emerald-950 dark:text-white sm:px-6">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-24 top-24 h-80 w-80 rounded-full bg-blue-300/36 blur-3xl" />
        <div className="absolute right-[-6rem] top-[-5rem] h-96 w-96 rounded-full bg-emerald-300/34 blur-3xl" />
        <div className="absolute bottom-[-7rem] left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-orange-200/34 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(14,165,233,0.075)_1px,transparent_1px),linear-gradient(90deg,rgba(14,165,233,0.075)_1px,transparent_1px)] bg-[size:54px_54px] opacity-70" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="flex items-center justify-between gap-3">
          <Button variant="ghost" onClick={onBack}><ArrowLeft size={17} /> Back</Button>
        </div>

        <Card className="relative mt-3 overflow-hidden border-white/90 bg-gradient-to-br from-white/88 via-sky-50/86 to-emerald-50/84 p-3 shadow-[0_34px_100px_-50px_rgba(37,99,235,0.35),0_22px_70px_-56px_rgba(16,185,129,0.55),inset_0_1px_0_rgba(255,255,255,0.95)] ring-1 ring-white/70 backdrop-blur-2xl dark:border-white/10 dark:from-slate-900/86 dark:via-slate-900/72 dark:to-emerald-950/38 sm:p-4">
          <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-cyan-300/28 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 left-12 h-72 w-72 rounded-full bg-orange-200/32 blur-3xl" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-blue-500 via-emerald-400 to-orange-400" />

          <div className="relative z-10 flex flex-wrap items-start justify-between gap-4">
            <div>
              <SectionTag>Before you begin</SectionTag>
              <h1 className="mt-2 text-xl font-black sm:text-2xl">{selectedSection.label}</h1>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Review the points below. The timer starts after you begin.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-black text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {selectedSection.difficulty}
              </span>
              <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-black text-violet-700 dark:bg-violet-500/15 dark:text-violet-200">
                {selectedSection.quiz || "Quiz1"}
              </span>
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-black text-blue-700 dark:bg-blue-500/15 dark:text-blue-200">
                {selectedSection.testType}
              </span>
              {selectedSection.company ? (
                <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-black text-orange-700 dark:bg-orange-500/15 dark:text-orange-200">
                  {selectedSection.company}
                </span>
              ) : null}
              {selectedSection.testType === "Chapterwise" || selectedSection.testType === "Module Test" || selectedSection.testType === "Company PYQ" ? (
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-black text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-200">
                  {selectedSection.chapter}
                </span>
              ) : null}
            </div>
          </div>

          <div className="relative z-10 mt-3 grid gap-2 md:grid-cols-3">
            <Card className="flex items-center gap-3 border-blue-200/70 bg-gradient-to-br from-blue-100/82 to-white/70 p-2.5 shadow-[0_18px_48px_-30px_rgba(37,99,235,0.55)] backdrop-blur dark:border-blue-500/15 dark:bg-blue-500/10">
              <Clock3 className="shrink-0 text-indigo-600 dark:text-indigo-300" size={18} />
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">Duration</p>
                <p className="text-base font-black">{durationMinutes} minutes</p>
              </div>
            </Card>
            <Card className="flex items-center gap-3 border-violet-200/70 bg-gradient-to-br from-violet-100/82 to-white/70 p-2.5 shadow-[0_18px_48px_-30px_rgba(124,58,237,0.5)] backdrop-blur dark:border-violet-500/15 dark:bg-violet-500/10">
              <Expand className="shrink-0 text-indigo-600 dark:text-indigo-300" size={18} />
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">Fullscreen</p>
                <p className="text-sm font-black">Requested at start</p>
              </div>
            </Card>
            <Card className="flex items-center gap-3 border-orange-200/70 bg-gradient-to-br from-orange-100/82 to-white/70 p-2.5 shadow-[0_18px_48px_-30px_rgba(245,158,11,0.52)] backdrop-blur dark:border-orange-500/15 dark:bg-orange-500/10">
              <ShieldAlert className="shrink-0 text-amber-500" size={18} />
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">Integrity</p>
                <p className="text-sm font-black">Tab switches counted</p>
              </div>
            </Card>
          </div>

          <div className={`relative z-10 mt-3 grid gap-2 ${patternRows.length ? "lg:grid-cols-[1.2fr_0.8fr]" : ""}`}>
            {patternRows.length ? (
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white/86 shadow-[0_18px_46px_-34px_rgba(15,23,42,0.65)] dark:border-white/10 dark:bg-slate-950/35">
                <div className="grid grid-cols-[minmax(0,1fr)_3.5rem_4.75rem] gap-2 border-b border-slate-200 bg-slate-50 px-3 py-1.5 text-[10px] font-black uppercase tracking-wide text-slate-500 dark:border-white/10 dark:bg-white/[0.055] dark:text-slate-400">
                  <span>Section</span>
                  <span className="text-center">Qs</span>
                  <span className="text-right">Time</span>
                </div>
                {patternRows.map(row => (
                  <div className="grid grid-cols-[minmax(0,1fr)_3.5rem_4.75rem] items-center gap-2 border-b border-slate-200 px-3 py-2 last:border-b-0 dark:border-white/10" key={row.label}>
                    <span className="truncate text-xs font-black leading-5 text-slate-950 dark:text-white" title={row.label}>{row.label}</span>
                    <span className="text-center text-xs font-black text-blue-700 dark:text-blue-200">{row.questions}</span>
                    <span className="text-right text-xs font-black text-slate-600 dark:text-slate-300">{row.duration}</span>
                  </div>
                ))}
              </div>
            ) : null}

            <div className="grid gap-2">
              {instructions.map((item, index) => (
                <div
                  className={`flex items-center gap-3 rounded-xl border px-3 py-2 shadow-[0_14px_38px_-30px_rgba(15,23,42,0.45)] backdrop-blur dark:border-white/10 dark:bg-white/[0.055] ${
                    index % 2 === 0
                      ? "border-emerald-100/90 bg-emerald-50/70"
                      : "border-blue-100/90 bg-blue-50/70"
                  }`}
                  key={item}
                >
                  <CheckCircle2 className="shrink-0 text-emerald-500" size={17} />
                  <p className="text-sm leading-5 text-slate-600 dark:text-slate-300">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <Button className="relative z-10 mt-3 w-full border-0 bg-gradient-to-r from-slate-900 via-blue-900 to-emerald-900 shadow-[0_18px_48px_-32px_rgba(15,23,42,0.9)] hover:brightness-110 dark:from-white dark:via-blue-100 dark:to-emerald-100" size="lg" onClick={onBegin}>
            Begin {selectedSection.label}
          </Button>
        </Card>
      </div>
    </main>
  );
}
