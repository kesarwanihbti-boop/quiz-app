import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  BookMarked,
  BriefcaseBusiness,
  Brain,
  CheckCircle2,
  Clock3,
  Download,
  FileText,
  Gauge,
  GraduationCap,
  ListChecks,
  Lock,
  Medal,
  MonitorCheck,
  Network,
  Percent,
  PlayCircle,
  Route,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Trophy,
  Users,
  Zap
} from "lucide-react";
import { motion } from "framer-motion";
import React, { useId, useLayoutEffect, useMemo, useState } from "react";
import { companyPyqTests, getCompanyQuestionSet } from "../data/companyPyqs.js";
import { companyPrep, studyPaths, syllabusRoadmaps, topicLearningContent, topicMeta } from "../data/prepContent.js";
import { getQuestionBank } from "../data/questionStore.js";
import { Button, Card } from "./ui.jsx";

const highlights = [
  { icon: Clock3, title: "Speed practice", text: "Solve aptitude sets with timed drills for faster calculation and selection." },
  { icon: MonitorCheck, title: "Topic tests", text: "Practice quantitative aptitude, logical reasoning, and verbal ability in one place." },
  { icon: BarChart3, title: "Score analysis", text: "Check accuracy, time spent, and weak areas after every aptitude attempt." },
  { icon: ShieldCheck, title: "Exam focus", text: "Stay test-ready with fullscreen practice and clean question navigation." }
];

const subjectPills = ["Quantitative Aptitude", "Logical Reasoning", "Verbal Ability"];

const topicVisuals = {
  "Direction Sense Test": [
    {
      title: "Direction Map",
      text: "N/S/E/W are main directions; NE/NW/SE/SW are diagonal directions.",
      type: "compass"
    },
    {
      title: "Turn Logic",
      text: "Right turn follows clockwise order; left turn follows anti-clockwise order.",
      type: "turns"
    },
    {
      title: "Shortest Distance",
      text: "Use x and y movement to form a right triangle.",
      type: "distance"
    },
    {
      title: "Shadow Rule",
      text: "Morning shadow falls West; evening shadow falls East.",
      type: "shadow"
    }
  ],
  Calendar: [
    { title: "Odd Days", text: "Remainder after complete weeks", type: "calendar" },
    { title: "Leap Shift", text: "Ordinary year +1, leap year +2", type: "timeline" },
    { title: "Repeat Calendar", text: "Same weekday alignment", type: "cycle" }
  ],
  Clock: [
    { title: "Clock Angle", text: "|30H - 11M/2|", type: "clock" },
    { title: "Relative Gain", text: "Minute hand gains 5.5 deg/min", type: "turns" },
    { title: "Mirror Time", text: "11:60 - actual time", type: "mirror" }
  ],
  "Cube and Dice": [
    { title: "Cube Counts", text: "0, 1, 2, 3 painted faces", type: "cube" },
    { title: "Dice Faces", text: "Visible faces are adjacent", type: "dice" },
    { title: "Open Net", text: "Fold and check opposites", type: "net" }
  ],
  "Mirror Images & Water Images": [
    { title: "Mirror", text: "Left-right reflection", type: "mirror" },
    { title: "Water", text: "Top-bottom reflection", type: "water" },
    { title: "Axis Check", text: "Distance from line stays same", type: "axis" }
  ],
  "Paper Folding & Paper Cutting": [
    { title: "Fold", text: "Follow dotted lines", type: "fold" },
    { title: "Punch", text: "Cuts repeat symmetrically", type: "punch" },
    { title: "Unfold", text: "Reverse the fold order", type: "unfold" }
  ],
  "Linear & Circular Seating Arrangement": [
    { title: "Linear Row", text: "Left/right depends on facing", type: "row" },
    { title: "Circle", text: "Centre-facing right is anti-clockwise", type: "circle" },
    { title: "Table", text: "Opposite and diagonal seats", type: "table" }
  ],
  "Analogy & Classification, Alphabet Series": [
    { title: "Analogy", text: "Copy the same relation", type: "analogy" },
    { title: "Odd One Out", text: "Find the broken property", type: "classification" },
    { title: "Alphabet Gap", text: "A=1, Z=26, compare jumps", type: "alphabet" }
  ]
};

function TopicVisualCard({ visual }) {
  const base = "mx-auto h-40 w-full max-w-[300px]";

  const artwork = {
    compass: (
      <svg className={base} viewBox="0 0 300 170" role="img" aria-label="Compass directions diagram">
        <rect x="8" y="8" width="284" height="154" rx="18" fill="#f0fdf4" stroke="#bbf7d0" />
        <circle cx="150" cy="86" r="48" fill="#ffffff" stroke="#10b981" strokeWidth="4" />
        <line x1="150" y1="35" x2="150" y2="137" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
        <line x1="99" y1="86" x2="201" y2="86" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
        <line x1="114" y1="50" x2="186" y2="122" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
        <line x1="186" y1="50" x2="114" y2="122" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
        <circle cx="150" cy="86" r="10" fill="#10b981" />
        <text x="150" y="28" textAnchor="middle" fontSize="17" fontWeight="900" fill="#0f172a">N</text>
        <text x="150" y="155" textAnchor="middle" fontSize="17" fontWeight="900" fill="#0f172a">S</text>
        <text x="82" y="91" textAnchor="middle" fontSize="17" fontWeight="900" fill="#0f172a">W</text>
        <text x="218" y="91" textAnchor="middle" fontSize="17" fontWeight="900" fill="#0f172a">E</text>
        <text x="150" y="105" textAnchor="middle" fontSize="12" fontWeight="900" fill="#047857">START</text>
      </svg>
    ),
    turns: (
      <svg className={base} viewBox="0 0 300 170" role="img" aria-label="Clockwise and anti-clockwise turn diagram">
        <rect x="8" y="8" width="284" height="154" rx="18" fill="#eff6ff" stroke="#bfdbfe" />
        <circle cx="150" cy="82" r="46" fill="#ffffff" stroke="#2563eb" strokeWidth="3" strokeDasharray="8 8" />
        <text x="150" y="76" textAnchor="middle" fontSize="14" fontWeight="900" fill="#0f172a">Facing</text>
        <text x="150" y="101" textAnchor="middle" fontSize="27" fontWeight="900" fill="#0f172a">N</text>
        <path d="M183 46 A50 50 0 0 1 196 100" fill="none" stroke="#f59e0b" strokeWidth="9" strokeLinecap="round" />
        <path d="M196 100 l-17 -5 l11 16 Z" fill="#f59e0b" />
        <path d="M117 118 A50 50 0 0 1 104 64" fill="none" stroke="#10b981" strokeWidth="9" strokeLinecap="round" />
        <path d="M104 64 l17 5 l-11 -16 Z" fill="#10b981" />
        <text x="229" y="52" textAnchor="middle" fontSize="13" fontWeight="900" fill="#b45309">RIGHT</text>
        <text x="229" y="69" textAnchor="middle" fontSize="12" fontWeight="900" fill="#b45309">clockwise</text>
        <text x="70" y="111" textAnchor="middle" fontSize="13" fontWeight="900" fill="#047857">LEFT</text>
        <text x="70" y="128" textAnchor="middle" fontSize="12" fontWeight="900" fill="#047857">anti-clockwise</text>
      </svg>
    ),
    distance: (
      <svg className={base} viewBox="0 0 300 170" role="img" aria-label="Shortest distance triangle diagram">
        <rect x="8" y="8" width="284" height="154" rx="18" fill="#f8fbff" stroke="#dbeafe" />
        <line x1="78" y1="122" x2="218" y2="122" stroke="#2563eb" strokeWidth="6" strokeLinecap="round" />
        <line x1="78" y1="122" x2="78" y2="48" stroke="#2563eb" strokeWidth="6" strokeLinecap="round" />
        <line x1="78" y1="48" x2="218" y2="122" stroke="#10b981" strokeWidth="6" strokeLinecap="round" />
        <text x="65" y="88" textAnchor="middle" fontSize="18" fontWeight="900" fill="#2563eb">y</text>
        <text x="148" y="146" textAnchor="middle" fontSize="18" fontWeight="900" fill="#2563eb">x</text>
        <rect x="111" y="38" width="94" height="30" rx="10" fill="#ecfdf5" stroke="#bbf7d0" />
        <text x="158" y="58" textAnchor="middle" fontSize="13" fontWeight="900" fill="#047857">sqrt(x²+y²)</text>
      </svg>
    ),
    shadow: (
      <svg className={base} viewBox="0 0 300 170" role="img" aria-label="Sun shadow direction diagram">
        <rect x="8" y="8" width="284" height="154" rx="18" fill="#fff7ed" stroke="#fed7aa" />
        <circle cx="79" cy="63" r="22" fill="#fbbf24" />
        <text x="79" y="101" textAnchor="middle" fontSize="13" fontWeight="900" fill="#b45309">MORNING</text>
        <path d="M109 63 H187" stroke="#f59e0b" strokeWidth="6" strokeLinecap="round" />
        <path d="M187 63 l-12 -8 v16 Z" fill="#f59e0b" />
        <path d="M223 116 H143" stroke="#64748b" strokeWidth="7" strokeLinecap="round" />
        <path d="M143 116 l13 -9 v18 Z" fill="#64748b" />
        <rect x="180" y="99" width="58" height="34" rx="12" fill="#ffffff" stroke="#fed7aa" />
        <text x="209" y="121" textAnchor="middle" fontSize="13" fontWeight="900" fill="#9a3412">WEST</text>
      </svg>
    ),
    calendar: (
      <svg className={base} viewBox="0 0 220 120" role="img" aria-label="Calendar odd days diagram">
        <rect x="45" y="18" width="130" height="84" rx="12" fill="#eff6ff" stroke="#2563eb" strokeWidth="3" />
        <rect x="45" y="18" width="130" height="22" rx="12" fill="#2563eb" />
        {[0,1,2,3,4,5,6].map(i => <circle key={i} cx={62 + i * 16} cy="57" r="5" fill={i < 5 ? "#10b981" : "#f59e0b"} />)}
        <text x="110" y="86" textAnchor="middle" fontSize="16" fontWeight="900" fill="#0f172a">mod 7</text>
      </svg>
    ),
    clock: (
      <svg className={base} viewBox="0 0 220 120" role="img" aria-label="Clock angle diagram">
        <circle cx="110" cy="60" r="43" fill="#f8fafc" stroke="#0f172a" strokeWidth="3" />
        <path d="M110 60 L110 27" stroke="#2563eb" strokeWidth="5" strokeLinecap="round" />
        <path d="M110 60 L144 77" stroke="#10b981" strokeWidth="5" strokeLinecap="round" />
        <path d="M125 50 A23 23 0 0 1 131 70" fill="none" stroke="#f59e0b" strokeWidth="4" />
        <circle cx="110" cy="60" r="5" fill="#0f172a" />
      </svg>
    ),
    mirror: (
      <svg className={base} viewBox="0 0 220 120" role="img" aria-label="Mirror reflection diagram">
        <line x1="110" y1="16" x2="110" y2="104" stroke="#2563eb" strokeWidth="4" strokeDasharray="6 5" />
        <path d="M62 82 L82 36 L102 82 Z" fill="#10b981" />
        <path d="M158 82 L138 36 L118 82 Z" fill="#10b981" opacity="0.35" />
        <text x="110" y="116" textAnchor="middle" fontSize="12" fontWeight="900" fill="#475569">mirror line</text>
      </svg>
    ),
    water: (
      <svg className={base} viewBox="0 0 220 120" role="img" aria-label="Water reflection diagram">
        <line x1="40" y1="60" x2="180" y2="60" stroke="#38bdf8" strokeWidth="4" strokeDasharray="7 5" />
        <path d="M82 52 L110 18 L138 52 Z" fill="#2563eb" />
        <path d="M82 68 L110 102 L138 68 Z" fill="#2563eb" opacity="0.3" />
      </svg>
    ),
    cube: (
      <svg className={base} viewBox="0 0 220 120" role="img" aria-label="Painted cube diagram">
        <path d="M78 42 L116 22 L154 42 L116 63 Z" fill="#bfdbfe" stroke="#2563eb" strokeWidth="2" />
        <path d="M78 42 L116 63 L116 103 L78 80 Z" fill="#10b981" stroke="#047857" strokeWidth="2" />
        <path d="M154 42 L116 63 L116 103 L154 80 Z" fill="#f59e0b" stroke="#b45309" strokeWidth="2" />
      </svg>
    ),
    dice: (
      <svg className={base} viewBox="0 0 220 120" role="img" aria-label="Dice faces diagram">
        <rect x="72" y="22" width="76" height="76" rx="12" fill="#f8fafc" stroke="#0f172a" strokeWidth="3" />
        {[ [94,44], [126,44], [94,76], [126,76], [110,60] ].map(([x,y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill="#2563eb" />)}
      </svg>
    ),
    net: (
      <svg className={base} viewBox="0 0 220 120" role="img" aria-label="Cube net diagram">
        {[ [90,20], [90,50], [60,50], [120,50], [90,80], [150,50] ].map(([x,y],i) => (
          <rect key={i} x={x} y={y} width="30" height="30" fill={i === 1 ? "#10b981" : "#eff6ff"} stroke="#2563eb" strokeWidth="2" />
        ))}
      </svg>
    ),
    fold: (
      <svg className={base} viewBox="0 0 220 120" role="img" aria-label="Paper fold diagram">
        <rect x="58" y="24" width="104" height="72" rx="4" fill="#f8fafc" stroke="#2563eb" strokeWidth="3" />
        <line x1="110" y1="24" x2="110" y2="96" stroke="#f59e0b" strokeWidth="3" strokeDasharray="6 4" />
        <path d="M110 60 C130 45 143 45 158 60" fill="none" stroke="#10b981" strokeWidth="5" strokeLinecap="round" />
        <path d="M158 60 l-13 -8 l2 14 Z" fill="#10b981" />
      </svg>
    ),
    punch: (
      <svg className={base} viewBox="0 0 220 120" role="img" aria-label="Paper cut punch diagram">
        <rect x="62" y="22" width="96" height="76" rx="4" fill="#fff7ed" stroke="#f59e0b" strokeWidth="3" />
        <circle cx="88" cy="48" r="8" fill="#0f172a" />
        <circle cx="132" cy="48" r="8" fill="#0f172a" opacity="0.35" />
        <circle cx="88" cy="74" r="8" fill="#0f172a" opacity="0.35" />
        <circle cx="132" cy="74" r="8" fill="#0f172a" />
      </svg>
    ),
    unfold: (
      <svg className={base} viewBox="0 0 220 120" role="img" aria-label="Unfolding paper diagram">
        <path d="M72 28 L110 44 L148 28 L148 90 L110 106 L72 90 Z" fill="#ecfdf5" stroke="#10b981" strokeWidth="3" />
        <path d="M110 44 L110 106" stroke="#10b981" strokeWidth="2" strokeDasharray="5 5" />
        <path d="M72 28 L72 90 M148 28 L148 90" stroke="#2563eb" strokeWidth="3" />
      </svg>
    ),
    row: (
      <svg className={base} viewBox="0 0 220 120" role="img" aria-label="Linear seating row diagram">
        {[0,1,2,3,4].map(i => <rect key={i} x={38 + i * 30} y="45" width="24" height="24" rx="6" fill="#eff6ff" stroke="#2563eb" strokeWidth="2" />)}
        <path d="M54 84 L154 84" stroke="#10b981" strokeWidth="5" strokeLinecap="round" />
        <path d="M154 84 l-12 -8 l2 16 Z" fill="#10b981" />
      </svg>
    ),
    circle: (
      <svg className={base} viewBox="0 0 220 120" role="img" aria-label="Circular seating diagram">
        <circle cx="110" cy="60" r="34" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
        {[0,60,120,180,240,300].map((a,i) => {
          const rad = (a - 90) * Math.PI / 180;
          return <circle key={i} cx={110 + Math.cos(rad) * 48} cy={60 + Math.sin(rad) * 48} r="8" fill="#2563eb" />;
        })}
      </svg>
    ),
    table: (
      <svg className={base} viewBox="0 0 220 120" role="img" aria-label="Table seating diagram">
        <rect x="78" y="30" width="64" height="64" rx="8" fill="#fff7ed" stroke="#f59e0b" strokeWidth="3" />
        {[ [70,22], [150,22], [70,100], [150,100], [110,22], [110,100], [70,62], [150,62] ].map(([x,y],i) => <circle key={i} cx={x} cy={y} r="6" fill="#0f172a" />)}
      </svg>
    ),
    analogy: (
      <svg className={base} viewBox="0 0 220 120" role="img" aria-label="Analogy relation diagram">
        <text x="42" y="55" fontSize="18" fontWeight="900" fill="#0f172a">A:B</text>
        <path d="M88 49 L132 49" stroke="#2563eb" strokeWidth="5" strokeLinecap="round" />
        <path d="M132 49 l-12 -8 l2 16 Z" fill="#2563eb" />
        <text x="146" y="55" fontSize="18" fontWeight="900" fill="#0f172a">C:?</text>
        <text x="110" y="86" textAnchor="middle" fontSize="12" fontWeight="900" fill="#64748b">same relation</text>
      </svg>
    ),
    classification: (
      <svg className={base} viewBox="0 0 220 120" role="img" aria-label="Classification odd one out diagram">
        {[42,82,122].map(x => <circle key={x} cx={x} cy="58" r="16" fill="#10b981" />)}
        <rect x="158" y="42" width="32" height="32" rx="5" fill="#f59e0b" />
        <text x="174" y="96" textAnchor="middle" fontSize="12" fontWeight="900" fill="#b45309">odd</text>
      </svg>
    ),
    alphabet: (
      <svg className={base} viewBox="0 0 220 120" role="img" aria-label="Alphabet gaps diagram">
        {["A","C","F","J","O"].map((letter,i) => <text key={letter} x={42 + i * 34} y="60" textAnchor="middle" fontSize="20" fontWeight="900" fill="#0f172a">{letter}</text>)}
        {[2,3,4,5].map((gap,i) => <text key={gap} x={59 + i * 34} y="86" textAnchor="middle" fontSize="11" fontWeight="900" fill="#2563eb">+{gap}</text>)}
      </svg>
    ),
    axis: (
      <svg className={base} viewBox="0 0 220 120" role="img" aria-label="Reflection axis diagram">
        <line x1="40" y1="60" x2="180" y2="60" stroke="#64748b" strokeWidth="3" strokeDasharray="6 5" />
        <circle cx="78" cy="38" r="8" fill="#2563eb" />
        <circle cx="78" cy="82" r="8" fill="#2563eb" opacity="0.35" />
        <path d="M78 38 L78 82" stroke="#10b981" strokeWidth="3" strokeDasharray="4 4" />
      </svg>
    ),
    timeline: (
      <svg className={base} viewBox="0 0 220 120" role="img" aria-label="Year shift timeline diagram">
        <path d="M38 62 L182 62" stroke="#2563eb" strokeWidth="5" strokeLinecap="round" />
        {[50,110,170].map((x,i) => <circle key={x} cx={x} cy="62" r="10" fill={i === 1 ? "#f59e0b" : "#10b981"} />)}
        <text x="110" y="96" textAnchor="middle" fontSize="13" fontWeight="900" fill="#0f172a">+1 / +2 odd days</text>
      </svg>
    ),
    cycle: (
      <svg className={base} viewBox="0 0 220 120" role="img" aria-label="Calendar cycle diagram">
        <path d="M74 38 A44 44 0 1 1 70 82" fill="none" stroke="#10b981" strokeWidth="6" strokeLinecap="round" />
        <path d="M70 82 l16 -2 l-9 13 Z" fill="#10b981" />
        <text x="110" y="65" textAnchor="middle" fontSize="18" fontWeight="900" fill="#0f172a">repeat</text>
      </svg>
    )
  };

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm ring-1 ring-slate-100 dark:border-white/10 dark:bg-slate-950/50 dark:ring-white/5">
      <div className="bg-gradient-to-br from-slate-50 via-white to-emerald-50 px-3 py-2 dark:from-slate-900 dark:via-slate-950 dark:to-emerald-950/25">
        {artwork[visual.type] || artwork.compass}
      </div>
      <div className="border-t border-slate-200 px-4 py-3 dark:border-white/10">
        <p className="text-sm font-black text-slate-950 dark:text-white">{visual.title}</p>
        <p className="mt-1 text-xs font-bold leading-5 text-slate-500 dark:text-slate-300">{visual.text}</p>
      </div>
    </div>
  );
}

function DirectionSolutionDiagram({ diagram }) {
  const diagramId = useId();
  if (!diagram) return null;

  if (diagram.type === "shadow") {
    const shadowArrowId = `${diagramId}-shadow-arrow`;
    const cases = diagram.cases || [];
    const directionText = diagram.facing ? `Facing ${diagram.facing}` : diagram.result;

    if (cases.length) {
      return (
        <div className="rounded-lg bg-white p-2 ring-1 ring-blue-100 dark:bg-slate-950/45 dark:ring-blue-500/20">
          <svg className="h-72 w-full" viewBox="0 0 420 230" role="img" aria-label="Step by step shadow direction solution diagram">
            <defs>
              <marker id={shadowArrowId} markerHeight="4" markerWidth="4" orient="auto" refX="3.7" refY="2">
                <path d="M0 0 L4 2 L0 4 Z" fill="#475569" />
              </marker>
            </defs>
            <rect x="4" y="4" width="412" height="222" rx="6" fill="#ffffff" />
            <g transform="translate(16 70)">
              <line x1="0" y1="34" x2="72" y2="34" stroke="#475569" strokeWidth="1.2" markerEnd={`url(#${shadowArrowId})`} />
              <line x1="36" y1="68" x2="36" y2="0" stroke="#475569" strokeWidth="1.2" markerEnd={`url(#${shadowArrowId})`} />
              <text x="36" y="-8" textAnchor="middle" fontSize="17" fontWeight="700" fill="#111827">N</text>
              <text x="36" y="90" textAnchor="middle" fontSize="17" fontWeight="700" fill="#111827">S</text>
              <text x="-12" y="40" textAnchor="middle" fontSize="17" fontWeight="700" fill="#111827">W</text>
              <text x="92" y="40" textAnchor="middle" fontSize="17" fontWeight="700" fill="#111827">E</text>
            </g>
            {cases.map((item, caseIndex) => {
              const originX = caseIndex === 0 ? 118 : 270;
              return (
                <g key={item.title} transform={`translate(${originX} 20) scale(0.82)`}>
                  <text x="70" y="0" textAnchor="middle" fontSize="24" fontWeight="700" fill="#111827">{item.title}</text>
                  {item.points.slice(1).map((point, index) => {
                    const from = item.points[index];
                    return (
                      <line
                        key={`${from.label}-${point.label}`}
                        x1={from.x}
                        y1={from.y}
                        x2={point.x}
                        y2={point.y}
                        stroke="#475569"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        markerEnd={`url(#${shadowArrowId})`}
                      />
                    );
                  })}
                  {item.points.map(point => (
                    <g key={point.label}>
                      <circle cx={point.x} cy={point.y} r="4" fill="#475569" />
                      <text x={point.x + (point.label === "A" ? 18 : -18)} y={point.y + 7} textAnchor="middle" fontSize="24" fontWeight="700" fill="#111827" paintOrder="stroke" stroke="#ffffff" strokeWidth="6">
                        {point.label}
                      </text>
                    </g>
                  ))}
                  <text x={item.resultX || item.points.at(-1).x} y="222" textAnchor="middle" fontSize="24" fontWeight="700" fill="#111827" paintOrder="stroke" stroke="#ffffff" strokeWidth="6">
                    {item.result}
                  </text>
                </g>
              );
            })}
          </svg>
          {diagram.result ? (
            <div className="mt-1 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-base font-black text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-200">
              {diagram.result}
            </div>
          ) : null}
        </div>
      );
    }

    return (
      <div className="rounded-lg bg-white p-2 ring-1 ring-blue-100 dark:bg-slate-950/45 dark:ring-blue-500/20">
        <svg className="h-60 w-full" viewBox="0 0 360 220" role="img" aria-label="Shadow direction solution diagram">
          <defs>
            <marker id={shadowArrowId} markerHeight="4" markerWidth="4" orient="auto" refX="3.7" refY="2">
              <path d="M0 0 L4 2 L0 4 Z" fill="#475569" />
            </marker>
          </defs>
          <rect x="4" y="4" width="352" height="212" rx="6" fill="#ffffff" />
          <g transform="translate(18 68)">
            <line x1="0" y1="36" x2="74" y2="36" stroke="#475569" strokeWidth="1.2" markerEnd={`url(#${shadowArrowId})`} />
            <line x1="37" y1="72" x2="37" y2="0" stroke="#475569" strokeWidth="1.2" markerEnd={`url(#${shadowArrowId})`} />
            <text x="37" y="-8" textAnchor="middle" fontSize="17" fontWeight="700" fill="#111827">N</text>
            <text x="37" y="94" textAnchor="middle" fontSize="17" fontWeight="700" fill="#111827">S</text>
            <text x="-12" y="42" textAnchor="middle" fontSize="17" fontWeight="700" fill="#111827">W</text>
            <text x="94" y="42" textAnchor="middle" fontSize="17" fontWeight="700" fill="#111827">E</text>
          </g>
          <text x="226" y="42" textAnchor="middle" fontSize="20" fontWeight="700" fill="#111827">
            {diagram.sun === "east" ? "Morning: Sun in East" : "Evening: Sun in West"}
          </text>
          <line x1="160" y1="118" x2={diagram.shadow === "west" ? 92 : 230} y2="118" stroke="#475569" strokeWidth="2" markerEnd={`url(#${shadowArrowId})`} />
          <line x1="160" y1="118" x2="160" y2={diagram.facing === "South" ? 176 : 60} stroke="#475569" strokeWidth="2" markerEnd={`url(#${shadowArrowId})`} />
          <circle cx="160" cy="118" r="4" fill="#475569" />
          <text x={diagram.shadow === "west" ? 76 : 246} y="126" textAnchor="middle" fontSize="18" fontWeight="700" fill="#111827" paintOrder="stroke" stroke="#ffffff" strokeWidth="5">Shadow</text>
          <text x="240" y="126" fontSize="18" fontWeight="700" fill="#111827" paintOrder="stroke" stroke="#ffffff" strokeWidth="5">{directionText}</text>
        </svg>
      </div>
    );
  }

  if (diagram.type === "turn") {
    const turnArrowId = `${diagramId}-turn-arrow`;
    const directionPoint = {
      North: { x: 0, y: -42, labelX: 0, labelY: -55 },
      East: { x: 42, y: 0, labelX: 58, labelY: 5 },
      South: { x: 0, y: 42, labelX: 0, labelY: 62 },
      West: { x: -42, y: 0, labelX: -58, labelY: 5 }
    };
    const sequenceDirections = (diagram.sequence || "")
      .split("->")
      .map(item => item.replace(/\+.*$/, "").trim())
      .filter(item => directionPoint[item]);
    const startDirection = sequenceDirections[0] || (diagram.sequence || "").split("+")[0]?.trim() || "North";
    const endDirection = diagram.result || sequenceDirections.at(-1) || "East";
    const turnWord = (diagram.sequence || "").toLowerCase().includes("right") ? "right" : "left";
    const turnSteps = sequenceDirections.length > 1 ? sequenceDirections : [startDirection, endDirection];
    const panelXs = turnSteps.length === 2 ? [115, 245] : [74, 180, 286];

    return (
      <svg className="h-48 w-full rounded-lg bg-white ring-1 ring-blue-100 dark:bg-slate-950/45 dark:ring-blue-500/20" viewBox="0 0 360 172" role="img" aria-label="Turn sequence solution diagram">
        <defs>
          <marker id={turnArrowId} markerHeight="5" markerWidth="5" orient="auto" refX="4.6" refY="2.5">
            <path d="M0 0 L5 2.5 L0 5 Z" fill="#475569" />
          </marker>
        </defs>
        <rect x="4" y="4" width="352" height="164" rx="6" fill="#ffffff" />
        {turnSteps.map((direction, index) => {
          const vector = directionPoint[direction] || directionPoint.North;
          const x = panelXs[index] || 180;
          const caption = index === 0 ? "Start" : index === turnSteps.length - 1 ? "Now" : `After ${index}`;
          return (
            <g key={`${direction}-${index}`} transform={`translate(${x} 88)`}>
              <text x="0" y="-58" textAnchor="middle" fontSize="12" fontWeight="700" fill="#475569">{caption}</text>
              <circle cx="0" cy="0" r="4" fill="#475569" />
              <line x1="0" y1="0" x2={vector.x * 0.82} y2={vector.y * 0.82} stroke="#475569" strokeWidth="1.8" strokeLinecap="round" markerEnd={`url(#${turnArrowId})`} />
              <text x={vector.labelX * 0.82} y={vector.labelY * 0.82} textAnchor="middle" fontSize="14" fontWeight="700" fill="#111827">{direction}</text>
            </g>
          );
        })}
        {turnSteps.slice(1).map((_, index) => {
          const x1 = panelXs[index] + 44;
          const x2 = panelXs[index + 1] - 44;
          const mid = (x1 + x2) / 2;
          const curveY = turnWord === "left" ? 122 : 54;
          const textY = turnWord === "left" ? 134 : 54;
          return (
            <g key={`turn-${index}`}>
              <path d={`M${x1} 88 C${mid - 8} ${curveY} ${mid + 8} ${curveY} ${x2} 88`} fill="none" stroke="#166534" strokeWidth="1.8" markerEnd={`url(#${turnArrowId})`} />
              <text x={mid} y={textY} textAnchor="middle" fontSize="12" fontWeight="700" fill="#166534">{turnWord} turn</text>
            </g>
          );
        })}
        <text x="180" y="154" textAnchor="middle" fontSize="14" fontWeight="700" fill="#166534">Answer: {diagram.result}</text>
      </svg>
    );
  }

  if (diagram.type === "fatimaReturn") {
    const fatimaArrowId = `${diagramId}-fatima-arrow`;
    const fatimaGreenArrowId = `${diagramId}-fatima-green-arrow`;

    return (
      <div className="rounded-lg bg-white p-2 ring-1 ring-blue-100 dark:bg-slate-950/45 dark:ring-blue-500/20">
        <svg className="h-72 w-full" viewBox="0 0 720 260" role="img" aria-label="Clean step by step Fatima direction solution diagram">
          <defs>
            <marker id={fatimaArrowId} markerHeight="5" markerWidth="5" orient="auto" refX="4.6" refY="2.5">
              <path d="M0 0 L5 2.5 L0 5 Z" fill="#475569" />
            </marker>
            <marker id={fatimaGreenArrowId} markerHeight="7" markerWidth="7" orient="auto" refX="6.4" refY="3.5">
              <path d="M0 0 L7 3.5 L0 7 Z" fill="#166534" />
            </marker>
          </defs>
          <rect x="4" y="4" width="712" height="252" rx="6" fill="#ffffff" />

          <g transform="translate(28 34)">
            <text x="88" y="0" textAnchor="middle" fontSize="14" fontWeight="700" fill="#166534">Step 1</text>
            <text x="88" y="20" textAnchor="middle" fontSize="13" fontWeight="700" fill="#111827">Find Q from P</text>
            <circle cx="44" cy="152" r="4" fill="#475569" />
            <text x="32" y="174" textAnchor="middle" fontSize="14" fontWeight="700" fill="#111827">P</text>
            <line x1="44" y1="152" x2="44" y2="78" stroke="#475569" strokeWidth="2" markerEnd={`url(#${fatimaArrowId})`} />
            <text x="74" y="118" textAnchor="middle" fontSize="14" fontWeight="700" fill="#111827">3 km N</text>
            <line x1="44" y1="78" x2="148" y2="78" stroke="#475569" strokeWidth="2" markerEnd={`url(#${fatimaArrowId})`} />
            <text x="96" y="62" textAnchor="middle" fontSize="14" fontWeight="700" fill="#111827">4 km E</text>
            <circle cx="148" cy="78" r="4" fill="#475569" />
            <text x="164" y="82" fontSize="14" fontWeight="700" fill="#111827">Q</text>
            <text x="88" y="204" textAnchor="middle" fontSize="13" fontWeight="700" fill="#166534">Q = (4, 3)</text>
          </g>

          <g transform="translate(260 34)">
            <text x="92" y="0" textAnchor="middle" fontSize="14" fontWeight="700" fill="#166534">Step 2</text>
            <text x="92" y="20" textAnchor="middle" fontSize="13" fontWeight="700" fill="#111827">15 km toward P</text>
            <text x="92" y="44" textAnchor="middle" fontSize="12" fontWeight="700" fill="#475569">P to Q is 3-4-5, so 15 = 3 x 5</text>
            <circle cx="150" cy="78" r="4" fill="#475569" />
            <text x="166" y="82" fontSize="14" fontWeight="700" fill="#111827">Q</text>
            <line x1="150" y1="78" x2="36" y2="162" stroke="#475569" strokeWidth="2" markerEnd={`url(#${fatimaArrowId})`} />
            <circle cx="36" cy="162" r="4" fill="#475569" />
            <text x="22" y="184" textAnchor="middle" fontSize="14" fontWeight="700" fill="#111827">B</text>
            <path d="M150 96 L36 96 L36 162" fill="none" stroke="#94a3b8" strokeWidth="1.6" strokeDasharray="5 5" />
            <text x="92" y="88" textAnchor="middle" fontSize="14" fontWeight="700" fill="#111827">12 km W</text>
            <text x="16" y="130" textAnchor="middle" fontSize="14" fontWeight="700" fill="#111827">9 km S</text>
            <text x="92" y="204" textAnchor="middle" fontSize="13" fontWeight="700" fill="#166534">B = (-8, -6)</text>
          </g>

          <g transform="translate(520 34)">
            <text x="82" y="0" textAnchor="middle" fontSize="14" fontWeight="700" fill="#166534">Step 3</text>
            <text x="82" y="20" textAnchor="middle" fontSize="13" fontWeight="700" fill="#111827">Go north, then return to P</text>
            <circle cx="34" cy="162" r="4" fill="#475569" />
            <text x="18" y="184" textAnchor="middle" fontSize="14" fontWeight="700" fill="#111827">B</text>
            <line x1="34" y1="162" x2="34" y2="96" stroke="#475569" strokeWidth="2" markerEnd={`url(#${fatimaArrowId})`} />
            <text x="70" y="132" textAnchor="middle" fontSize="14" fontWeight="700" fill="#111827">6 km N</text>
            <circle cx="34" cy="96" r="4" fill="#475569" />
            <text x="34" y="82" textAnchor="middle" fontSize="14" fontWeight="700" fill="#111827">Final</text>
            <circle cx="150" cy="96" r="4" fill="#475569" />
            <text x="150" y="82" textAnchor="middle" fontSize="14" fontWeight="700" fill="#111827">P</text>
            <line x1="34" y1="96" x2="150" y2="96" stroke="#166534" strokeWidth="2.4" markerEnd={`url(#${fatimaGreenArrowId})`} />
            <text x="92" y="82" textAnchor="middle" fontSize="14" fontWeight="700" fill="#166534">8 km East</text>
            <text x="82" y="204" textAnchor="middle" fontSize="13" fontWeight="700" fill="#166534">Answer: 8 km East</text>
          </g>
        </svg>
      </div>
    );
  }

  if (diagram.type === "note") {
    return (
      <div className="grid h-44 place-items-center rounded-lg bg-white p-4 text-center ring-1 ring-blue-100 dark:bg-slate-950/45 dark:ring-blue-500/20">
        <p className="text-sm font-black leading-6 text-slate-800 dark:text-slate-100">{diagram.text}</p>
      </div>
    );
  }

  const points = diagram.points || [];
  if (!points.length) return null;

  const uniqueX = [...new Set(points.map(point => point.x))].sort((a, b) => a - b);
  const uniqueY = [...new Set(points.map(point => point.y))].sort((a, b) => b - a);
  const axisX = 32;
  const pathLeft = 166;
  const pathRight = 326;
  const pathTop = 18;
  const pathBottom = 124;
  const toX = x => {
    if (uniqueX.length === 1) return (pathLeft + pathRight) / 2;
    const index = uniqueX.indexOf(x);
    return pathLeft + (index * (pathRight - pathLeft)) / (uniqueX.length - 1);
  };
  const toY = y => {
    if (uniqueY.length === 1) return (pathTop + pathBottom) / 2;
    const index = uniqueY.indexOf(y);
    return pathTop + (index * (pathBottom - pathTop)) / (uniqueY.length - 1);
  };
  const start = points[0];
  const end = points[points.length - 1];
  const moveArrowId = `${diagramId}-move-arrow`;
  const netArrowId = `${diagramId}-net-arrow`;
  const segmentLabel = (from, to) => {
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const parts = [];
    const unit = diagram.unit ? ` ${diagram.unit}` : "";
    if (dx) parts.push(`${Math.abs(dx)}${unit} ${dx > 0 ? "East" : "West"}`);
    if (dy) parts.push(`${Math.abs(dy)}${unit} ${dy > 0 ? "North" : "South"}`);
    return parts.join(" + ");
  };
  const segments = diagram.segments
    ? diagram.segments.map((segment, index) => ({
      from: points[segment.from],
      to: points[segment.to],
      index,
      label: segment.label || segmentLabel(points[segment.from], points[segment.to])
    }))
    : points.slice(1).map((point, index) => ({
      from: points[index],
      to: point,
      index,
      label: segmentLabel(points[index], point)
    }));
  const netFrom = diagram.net ? points[diagram.net.from] : start;
  const netTo = diagram.net ? points[diagram.net.to] : end;
  const showNetResult = diagram.net || (!diagram.segments && netFrom.x !== netTo.x && netFrom.y !== netTo.y);
  const netY = diagram.net?.y !== undefined ? toY(diagram.net.y) : null;
  const branchLabels = diagram.branchLabels || [];
  const shortLabel = label => label
    .replace(/^\d+:\s*/, "")
    .replace("North", "N")
    .replace("South", "S")
    .replace("East", "E")
    .replace("West", "W");
  const pointLabel = (point, index) => {
    if (!point.label || point.label === "Start" || point.label === "End" || point.label === "Class" || /\d/.test(point.label)) return "";
    if (diagram.showPointLabels) return point.label;
    if (index === 0 || index === points.length - 1) return point.label;
    return "";
  };
  const stepPanels = diagram.stepPanels ? segments.map((segment, index) => [segment, index]) : null;

  if (stepPanels) {
    const panelWidth = 112;
    const panelHeight = 62;
    const panelStartX = 68;
    const panelStartY = 48;
    const panelGapX = 112;
    const panelGapY = 66;
    const panelRows = Math.ceil(stepPanels.length / 3);
    const panelSvgHeight = Math.max(205, 58 + panelRows * panelGapY);
    return (
      <div className="rounded-lg bg-white p-2 ring-1 ring-blue-100 dark:bg-slate-950/45 dark:ring-blue-500/20">
        <svg className="h-64 w-full" viewBox={`0 0 360 ${panelSvgHeight}`} role="img" aria-label="Step by step movement solution diagram">
          <defs>
            <marker id={moveArrowId} markerHeight="4" markerWidth="4" orient="auto" refX="3.7" refY="2">
              <path d="M0 0 L4 2 L0 4 Z" fill="#475569" />
            </marker>
          </defs>
          <rect x="4" y="4" width="352" height={panelSvgHeight - 8} rx="6" fill="#ffffff" />
          {stepPanels.map(([segment, index]) => {
            const col = index % 3;
            const row = Math.floor(index / 3);
            const originX = panelStartX + col * panelGapX;
            const originY = panelStartY + row * panelGapY;
            const dx = segment.to.x - segment.from.x;
            const dy = segment.to.y - segment.from.y;
            const arrowLength = dx && dy ? 52 : 46;
            const x2 = dx === 0 ? 0 : (dx > 0 ? arrowLength : -arrowLength);
            const y2 = dy === 0 ? 0 : (dy > 0 ? -arrowLength : arrowLength);
            const labelX = x2 / 2 + (dx === 0 ? 20 : 0);
            const labelY = y2 / 2 + (dy === 0 ? -10 : 5);
            return (
              <g key={`panel-${segment.index}`} transform={`translate(${originX} ${originY})`}>
                <text x="0" y="-34" textAnchor="middle" fontSize="12" fontWeight="700" fill="#166534">Step {index + 1}</text>
                <circle cx="0" cy="0" r="3" fill="#475569" />
                <line x1="0" y1="0" x2={x2} y2={y2} stroke="#475569" strokeWidth="1.8" strokeLinecap="round" markerEnd={`url(#${moveArrowId})`} />
                <circle cx={x2} cy={y2} r="3" fill="#475569" />
                <text x={labelX} y={labelY} textAnchor="middle" fontSize="13" fontWeight="700" fill="#111827" paintOrder="stroke" stroke="#ffffff" strokeWidth="4">
                  {shortLabel(segment.label.replace(/^\d+:\s*/, ""))}
                </text>
              </g>
            );
          })}
          {diagram.result ? (
            <text x="180" y={panelSvgHeight - 14} textAnchor="middle" fontSize="13" fontWeight="700" fill="#166534" paintOrder="stroke" stroke="#ffffff" strokeWidth="4">{diagram.result}</text>
          ) : null}
        </svg>
      </div>
    );
  }

  return (
    <div className="rounded-lg bg-white p-2 ring-1 ring-blue-100 dark:bg-slate-950/45 dark:ring-blue-500/20">
      <svg className="h-40 w-full" viewBox="0 0 360 158" role="img" aria-label="Step by step movement path solution diagram">
        <defs>
          <marker id={moveArrowId} markerHeight="4" markerWidth="4" orient="auto" refX="3.7" refY="2">
            <path d="M0 0 L4 2 L0 4 Z" fill="#475569" />
          </marker>
          <marker id={netArrowId} markerHeight="8" markerWidth="8" orient="auto" refX="7" refY="4">
            <path d="M0 0 L8 4 L0 8 Z" fill="#166534" />
          </marker>
        </defs>
        <rect x="4" y="4" width="352" height="150" rx="6" fill="#ffffff" />
        <g transform={`translate(${axisX} 40)`}>
          <line x1="0" y1="28" x2="58" y2="28" stroke="#475569" strokeWidth="1.1" markerEnd={`url(#${moveArrowId})`} />
          <line x1="29" y1="56" x2="29" y2="0" stroke="#475569" strokeWidth="1.1" markerEnd={`url(#${moveArrowId})`} />
          <text x="29" y="-6" textAnchor="middle" fontSize="11" fontWeight="700" fill="#111827">N</text>
          <text x="29" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill="#111827">S</text>
          <text x="-9" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="#111827">W</text>
          <text x="72" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="#111827">E</text>
        </g>
        {segments.map(segment => {
          const dx = segment.to.x - segment.from.x;
          const dy = segment.to.y - segment.from.y;
          const sameAxisSegments = segments.filter(item => (
            dx === 0
              ? item.from.x === segment.from.x && item.to.x === segment.to.x
              : item.from.y === segment.from.y && item.to.y === segment.to.y
          ));
          const laneIndex = sameAxisSegments.findIndex(item => item.index === segment.index);
          const reverseOverlap = segments.some(item => (
            item.index !== segment.index
            && item.from.x === segment.to.x
            && item.from.y === segment.to.y
            && item.to.x === segment.from.x
            && item.to.y === segment.from.y
          ));
          const needsLane = reverseOverlap || sameAxisSegments.length > 1;
          const lane = needsLane ? (laneIndex % 2 === 0 ? -7 : 7) : 0;
          const side = sameAxisSegments.length > 1 ? (laneIndex % 2 === 0 ? -1 : 1) : 1;
          const xOffset = dx === 0 ? lane : 0;
          const yOffset = dy === 0 ? lane : 0;
          const labelX = (toX(segment.from.x) + toX(segment.to.x)) / 2 + xOffset + (dx === 0 ? 20 * side : 0);
          const labelY = (toY(segment.from.y) + toY(segment.to.y)) / 2 + yOffset + (dy === 0 ? -10 * side : 5);
          return (
            <g key={`${segment.from.x}-${segment.from.y}-${segment.to.x}-${segment.to.y}-${segment.index}`}>
              <line
                x1={toX(segment.from.x) + xOffset}
                y1={toY(segment.from.y) + yOffset}
                x2={toX(segment.to.x) + xOffset}
                y2={toY(segment.to.y) + yOffset}
                stroke="#475569"
                strokeWidth="1.7"
                strokeLinecap="round"
                markerEnd={`url(#${moveArrowId})`}
              />
              {segment.label ? (
                <text x={labelX} y={labelY} textAnchor="middle" fontSize="13" fontWeight="700" fill="#111827" paintOrder="stroke" stroke="#ffffff" strokeWidth="4">
                  {shortLabel(segment.label)}
                </text>
              ) : null}
            </g>
          );
        })}
        {showNetResult ? (
          <line
            x1={toX(netFrom.x)}
            y1={netY ?? toY(netFrom.y)}
            x2={toX(netTo.x)}
            y2={netY ?? toY(netTo.y)}
            stroke="#166534"
            strokeWidth="2"
            strokeDasharray="6 5"
            markerEnd={`url(#${netArrowId})`}
          />
        ) : null}
        {points.map((point, index) => {
          const pointX = toX(point.x);
          const pointY = toY(point.y);
          const label = pointLabel(point, index);
          if (!label) return <circle key={`${point.x}-${point.y}-${index}`} cx={pointX} cy={pointY} r="2.8" fill="#475569" />;
          const labelX = pointX + (pointX > 300 ? -22 : 22);
          const labelY = pointY + (pointY < 34 ? 20 : -10);
          return (
            <g key={`${point.x}-${point.y}-${index}`}>
              <circle cx={pointX} cy={pointY} r="3" fill="#475569" />
              <text x={labelX} y={labelY} textAnchor="middle" fontSize={label.length > 3 ? 11 : 13} fontWeight="700" fill="#111827" paintOrder="stroke" stroke="#ffffff" strokeWidth="4">
                {label}
              </text>
            </g>
          );
        })}
        {branchLabels.map(label => (
          <text
            key={`${label.text}-${label.at}`}
            x={toX(points[label.at].x) + (label.dx || 0)}
            y={toY(points[label.at].y) + (label.dy || 0)}
            textAnchor="middle"
            fontSize="13"
            fontWeight="700"
            fill="#111827"
            paintOrder="stroke"
            stroke="#ffffff"
            strokeWidth="4"
          >
            {label.text}
          </text>
        ))}
        {diagram.result ? (
          <text x="233" y="144" textAnchor="middle" fontSize="13" fontWeight="700" fill="#166534" paintOrder="stroke" stroke="#ffffff" strokeWidth="4">{diagram.result}</text>
        ) : null}
      </svg>
    </div>
  );
}

function SolutionText({ children, className = "" }) {
  const text = String(children || "").trim();
  const lines = text.split(/\n+/).map(line => line.trim()).filter(Boolean);
  const isNumbered = lines.length > 1 && lines.every(line => /^\d+\.\s+/.test(line));

  if (isNumbered) {
    return (
      <ol className={`${className} list-decimal space-y-1 pl-5`}>
        {lines.map(line => (
          <li key={line}>{line.replace(/^\d+\.\s+/, "")}</li>
        ))}
      </ol>
    );
  }

  return <p className={className}>{children}</p>;
}

const topCourseTags = [
  { label: "Quantitative Aptitude", section: "Quantitative Aptitude" },
  { label: "Reasoning", section: "Reasoning Ability" },
  { label: "Verbal", section: "Verbal Ability" },
  { label: "Interview Prep", target: "interview-prep" },
  { label: "Technical", target: "technical-subjects" },
  { label: "Company PYQ/Mock", target: "company-prep" }
];

const technicalSubjects = [
  {
    title: "Programming Languages",
    icon: Network,
    text: "C, C++, Java, Python, DSA basics, OOP, debugging, and coding interview fundamentals.",
    chips: ["C/C++", "Java", "Python", "DSA"]
  },
  {
    title: "Full Stack Development",
    icon: MonitorCheck,
    text: "Frontend, backend, REST APIs, authentication, databases, deployment, and project walkthroughs.",
    chips: ["React", "Node.js", "APIs", "MongoDB"]
  },
  {
    title: "AI/ML & Data Science",
    icon: Brain,
    text: "Statistics, Python libraries, machine learning basics, model evaluation, SQL, and analytics cases.",
    chips: ["ML Basics", "Pandas", "SQL", "Projects"]
  },
  {
    title: "Cloud & Cyber Security",
    icon: ShieldCheck,
    text: "Cloud fundamentals, networking, Linux, IAM basics, web security, and practical security awareness.",
    chips: ["Cloud", "Linux", "Networks", "Security"]
  }
];

const interviewPrepSubjects = [
  "Quantitative aptitude interview discussion",
  "Logical reasoning explanation rounds",
  "Verbal communication and HR screening",
  "Programming fundamentals viva",
  "Project and full-stack interview questions",
  "Cloud, cyber security, AI/ML, and data science basics"
];

const mockMetrics = [
  ["Quant", "82%", "from-cyan-400 to-blue-500"],
  ["Reason", "75%", "from-emerald-400 to-teal-500"],
  ["Verbal", "68%", "from-fuchsia-400 to-rose-500"],
  ["Speed", "42s", "from-amber-300 to-orange-500"]
];

const performanceMetrics = [
  {
    icon: Trophy,
    label: "Leaderboard",
    value: "Top 10",
    text: "Track your standing against active candidates and push toward the top rank zone.",
    color: "from-amber-300 to-orange-500",
    iconBg: "bg-amber-100 text-amber-700 dark:bg-amber-300/15 dark:text-amber-200"
  },
  {
    icon: Percent,
    label: "Accuracy",
    value: "92%",
    text: "Measure correct attempts by section to see where precision is improving or slipping.",
    color: "from-emerald-300 to-teal-500",
    iconBg: "bg-emerald-100 text-emerald-700 dark:bg-emerald-300/15 dark:text-emerald-200"
  },
  {
    icon: Medal,
    label: "National Rank",
    value: "#248",
    text: "Compare your aptitude score with a broader candidate pool for placement readiness.",
    color: "from-sky-300 to-blue-500",
    iconBg: "bg-sky-100 text-sky-700 dark:bg-sky-300/15 dark:text-sky-200"
  },
  {
    icon: Award,
    label: "Percentile",
    value: "96.4",
    text: "Understand how your performance places you above other test takers.",
    color: "from-violet-300 to-fuchsia-500",
    iconBg: "bg-violet-100 text-violet-700 dark:bg-violet-300/15 dark:text-violet-200"
  },
  {
    icon: Gauge,
    label: "Speed Index",
    value: "42s",
    text: "Review average solving time so you can balance speed with careful selection.",
    color: "from-rose-300 to-red-500",
    iconBg: "bg-rose-100 text-rose-700 dark:bg-rose-300/15 dark:text-rose-200"
  },
  {
    icon: TrendingUp,
    label: "Growth Trend",
    value: "+18%",
    text: "Watch your score movement across attempts and identify consistent improvement.",
    color: "from-cyan-300 to-emerald-500",
    iconBg: "bg-cyan-100 text-cyan-700 dark:bg-cyan-300/15 dark:text-cyan-200"
  }
];

const prepTabs = [
  {
    label: "Placement-Training Prep Guide",
    icon: ListChecks,
    headline: "Structured placement-training roadmap",
    text: "Follow a practical preparation plan for campus aptitude, company mocks, revision checkpoints, and placement readiness targets.",
    bullets: ["Module-wise preparation plan", "Revision checkpoints", "Interview-round readiness"],
    stats: [
      ["80+ hrs", "Prep plan"],
      ["Daily", "Targets"],
      ["Smart", "Roadmap"]
    ],
    accent: "from-amber-300 to-orange-500"
  },
  {
    label: "Chapterwise Test",
    icon: BookOpen,
    headline: "Topic-wise aptitude preparation",
    text: "Practice the exact sections used in placement rounds with clean topic paths, difficulty levels, and focused revision.",
    bullets: ["Quant formulas and shortcuts", "Logical reasoning pattern drills", "Verbal ability grammar and comprehension"],
    stats: [
      ["120+", "Practice sets"],
      ["3", "Core sections"],
      ["Easy-Medium-Hard", "Difficulty ladder"]
    ],
    accent: "from-cyan-400 to-blue-500"
  },
  {
    label: "Module Wise Test",
    icon: BookMarked,
    headline: "Module-wise practice and revision",
    text: "Move through complete aptitude modules with structured topic coverage, module tests, target accuracy, and readiness checks.",
    bullets: ["Quant module tests", "Reasoning module tests", "Verbal module tests"],
    stats: [
      ["16", "Modules"],
      ["Mixed", "Topic tests"],
      ["Targeted", "Revision"]
    ],
    accent: "from-blue-500 to-cyan-500"
  },
  {
    label: "Full Mock Test",
    icon: FileText,
    headline: "Placement-style mock assessments",
    text: "Attempt timed mock tests inspired by placement screening, campus assessments, and company aptitude rounds.",
    bullets: ["Full-length mock tests", "Section-wise attempts", "Timed test environment"],
    stats: [
      ["60 min", "Exam mode"],
      ["Instant", "Submission report"],
      ["Ranked", "Leaderboard"]
    ],
    accent: "from-emerald-400 to-teal-500"
  },
  {
    label: "Get All India Rank",
    icon: BarChart3,
    headline: "Know your placement readiness",
    text: "Review accuracy, percentile, national rank, time per question, and growth trend after every test.",
    bullets: ["Accuracy and attempt analysis", "Percentile and rank insight", "Weak-topic detection"],
    stats: [
      ["92%", "Accuracy"],
      ["96.4", "Percentile"],
      ["#248", "National rank"]
    ],
    accent: "from-violet-400 to-fuchsia-500"
  },
  {
    label: "Our Services",
    icon: BriefcaseBusiness,
    headline: "Placement preparation services",
    text: "Use focused services for aptitude practice, mock-test readiness, analytics, and company-specific placement preparation.",
    bullets: ["Aptitude test practice", "Company mock preparation", "Performance analytics"],
    stats: [
      ["3", "Core sections"],
      ["Live", "Rank pulse"],
      ["100%", "Review"]
    ],
    accent: "from-cyan-400 to-emerald-500"
  }
];

const tcsNqtBrief = {
  company: "TCS",
  title: "What is TCS NQT 2026?",
  cognitiveMarks: "81-83 Qs",
  cognitiveDuration: "190 mins",
  sections: [
    { name: "Foundation Section", focus: "Numerical Ability, Verbal Ability, and Reasoning Ability with timed MCQ/non-MCQ practice" },
    { name: "Advanced Section", focus: "Advanced Quantitative Ability, Advanced Reasoning Ability, and role-focused coding" },
    { name: "TCS iON Cognitive", focus: "Ability-test score built around numerical, reasoning, and verbal competencies" }
  ],
  officialNotes: [
    "TCS iON describes NQT as an ability test for numerical, reasoning, and verbal skills.",
    "The 2026 TCS NQT pattern is organized into Foundation plus Advanced sections.",
    "The current syllabus page notes no negative marking and a non-adaptive test pattern."
  ],
  topics: ["Number System", "Percentages", "Ratio and Proportion", "Data Interpretation", "Grammar", "Reading Comprehension", "Series", "Arrangements", "Advanced Coding"]
};

const tcsNqtImportantNotes = [
  "There will be no negative marking.",
  "TCS NQT is non adaptive this year.",
  "Calculator and rough paper will be available on your desktop screen.",
  "You are not allowed to move your eyes down while giving the examination."
];

const tcsNqtApplicationUrl = "https://www.tcsion.com/hub/national-qualifier-test/";

const tcsNqtApplyInfo = {
  title: "How To Apply for TCS NQT 2026",
  text: "Choose Buy Now or Activate Now, log in or sign up, enter personal/contact and assessment details, complete payment or licence activation, then check email for hall ticket.",
  details: [
    "Open the TCS iON NQT page and choose the active registration or activation option.",
    "Create an account or log in with existing credentials.",
    "Fill personal, academic, contact, and assessment details carefully.",
    "Complete payment or licence activation, submit the form, and track confirmation or hall-ticket updates from email/dashboard."
  ]
};

const tcsNqtMoreInfo = [
  {
    title: "TCS NQT Hiring Process 2026",
    text: "Online written test, then interview rounds. The process includes Technical, HR, and Managerial discussion areas after the assessment shortlist.",
    details: [
      "Step 1: Attend the online written assessment based on the active TCS NQT pattern.",
      "Step 2: Shortlisted candidates move to interview rounds after the assessment result.",
      "Step 3: Interview discussion can include technical skills, projects, HR fit, and managerial questions.",
      "Role mapping depends on performance: Ninja is linked with Foundation readiness, while Digital/Prime require stronger Advanced performance."
    ]
  },
  {
    title: "TCS NQT Eligibility Criteria 2026",
    text: "TCS iON lists pre-final/final-year UG, PG, and Diploma students, 2021-2027 pass-outs, and freshers with up to 2 years experience.",
    details: [
      "Students from any stream or degree can register when they match the active test rules.",
      "Pre-final and final-year students are included on the official TCS iON page.",
      "Students passing between 2021 and 2027 who are looking for jobs are listed as eligible.",
      "Working professionals with up to 2 years of experience are also listed."
    ]
  },
  {
    title: "TCS NQT Salary 2026",
    text: "TCS roles are separated by package band: Ninja at the base fresher band, Digital around the 7 LPA range, and Prime around the 9 LPA range.",
    details: [
      "Ninja is the base fresher role band and is generally listed around 3.36 LPA for UG candidates.",
      "Digital is a higher package role and is generally listed around the 7 LPA range.",
      "Prime is the top fresher band and is generally listed around the 9 LPA range for UG candidates.",
      "Final salary can vary by qualification, role mapping, drive rules, and official offer details."
    ]
  }
];

const tcsNqtPatternSections = [
  {
    title: "Part A: Foundation Section (75 minutes)",
    note: "All candidates must complete this section.",
    rows: [
      {
        section: "Verbal Ability",
        questions: "25",
        time: "25 mins",
        focus: "Grammar, vocabulary, reading comprehension, error spotting, sentence completion."
      },
      {
        section: "Reasoning Ability",
        questions: "20",
        time: "25 mins",
        focus: "Blood relations, seating arrangement, coding-decoding, syllogism, data sufficiency."
      },
      {
        section: "Numerical Ability",
        questions: "20",
        time: "25 mins",
        focus: "Number system, percentages, profit and loss, time and work, speed, distance and time."
      }
    ]
  },
  {
    title: "Part B: Advanced Section (115 minutes)",
    note: "This section targets candidates looking for higher-tier Digital and Prime offers.",
    rows: [
      {
        section: "Advanced Quantitative & Reasoning",
        questions: "~14-16",
        time: "25 mins (shared)",
        focus: "Advanced level mathematical and analytical concepts; includes Fill in the Blank (FUB) questions with no options."
      },
      {
        section: "Advanced Coding",
        questions: "2",
        time: "90 mins",
        focus: "Write two functional programs in C, C++, Java, Perl, or Python."
      }
    ]
  }
];

const tcsNqtFlow = {
  total: { title: "TCS NQT Test", meta: "190 mins and 81-83 ques" },
  foundation: {
    title: "Foundation Round",
    meta: "75 mins and 65 ques",
    children: [
      { title: "Numerical Ability", meta: "25 mins and 20 ques" },
      { title: "Reasoning Ability", meta: "25 mins and 20 ques" },
      { title: "Verbal Ability", meta: "25 mins and 25 ques" }
    ]
  },
  advanced: {
    title: "Advanced Round",
    meta: "115 mins and 16-18 ques",
    children: [
      { title: "Section 1", meta: "25 mins", detail: "Advanced Quants + Logical", subMeta: "14-16 ques" },
      { title: "Section 2", meta: "90 mins", detail: "Advanced Coding", subMeta: "2 ques" }
    ]
  }
};

const tcsNqtAdditionalInfo = [
  "Total Time allotted for Foundation section is 75 minutes.",
  "Total Time allotted for Advanced section is 115 minutes.",
  "For Advance Coding section specifically you will be given 90 minutes.",
  "No Negative Marking.",
  "Section Switching is not allowed.",
  "Candidates are allowed to revisit already answered questions.",
  "Sub-Section switching is not allowed.",
  "Browser tab shifting is not allowed and the exam will end immediately.",
  "Video and Audio will be monitored by AI for candidates giving the test from home.",
  "One teacher will proctor the exam of over 20 students."
];

const tcsNqtApplySteps = [
  "Open the TCS NQT application link.",
  "Register or log in with your email and mobile number.",
  "Fill academic, personal, and test details carefully.",
  "Submit the form and check your dashboard for exam updates."
];

const tcsNqtReadinessPlan = [
  { label: "Foundation sprint", time: "Day 1-7", text: "Numerical, verbal, and reasoning basics with daily timed sets." },
  { label: "Advanced push", time: "Day 8-16", text: "Advanced aptitude patterns plus coding-style problem practice." },
  { label: "Mock calibration", time: "Day 17-22", text: "Full-length attempts, accuracy review, and speed correction." },
  { label: "Final revision", time: "Day 23+", text: "Formula refresh, weak-topic retests, and exam-behaviour checks." }
];

const infosysBrief = {
  company: "Infosys",
  title: "Infosys Graduate Hiring 2026",
  badge: "Graduate Careers",
  testName: "Infosys Practice Test",
  patternTitle: "Invite-Based Assessment Pattern",
  patternMeta: "Role and drive specific",
  checklistTitle: "Infosys Candidate Notes",
  description: "Infosys graduate hiring is a role-based journey, not one universal test. Candidates apply through Infosys Careers, a campus drive, or programs such as HackWithInfy, then complete the assessments and interviews specified for that opportunity. Selected graduates enter Infosys learning and training pathways before moving into project roles.",
  sections: [
    { name: "Graduate Roles", focus: "Associate, Specialist Programmer, and role-specific graduate opportunities" },
    { name: "Hiring Routes", focus: "Infosys Careers, campus drives, and programs such as HackWithInfy" },
    { name: "Learning After Selection", focus: "Foundation Program and role-focused training before project deployment" }
  ],
  officialNotes: [
    "Infosys graduate opportunities include roles such as Associate and Specialist Programmer.",
    "HackWithInfy is a separate coding competition route that can provide pre-placement interview opportunities.",
    "Assessment and interview stages depend on the active role, program, campus drive, and official invitation."
  ],
  topics: ["Logical Ability", "Quantitative Aptitude", "Verbal Ability", "Pseudo Code", "Puzzle Solving", "English Grammar", "English Writing"]
};

const infosysApplicationUrl = "https://www.infosys.com/careers/graduates.html";

const infosysApplyInfo = {
  title: "Apply Through the Right Route",
  text: "Use Infosys Careers, your verified campus drive, or an official Infosys graduate program.",
  details: [
    "Choose an active graduate role or approved program that matches your eligibility.",
    "Apply through Infosys Careers or the verified link shared by your institution.",
    "Follow the assessment and interview instructions in the official invitation.",
    "Infosys does not charge candidates during the recruitment process."
  ]
};

const infosysMoreInfo = [
  {
    title: "Graduate Hiring Journey",
    text: "The route changes by role and program; official invitations define the required stages.",
    details: [
      "Step 1: Apply for an active graduate role, campus drive, or official Infosys program.",
      "Step 2: Complete the role-specific assessment, coding challenge, or screening stated in the invite.",
      "Step 3: Attend at least one virtual or in-person interview as required by the opportunity.",
      "Step 4: Selected graduates complete onboarding and role-focused learning before project allocation."
    ]
  },
  {
    title: "Graduate Roles and Programs",
    text: "Infosys offers multiple entry routes rather than a single fresher designation.",
    details: [
      "Associate roles support design, development, validation, and production-support work.",
      "Specialist Programmer roles emphasize strong coding and technical problem-solving skills.",
      "HackWithInfy is a coding competition with opportunities including pre-placement interviews.",
      "Role availability and eligibility differ by location, graduation year, and active campaign."
    ]
  },
  {
    title: "Training After Selection",
    text: "Infosys is known for structured graduate learning before and during project work.",
    details: [
      "The Global Education Center hosts Infosys' Foundation Program for graduates.",
      "Training includes technology streams, behavioral competencies, and niche skills.",
      "After training, graduates move into live projects aligned with role and skills.",
      "Continuous learning remains part of the Infosys graduate career experience."
    ]
  }
];

const infosysPatternSections = [
  {
    badge: "Practice reference",
    title: "Infosys Online Test Pattern (120 minutes)",
    note: "Practice reference only. The official invitation for a role or drive is the source of truth.",
    rows: [
      { section: "Logical Ability", questions: "15", time: "25 mins", focus: "Arrangements, puzzles, syllogisms, coding-decoding, number series, data sufficiency, logical deduction." },
      { section: "Quantitative Aptitude", questions: "10", time: "35 mins", focus: "Math fundamentals including percentages, DI, permutation-combination, probability, time-work, profit-loss, and series." },
      { section: "Verbal Ability", questions: "20", time: "20 mins", focus: "Reading comprehension, sentence correction, sentence completion, para jumbles, spotting errors, analogies, fill in the blanks." },
      { section: "Pseudo Code", questions: "5", time: "10 mins", focus: "Loops, operators, conditionals, arrays, functions, recursion, and basic data structures." },
      { section: "Puzzle Solving", questions: "4", time: "10 mins", focus: "Numerical puzzles, pattern-based puzzles, missing values, and mathematical arrangements." },
      { section: "English Grammar", questions: "5", time: "10 mins", focus: "Grammar, sentence structure, vocabulary usage, and error detection." },
      { section: "English Writing", questions: "1", time: "10 mins", focus: "Essay-style writing task. This app represents it with one objective writing-readiness item." }
    ]
  }
];

const infosysFlow = {
  total: { title: "Infosys Graduate Opportunity", meta: "Role, campus drive, or official program" },
  foundation: {
    title: "Apply and Qualify",
    meta: "Opportunity-specific screening",
    children: [
      { title: "Infosys Careers", meta: "Graduate roles" },
      { title: "Campus Drive", meta: "Institution-led route" },
      { title: "HackWithInfy", meta: "Coding competition route" }
    ]
  },
  advanced: {
    title: "Select and Develop",
    meta: "Interview to project readiness",
    children: [
      { title: "Interview", meta: "Virtual or in-person", detail: "Role Fit", subMeta: "Technical and communication" },
      { title: "Graduate Training", meta: "Foundation learning", detail: "Project Allocation", subMeta: "Skills-aligned deployment" }
    ]
  }
};

const infosysAdditionalInfo = [
  "Infosys graduate hiring is role- and program-specific; there is no single universal process for every applicant.",
  "Use only Infosys Careers, official program pages, or verified campus links when applying.",
  "Infosys follows merit-based recruitment and does not charge candidates during the hiring process.",
  "A legitimate Infosys hiring process includes at least one virtual or in-person interview.",
  "HackWithInfy has its own qualifier and finale structure and should not be presented as the standard graduate test.",
  "Associate and Specialist Programmer are distinct graduate roles with different skill expectations.",
  "Selected graduates may complete the Foundation Program and role-focused training before project deployment.",
  "Always follow the role description and latest official invitation for assessment details."
];

const wiproBrief = {
  company: "Wipro",
  title: "Wipro Elite Graduate Hiring 2026",
  badge: "Elite Early Careers",
  testName: "Wipro Elite Practice Test",
  patternTitle: "Wipro Elite/NTH Practice Pattern",
  patternMeta: "128 mins | Aptitude, essay, coding",
  checklistTitle: "Wipro Candidate Notes",
  description: "Wipro graduate hiring is usually presented through Early Careers and Elite/NTH-style opportunities for engineering graduates. The journey focuses on merit-based selection, an online assessment with aptitude, written communication and coding components, followed by interview or business discussion stages and onboarding checks.",
  sections: [
    { name: "Elite Graduate Route", focus: "Engineering graduate hiring through Early Careers and Elite/NTH-style campaigns" },
    { name: "Assessment Mix", focus: "Aptitude, written communication, coding, and role-fit discussion" },
    { name: "Candidate Safeguards", focus: "Merit-based hiring, accommodation support, and recruitment fraud reporting" }
  ],
  officialNotes: [
    "Wipro Careers describes early-career opportunities and asks candidates to apply through official job channels.",
    "Wipro states it follows merit-based hiring and provides reasonable accommodation during recruitment.",
    "Wipro warns candidates to report suspicious job offers and not pay anyone for recruitment."
  ],
  topics: ["Quantitative Ability", "Logical Ability", "Verbal Ability", "Written Communication", "Coding"]
};

const wiproApplicationUrl = "https://careers.wipro.com/graduate/";

const wiproApplyInfo = {
  title: "Apply Through Wipro Careers",
  text: "Use Wipro Careers, official graduate pages, or verified campus links only.",
  details: [
    "Search early-career or graduate openings on the Wipro careers site.",
    "Apply only through official Wipro channels or verified campus placement links.",
    "Follow the assessment, interview, and document instructions in the official invitation.",
    "Report suspicious offers to Wipro's recruitment helpdesk instead of paying or sharing sensitive details."
  ]
};

const wiproMoreInfo = [
  {
    title: "Wipro Hiring Process",
    text: "The common Elite/NTH-style route uses assessment stages before interview or business discussion.",
    details: [
      "Step 1: Apply for an eligible Wipro graduate or campus opportunity.",
      "Step 2: Complete the online assessment, usually covering aptitude, written communication, and coding.",
      "Step 3: Shortlisted candidates move to interview, business discussion, and onboarding checks.",
      "Step 4: Final status depends on role, documentation, background verification, and business requirements."
    ]
  },
  {
    title: "What Wipro Tests",
    text: "Wipro's fresher screening usually evaluates communication, problem solving, and coding readiness.",
    details: [
      "Aptitude combines quantitative ability, logical reasoning, and verbal ability.",
      "Written communication commonly uses essay-style writing to check clarity and structure.",
      "Coding rounds test implementation basics, arrays, strings, loops, and edge cases.",
      "Some role-specific or campus drives may alter the assessment platform or section order."
    ]
  },
  {
    title: "Official Candidate Safety",
    text: "Wipro publishes clear recruitment-safety guidance for applicants.",
    details: [
      "Wipro says it is an equal opportunity employer and follows merit-based selection.",
      "Reasonable accommodation is provided to applicants including persons with disabilities.",
      "Suspicious job offers should be reported to helpdesk.recruitment@wipro.com.",
      "Candidates should not send resumes to the fraud-reporting mailbox because it is not monitored for applications."
    ]
  }
];

const wiproPatternSections = [
  {
    badge: "Assessment",
    title: "Online Assessment",
    note: "Elite/NTH-style practice reference. Your official invite can override duration, platform, or section mix.",
    rows: [
      { section: "Quantitative Ability", questions: "16", time: "16 mins", focus: "Percentages, averages, ratios, time-work, profit-loss, speed, number basics." },
      { section: "Logical Ability", questions: "14", time: "18 mins", focus: "Series, coding-decoding, arrangements, blood relations, direction sense, syllogisms." },
      { section: "Verbal Ability", questions: "22", time: "14 mins", focus: "Grammar, vocabulary, sentence correction, reading comprehension, fill in the blanks." },
      { section: "Written Communication", questions: "1", time: "20 mins", focus: "Essay clarity, structure, grammar, and concise argument building." },
      { section: "Coding", questions: "2", time: "60 mins", focus: "Basic DSA, arrays, strings, loops, functions, and input-output handling." }
    ]
  }
];

const wiproFlow = {
  total: { title: "Wipro Elite Graduate Route", meta: "Apply, assess, discuss, onboard" },
  foundation: {
    title: "Online Assessment",
    meta: "Aptitude + communication + coding",
    children: [
      { title: "Aptitude", meta: "Quant, reasoning, verbal" },
      { title: "Written Communication", meta: "Essay-style task" },
      { title: "Coding", meta: "Two programming problems" }
    ]
  },
  advanced: {
    title: "Selection Follow-up",
    meta: "Discussion and onboarding checks",
    children: [
      { title: "Business Discussion", meta: "Role and communication", detail: "Technical Fit", subMeta: "Projects, basics, problem solving" },
      { title: "Offer Steps", meta: "LOI and verification", detail: "Onboarding", subMeta: "Business and documentation checks" }
    ]
  }
};

const wiproAdditionalInfo = [
  "Wipro page content is not copied from TCS; it follows Wipro Early Careers and Elite/NTH-style hiring context.",
  "The practice pattern includes aptitude, written communication, and coding because Wipro fresher drives commonly use this mix.",
  "Official Wipro invitations can change the platform, duration, eligibility, or role-specific assessment flow.",
  "Wipro Careers emphasizes meritocracy, inclusion, and reasonable accommodation in recruitment.",
  "Wipro warns candidates against suspicious job offers and provides helpdesk.recruitment@wipro.com for reporting.",
  "Use the Wipro careers site or verified campus links; do not rely on unofficial payment or placement claims.",
  "The app's Wipro PYQs are practice-pattern questions, not leaked exam material.",
  "For interviews, prepare projects, programming basics, communication, and role-fit discussion."
];

const accentureBrief = {
  company: "Accenture",
  title: "Accenture Fresher Hiring 2026",
  badge: "ASE and Advanced ASE",
  testName: "Accenture Practice Test",
  patternTitle: "Accenture Assessment Practice Pattern",
  patternMeta: "135 mins | Cognitive, technical, coding",
  checklistTitle: "Accenture Candidate Notes",
  description: "Accenture fresher hiring is a staged selection journey rather than a single aptitude card. Candidates typically move through application screening, cognitive and technical assessment, coding, communication assessment, and interview discussions for ASE or Advanced ASE-style roles. The exact sequence depends on the role, campus drive, and recruiter instructions.",
  sections: [
    { name: "Cognitive and Technical Gate", focus: "English, critical reasoning, abstract reasoning, and technical MCQs" },
    { name: "Coding and Communication", focus: "Programming problems plus spoken/communication assessment where applicable" },
    { name: "Interview and Offer Checks", focus: "Technical/HR discussion, application status, and offer verification through Accenture Careers" }
  ],
  officialNotes: [
    "Accenture Careers states the technical assessment is only one part of the overall process and does not replace interviews.",
    "Accenture tells candidates to verify real offers through the Accenture Careers portal.",
    "Accenture says it will never ask for payment for equipment, training, or processing fees."
  ],
  topics: ["English Ability", "Critical Reasoning", "Abstract Reasoning", "Technical Assessment", "Coding"]
};

const accentureApplicationUrl = "https://www.accenture.com/us-en/careers/explore-careers/area-of-interest/journey-to-accenture";

const accentureApplyInfo = {
  title: "Apply and Verify Through Accenture",
  text: "Use Accenture Careers and verify any offer directly in the candidate portal.",
  details: [
    "Apply for the relevant student, graduate, ASE, or technology role through Accenture Careers or a verified campus drive.",
    "Complete the online assessment stages required for that role or campaign.",
    "Attend interview discussions because assessments do not replace interviews.",
    "Verify offers in the Accenture Careers portal and do not pay processing, training, or equipment fees."
  ]
};

const accentureMoreInfo = [
  {
    title: "Accenture Hiring Process",
    text: "A staged process with assessment gates and interviews.",
    details: [
      "Step 1: Apply or register through an official Accenture/campus route.",
      "Step 2: Complete cognitive and technical assessment stages.",
      "Step 3: Complete coding and communication assessments when required.",
      "Step 4: Attend technical and HR interviews before offer and onboarding checks."
    ]
  },
  {
    title: "Assessment Focus",
    text: "Accenture combines cognitive, technical, coding, and communication signals.",
    details: [
      "Cognitive sections include English ability, critical reasoning/problem solving, and abstract reasoning.",
      "Technical sections can include pseudocode, CS fundamentals, networking, cloud, security, DBMS, and MS Office concepts.",
      "Coding commonly uses two programming problems with implementation and edge-case handling.",
      "Communication assessment may use structured spoken-English tasks depending on the drive."
    ]
  },
  {
    title: "Eligibility Criteria",
    text: "Eligibility is role and drive specific; always follow the official Accenture invite.",
    details: [
      "For common ASE/Advanced ASE fresher drives, prep sources commonly list 60% or equivalent CGPA throughout academics.",
      "Candidates are usually expected to have no active backlogs at the time of application or joining.",
      "Eligible branches, graduation year, education gaps, and work-experience limits can vary by campus or off-campus campaign.",
      "Final eligibility is determined only by the role description and Accenture Careers/campus communication."
    ]
  },
  {
    title: "Offer Safety",
    text: "Accenture publishes clear offer-verification and payment warnings.",
    details: [
      "Log in directly to Accenture Careers to confirm whether an offer is visible under application status.",
      "Accenture will not ask for money for equipment, training, or processing fees.",
      "Recruiters provide role-specific timing because process turnaround varies by business area.",
      "If a HackerRank AI assistant is allowed, Accenture says it will be visible inside the assessment platform."
    ]
  }
];

const accenturePatternSections = [
  {
    badge: "Cognitive",
    title: "Cognitive Ability",
    note: "Practice reference for Accenture-style English, reasoning, and abstract-reasoning assessment.",
    rows: [
      {
        section: "Cognitive Assessment",
        questions: "50",
        time: "50 mins",
        focus: "English Ability (17), Critical Reasoning and Problem Solving (18), Abstract Reasoning (15)."
      }
    ]
  },
  {
    badge: "Technical and Coding",
    title: "Technical Assessment and Coding",
    note: "Technical/coding stage reference; exact platform and section order can vary by role or drive.",
    rows: [
      { section: "Technical Assessment", questions: "40", time: "40 mins", focus: "Pseudocode, fundamentals, DBMS, OS, networking, cloud, security, data structures, and SQL." },
      { section: "Coding", questions: "2", time: "45 mins", focus: "Arrays, strings, loops, functions, input-output handling, and edge cases." }
    ]
  }
];

const accentureAdditionalInfo = [
  "Accenture page content is not based on the TCS NQT template; it follows Accenture's staged hiring journey.",
  "The practice test includes cognitive, technical, and coding stages because these are common Accenture fresher gates.",
  "Communication assessment is shown in the journey content, but the quiz engine focuses on objective/coding practice.",
  "Official Accenture instructions can change the assessment sequence, venue, platform, or role-specific requirements.",
  "Eligibility criteria can change by role or campaign; treat 60% aggregate/no active backlog as a common fresher-drive reference, not a universal guarantee.",
  "Accenture says technical assessment is one part of hiring and does not replace interviews.",
  "Verify real offers through the Accenture Careers portal.",
  "Accenture will never ask for payment for equipment, training, or processing fees.",
  "Prepare English communication, reasoning, CS fundamentals, pseudocode, and two-problem coding practice."
];

const cognizantBrief = {
  company: "Cognizant",
  title: "Cognizant GenC Hiring 2026",
  badge: "GenC Campus Route",
  testName: "Cognizant GenC Practice Test",
  patternTitle: "Cognizant GenC Practice Pattern",
  patternMeta: "Drive based | Communication, aptitude, technical",
  checklistTitle: "Cognizant Candidate Notes",
  description: "Cognizant fresher hiring is commonly organized around the GenC program for entry-level talent. Candidates apply through Cognizant Careers, Superset, or a verified campus route, then receive assessment or interview instructions after the application window closes. The verified practice pattern covers a 60-question communication assessment, 80-question aptitude assessment, technical cluster assessment, and interview fit.",
  sections: [
    { name: "GenC Entry Route", focus: "Campus and early-career hiring for entry-level technology roles" },
    { name: "Assessment Gates", focus: "Communication, numerical ability, verbal ability, logical reasoning, and technical assessment" },
    { name: "Interview Shortlist", focus: "Technical and HR discussion after assessment shortlisting" }
  ],
  officialNotes: [
    "Cognizant describes GenC as its India entry-level talent program.",
    "Cognizant says assessment/interview communication is sent after the application window closes.",
    "GenC process details can change by role, campus, track, and official invitation."
  ],
  topics: ["Communication Skills", "Numerical Ability", "Logical Reasoning", "Verbal Ability", "Technical Assessment"]
};

const cognizantApplicationUrl = "https://careers.cognizant.com/india-en/pathways-to-cognizant/genc-program/";

const cognizantApplyInfo = {
  title: "Apply Through Cognizant GenC",
  text: "Use Cognizant Careers, Superset, or verified campus links only.",
  details: [
    "Apply to the active GenC or campus opportunity through an official route.",
    "Use the same primary email ID carefully because assessment updates are sent there.",
    "Wait for Cognizant or campus communication after the application window closes.",
    "Follow the exact track, platform, and assessment schedule mentioned in the official invite."
  ]
};

const cognizantMoreInfo = [
  {
    title: "Cognizant GenC Process",
    text: "A staged process for entry-level talent.",
    details: [
      "Step 1: Register through Cognizant Careers, Superset, or campus placement route.",
      "Step 2: Complete communication and aptitude assessment stages as instructed.",
      "Step 3: Complete technical assessment when shortlisted for the relevant GenC track.",
      "Step 4: Attend technical and HR interview discussion before final status updates."
    ]
  },
  {
    title: "Assessment Focus",
    text: "Cognizant checks communication, reasoning, and technical basics.",
    details: [
      "Communication tasks can include written and spoken English checks.",
      "Aptitude includes numerical ability, logical reasoning, and verbal ability sections.",
      "Technical assessment can cover programming fundamentals, DBMS, OOP, SQL, and problem solving.",
      "Track names such as GenC, GenC Pro, or GenC Next may carry different depth expectations."
    ]
  },
  {
    title: "Eligibility Criteria",
    text: "Eligibility depends on the active GenC job posting or campus drive.",
    details: [
      "Common fresher-drive references include engineering or technology graduates from eligible branches.",
      "Percentage or CGPA cutoffs, backlog rules, and batch year are campaign specific.",
      "Some tracks may require stronger coding, CS fundamentals, or project readiness.",
      "The official Cognizant job post and campus invite are the final source of truth."
    ]
  }
];

const cognizantPatternSections = [
  {
    badge: "GenC Gates",
    title: "Assessment and Interview Flow",
    note: "Practice reference only. Cognizant can change stages by GenC track, campus, and role.",
    rows: [
      { section: "Communication Assessment", questions: "60", time: "58 mins", focus: "Written and spoken English, pronunciation, grammar, fluency, and clarity." },
      { section: "Numerical Ability", questions: "25", time: "35 mins", focus: "Percentages, ratios, averages, time-work, profit-loss, and arithmetic reasoning." },
      { section: "Logical Reasoning", questions: "35", time: "45 mins", focus: "Series, arrangements, coding-decoding, syllogisms, puzzles, and analytical reasoning." },
      { section: "Verbal Ability", questions: "20", time: "20 mins", focus: "Grammar, vocabulary, sentence correction, comprehension, and verbal reasoning." },
      { section: "Technical Assessment", questions: "3 tasks", time: "105-120 mins", focus: "Cluster-based coding, query debugging, programming basics, OOP, DBMS, SQL, and CS fundamentals." },
      { section: "Technical + HR Interview", questions: "discussion", time: "scheduled", focus: "Projects, fundamentals, communication, location flexibility, and role fit." }
    ]
  }
];

const cognizantFlow = {
  total: { title: "Cognizant GenC Route", meta: "Apply, assess, interview, onboard" },
  foundation: {
    title: "Screening Gates",
    meta: "Communication + aptitude",
    children: [
      { title: "Application", meta: "Careers, Superset, campus" },
      { title: "Communication", meta: "Written/spoken English" },
      { title: "Aptitude", meta: "80 Qs / 100 mins" }
    ]
  },
  advanced: {
    title: "Selection Gates",
    meta: "Technical readiness and fit",
    children: [
      { title: "Technical Assessment", meta: "CS basics", detail: "Interview", subMeta: "Technical and HR" },
      { title: "Offer Steps", meta: "Role allocation", detail: "Onboarding", subMeta: "Documents and joining" }
    ]
  }
};

const cognizantAdditionalInfo = [
  "Cognizant page content follows the GenC entry-level hiring route, not the TCS NQT template.",
  "Assessment and interview instructions are sent through official Cognizant, Superset, or campus communication.",
  "Communication, aptitude, and technical stages can appear in different order by drive.",
  "Eligibility cutoffs, branches, batch year, and backlog rules are campaign specific.",
  "Prepare English communication, aptitude basics, OOP, DBMS, SQL, programming fundamentals, and project explanation.",
  "Treat the app pattern as practice guidance, not leaked or fixed exam material."
];

const capgeminiBrief = {
  company: "Capgemini",
  title: "Capgemini Exceller Hiring 2026",
  badge: "Exceller Graduate Route",
  testName: "Capgemini Practice Test",
  patternTitle: "Capgemini Assessment Practice Pattern",
  patternMeta: "145 mins | Technical, English, games, behavioral, coding",
  checklistTitle: "Capgemini Candidate Notes",
  description: "Capgemini fresher hiring is usually presented through campus or Exceller-style graduate opportunities. Current preparation references describe an online assessment mix of technical MCQs and pseudocode, English communication, game-based cognitive tasks, behavioral or power-skills profiling, coding for higher tracks, and interview stages for Analyst or Senior Analyst-style tracks.",
  sections: [
    { name: "Exceller Route", focus: "Graduate hiring through campus and off-campus opportunities" },
    { name: "Assessment Mix", focus: "Technical MCQs, pseudocode, English communication, game-based cognitive tasks, behavioral profiling, and coding for higher tracks" },
    { name: "Offer Tracks", focus: "Analyst and higher-cutoff Senior Analyst style pathways depending on performance" }
  ],
  officialNotes: [
    "Capgemini graduate hiring stages vary by country, role, campus, and official invitation.",
    "Current prep references list technical MCQs/pseudocode, English communication, game-based aptitude, behavioral profiling/power skills, and coding for higher tracks.",
    "Communication assessment and interview rounds remain important for final selection; higher tracks may add deeper coding or technical evaluation."
  ],
  topics: ["Technical MCQ", "Pseudo Code", "English Communication", "Game-Based Aptitude", "Behavioral Profiling", "Coding"]
};

const capgeminiApplicationUrl = "https://www.capgemini.com/in-en/careers/";

const capgeminiApplyInfo = {
  title: "Apply Through Capgemini Careers",
  text: "Use Capgemini Careers, Exceller links, or verified campus communication.",
  details: [
    "Apply to the active graduate, Analyst, or Exceller opportunity through an official route.",
    "Check the invite for assessment platform, slot, camera/proctoring rules, and allowed documents.",
    "Complete each assessment stage in order because some sections can be elimination gates.",
    "Follow interview and document-verification communication from Capgemini or your placement office."
  ]
};

const capgeminiMoreInfo = [
  {
    title: "Capgemini Hiring Process",
    text: "A multi-stage graduate selection flow.",
    details: [
      "Step 1: Register through Capgemini Careers, Exceller, or campus placement route.",
      "Step 2: Complete technical MCQ/pseudocode, English communication, and game-based cognitive stages.",
      "Step 3: Complete English communication and behavioral or power-skills profiling where required.",
      "Step 4: Attend technical/HR interviews and finish document checks."
    ]
  },
  {
    title: "Assessment Focus",
    text: "Capgemini emphasizes code logic, cognitive agility, communication, workplace fit, and coding readiness for higher tracks.",
    details: [
      "Technical MCQs and pseudocode check tracing, loops, arrays, operators, functions, and logical output.",
      "Game-based tasks check attention, memory, decision speed, and reasoning under constraints.",
      "English communication can include grammar, comprehension, writing, or spoken tasks; behavioral profiling checks work style.",
      "Coding is used for higher package tracks and commonly uses two programming problems."
    ]
  },
  {
    title: "Eligibility Criteria",
    text: "Eligibility changes by campus/off-campus campaign.",
    details: [
      "Common fresher references list eligible engineering, MCA, and related technical graduates for specific drives.",
      "Academic cutoffs, active-backlog rules, and education-gap limits are declared in the job post.",
      "Some tracks distinguish Analyst and Senior Analyst routes by performance and technical depth.",
      "The official Capgemini role page or campus mail overrides any generic prep pattern."
    ]
  }
];

const capgeminiPatternSections = [
  {
    badge: "Assessment",
    title: "Exceller-Style Assessment Flow",
    note: "Practice reference based on current fresher-prep pattern summaries; official invites can change section order.",
    rows: [
      { section: "Technical MCQ + Pseudocode", questions: "40", time: "40-50 mins", focus: "Code tracing, loops, arrays, functions, OOP basics, DBMS, and programming fundamentals." },
      { section: "English Communication", questions: "30", time: "30 mins", focus: "Grammar, comprehension, listening/speaking checks, clarity, and sentence structure." },
      { section: "Game-Based Cognitive Assessment", questions: "game tasks", time: "20-30 mins", focus: "Memory, attention, planning, pattern decisions, and cognitive speed." },
      { section: "Behavioral / PowerSkills", questions: "~100", time: "20-25 mins", focus: "Work style, collaboration, adaptability, and power-skills indicators." },
      { section: "Coding Round", questions: "2", time: "45 mins", focus: "Programming problems for higher-track shortlisting." }
    ]
  }
];

const capgeminiFlow = {
  total: { title: "Capgemini Graduate Route", meta: "Apply, game assessment, technical, interview" },
  foundation: {
    title: "Assessment Gates",
    meta: "Aptitude + cognitive + communication",
    children: [
      { title: "Quantitative", meta: "Aptitude basics" },
      { title: "Game-Based", meta: "Cognitive tasks" },
      { title: "English", meta: "Communication checks" }
    ]
  },
  advanced: {
    title: "Technical Gates",
    meta: "Pseudocode and interviews",
    children: [
      { title: "Pseudocode", meta: "Code logic MCQs", detail: "Technical Round", subMeta: "Projects and CS basics" },
      { title: "HR Discussion", meta: "Role fit", detail: "Offer Track", subMeta: "Analyst/Senior Analyst" }
    ]
  }
};

const capgeminiAdditionalInfo = [
  "Capgemini page content follows Exceller-style graduate hiring context, not a TCS-style aptitude template.",
  "Recent prep references emphasize technical MCQs/pseudocode, English communication, game-based cognitive tasks, behavioral/power-skills profiling, and coding for higher tracks.",
  "Eligibility, branches, batch, backlog rules, and compensation track are decided by the active job post.",
  "Prepare pseudocode tracing, OOP, DBMS, programming basics, English communication, and interview project discussion.",
  "Some Senior Analyst-style or higher tracks may include deeper coding or technical evaluation, so always follow the official invite.",
  "The app pattern is a practice reference and should not be treated as leaked exam material."
];

const deloitteBrief = {
  company: "Deloitte",
  title: "Deloitte US-India Campus Hiring 2026",
  badge: "Campus and Analyst Roles",
  testName: "Deloitte Practice Test",
  patternTitle: "Deloitte Campus Practice Pattern",
  patternMeta: "Role based | Profile, aptitude, interview",
  checklistTitle: "Deloitte Candidate Notes",
  description: "Deloitte US-India campus hiring is role-fit and profile driven, while Deloitte NLA-style practice adds a 67-question assessment reference across quantitative and logical aptitude, English proficiency, technical skills, and coding. Candidates still create a job-specific profile and move through screening, interview scheduling, and function-specific evaluation.",
  sections: [
    { name: "Profile Submission", focus: "Job-specific profile, resume, transcript, and location preference" },
    { name: "Analytical Screening", focus: "Aptitude, reasoning, communication, or role-specific assessment where required" },
    { name: "Interview Evaluation", focus: "Technical, business, case, behavioral, and HR discussion by function" }
  ],
  officialNotes: [
    "Deloitte US-India says campus candidates may be contacted by Deloitte or the placement office for next steps.",
    "Deloitte asks campus hires to keep transcript details ready while applying.",
    "The process is function and role specific, so the job posting and campus communication define the exact rounds."
  ],
  topics: ["Analytical Aptitude", "Logical Reasoning", "Communication Skills", "Technical Assessment"]
};

const deloitteApplicationUrl = "https://www.deloitte.com/ui/en/careers/join-deloitte/recruiting-tips/recruitment-process.html";

const deloitteApplyInfo = {
  title: "Apply Through Deloitte Careers",
  text: "Use Deloitte's job-specific profile system or verified campus placement route.",
  details: [
    "Create or submit a job-specific profile for the relevant Deloitte opportunity.",
    "Keep resume, transcript details, and location preference ready before applying.",
    "Submit only roles that fit your skills because applications are reviewed for specific opportunities.",
    "Watch Deloitte or placement-office communication for interview scheduling and next steps."
  ]
};

const deloitteMoreInfo = [
  {
    title: "Deloitte Hiring Process",
    text: "A profile-led process with role-specific screening.",
    details: [
      "Step 1: Submit a job-specific profile through Deloitte Careers or your campus route.",
      "Step 2: Application is reviewed by recruiting professionals and hiring managers.",
      "Step 3: Shortlisted campus candidates receive next-step or interview scheduling communication.",
      "Step 4: Interviews can include technical, business, case, behavioral, and HR discussions."
    ]
  },
  {
    title: "Assessment Focus",
    text: "Deloitte values analytical thinking and confident communication.",
    details: [
      "Official Deloitte campus guidance highlights analytical thinking, logic, and articulation.",
      "Assessment style depends on function: consulting, technology, audit, risk, tax, or advisory roles can differ.",
      "Practice should include aptitude, reasoning, communication, business judgement, and project explanation.",
      "Some technology roles may include coding or technical fundamentals in addition to interviews."
    ]
  },
  {
    title: "Eligibility Criteria",
    text: "Eligibility is role, campus, and function specific.",
    details: [
      "Campus candidates may need transcript details and role-specific academic information.",
      "Degree branch, graduation year, minimum marks, backlog rules, and location preference depend on the job post.",
      "Deloitte may route candidates through campus placement offices for specific drives.",
      "The official role description and campus instructions are the final eligibility source."
    ]
  }
];

const deloittePatternSections = [
  {
    badge: "Campus Flow",
    title: "Role-Based Screening and Interview Flow",
    note: "Practice reference for Deloitte campus preparation; exact rounds change by function.",
    rows: [
      { section: "Profile and Campus Screening", questions: "application", time: "before test", focus: "Resume, transcript details, location preference, role fit, and recruiter review." },
      { section: "Aptitude and Reasoning", questions: "drive based", time: "30-45 mins", focus: "Analytical aptitude, data interpretation, logical reasoning, and business judgement." },
      { section: "Communication / Business Writing", questions: "drive based", time: "20-30 mins", focus: "Clear articulation, grammar, written responses, and workplace communication." },
      { section: "Technical + Behavioral Interview", questions: "discussion", time: "scheduled", focus: "Projects, role fundamentals, case discussion, HR fit, and confidence with logic." }
    ]
  }
];

const deloitteFlow = {
  total: { title: "Deloitte Campus Route", meta: "Profile, screening, interview, offer" },
  foundation: {
    title: "Application Review",
    meta: "Profile and campus screening",
    children: [
      { title: "Resume", meta: "Plain profile plus attachment" },
      { title: "Transcript", meta: "Campus hire details" },
      { title: "Role Fit", meta: "Function-specific review" }
    ]
  },
  advanced: {
    title: "Selection Rounds",
    meta: "Assessment and interviews",
    children: [
      { title: "Analytical Check", meta: "Aptitude/reasoning", detail: "Technical or Case", subMeta: "Function specific" },
      { title: "Behavioral", meta: "Communication and fit", detail: "Offer Steps", subMeta: "Role and documents" }
    ]
  }
};

const deloitteAdditionalInfo = [
  "Deloitte page content follows its profile-led campus recruitment process, not a fixed TCS-style test template.",
  "Deloitte asks applicants to create a job-specific profile and campus hires may need transcript details.",
  "The exact assessment and interview rounds depend on function, role, campus, and official communication.",
  "Prepare analytical reasoning, business communication, projects, CS basics for technology roles, and behavioral examples.",
  "Apply only through Deloitte Careers or verified campus channels and track communication from Deloitte or placement offices.",
  "The app pattern is a preparation model, not a universal Deloitte exam guarantee."
];

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 }
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 }
  }
};

function getWeightageBadge(topic) {
  const label = topicMeta[topic] || "Medium Weightage";
  const styles = {
    "High Weightage": "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-500/20 dark:bg-rose-500/15 dark:text-rose-200",
    "Medium Weightage": "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-500/20 dark:bg-blue-500/15 dark:text-blue-200",
    "Frequently Asked": "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/20 dark:bg-amber-500/15 dark:text-amber-200"
  };

  return { label, className: styles[label] || styles["Medium Weightage"] };
}

function getPrepGuideTitle(section) {
  const titles = {
    "Quantitative Aptitude": "Quantitative Aptitude Prep Guide",
    "Reasoning Ability": "Reasoning Ability Prep Guide",
    "Verbal Ability": "Verbal Ability Prep Guide"
  };

  return titles[section] || `${section} Prep Guide`;
}

function getAnchorId(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function getConceptLines(value = "") {
  const text = String(value).trim();
  if (!text) return [];

  return text
    .split(/\n+|(?<=[.!?])\s+(?=[A-Z0-9])/g)
    .map(line => line.trim())
    .filter(Boolean);
}

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

const crcTable = Array.from({ length: 256 }, (_, index) => {
  let value = index;
  for (let bit = 0; bit < 8; bit += 1) {
    value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
  }
  return value >>> 0;
});

function crc32(bytes) {
  let crc = 0xffffffff;
  bytes.forEach(byte => {
    crc = crcTable[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  });
  return (crc ^ 0xffffffff) >>> 0;
}

function uint16(value) {
  return [value & 0xff, (value >>> 8) & 0xff];
}

function uint32(value) {
  return [value & 0xff, (value >>> 8) & 0xff, (value >>> 16) & 0xff, (value >>> 24) & 0xff];
}

function createZip(files) {
  const encoder = new TextEncoder();
  const chunks = [];
  const central = [];
  let offset = 0;
  const time = 0;
  const date = 0x5a21;

  files.forEach(file => {
    const nameBytes = encoder.encode(file.name);
    const dataBytes = typeof file.data === "string" ? encoder.encode(file.data) : file.data;
    const crc = crc32(dataBytes);
    const localHeader = new Uint8Array([
      ...uint32(0x04034b50),
      ...uint16(20),
      ...uint16(0),
      ...uint16(0),
      ...uint16(time),
      ...uint16(date),
      ...uint32(crc),
      ...uint32(dataBytes.length),
      ...uint32(dataBytes.length),
      ...uint16(nameBytes.length),
      ...uint16(0)
    ]);

    chunks.push(localHeader, nameBytes, dataBytes);
    central.push({
      nameBytes,
      crc,
      size: dataBytes.length,
      offset
    });
    offset += localHeader.length + nameBytes.length + dataBytes.length;
  });

  const centralStart = offset;
  central.forEach(file => {
    const centralHeader = new Uint8Array([
      ...uint32(0x02014b50),
      ...uint16(20),
      ...uint16(20),
      ...uint16(0),
      ...uint16(0),
      ...uint16(time),
      ...uint16(date),
      ...uint32(file.crc),
      ...uint32(file.size),
      ...uint32(file.size),
      ...uint16(file.nameBytes.length),
      ...uint16(0),
      ...uint16(0),
      ...uint16(0),
      ...uint16(0),
      ...uint32(0),
      ...uint32(file.offset)
    ]);
    chunks.push(centralHeader, file.nameBytes);
    offset += centralHeader.length + file.nameBytes.length;
  });

  const endRecord = new Uint8Array([
    ...uint32(0x06054b50),
    ...uint16(0),
    ...uint16(0),
    ...uint16(central.length),
    ...uint16(central.length),
    ...uint32(offset - centralStart),
    ...uint32(centralStart),
    ...uint16(0)
  ]);
  chunks.push(endRecord);

  return new Blob(chunks, { type: "application/vnd.openxmlformats-officedocument.presentationml.presentation" });
}

export default function LandingPage({ onStart, onAdmin }) {
  const [activePrepTab, setActivePrepTab] = useState(prepTabs[0].label);
  const [selectedStudyPath, setSelectedStudyPath] = useState(studyPaths[0]);
  const [hasOpenedStudyPath, setHasOpenedStudyPath] = useState(false);
  const [selectedGuideSection, setSelectedGuideSection] = useState("Quantitative Aptitude");
  const [selectedTutorialSection, setSelectedTutorialSection] = useState(null);
  const [selectedTutorialTopicKey, setSelectedTutorialTopicKey] = useState("");
  const [isMindMapOpen, setIsMindMapOpen] = useState(false);
  const [selectedCompanyBrief, setSelectedCompanyBrief] = useState(null);
  const [isCompanyPageOpen, setIsCompanyPageOpen] = useState(false);
  const [activeTcsInfoTitle, setActiveTcsInfoTitle] = useState("");
  const [companySearch, setCompanySearch] = useState("");

  useLayoutEffect(() => {
    if (!selectedCompanyBrief) return;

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
  }, [selectedCompanyBrief]);
  const activeTab = prepTabs.find(tab => tab.label === activePrepTab) || prepTabs[0];
  const ActiveTabIcon = activeTab.icon;
  const selectedPathTracks = syllabusRoadmaps.filter(track => track.section === selectedGuideSection);
  const tutorialTrack = syllabusRoadmaps.find(track => track.section === selectedTutorialSection);
  const tutorialTopics = tutorialTrack?.roadmap.flatMap((module, moduleIndex) =>
    module.topics.map((topic, topicIndex) => ({
      key: `${tutorialTrack.section}-${moduleIndex}-${topicIndex}`,
      module,
      moduleIndex,
      topic,
      topicIndex
    }))
  ) || [];
  const selectedTutorialTopic = tutorialTopics.find(item => item.key === selectedTutorialTopicKey) || tutorialTopics[0];
  const selectedTopicContentSection = selectedTutorialSection === "Reasoning Ability"
    ? "Logical Reasoning"
    : selectedTutorialSection;
  const selectedTopicContent = selectedTutorialSection && selectedTutorialTopic
    ? topicLearningContent[selectedTopicContentSection]?.[selectedTutorialTopic.topic.name]
    : null;
  const hasStepByStepLesson = Boolean(selectedTopicContent?.practiceSets?.length);
  const selectedTopicPracticeSets = selectedTopicContent?.practiceSets?.filter(set => !set.internal) || [];
  const selectedTopicVisuals = selectedTutorialTopic
    ? topicVisuals[selectedTutorialTopic.topic.name] || []
    : [];
  const companyCardMetrics = useMemo(() => {
    const availableQuestions = getQuestionBank();

    return companyPyqTests.map(companyTest => {
      const displayInfo = companyPrep.find(item => item.company === companyTest.company) || {};
      const questions = getCompanyQuestionSet(availableQuestions, companyTest);

      return {
        ...companyTest,
        overview: companyTest.overview || displayInfo.overview,
        topics: companyTest.sections.map(section => {
          if (section === "Quantitative") return "Quant";
          if (section === "Logical Reasoning") return "Reasoning";
          return section;
        }),
        questionCount: questions.length,
        countLabel: companyTest.countLabel || "Questions",
        displayCount: companyTest.displayCount || questions.length,
        displayCountLabel: companyTest.displayCountLabel || companyTest.countLabel || "Questions",
        duration: companyTest.durationLabel || `${companyTest.durationMinutes} mins`
      };
    });
  }, []);
  const companyCategoryGroups = useMemo(() => {
    const searchText = companySearch.trim().toLowerCase();
    const categoryMeta = [
      { name: "Mass Recruiter", short: "Campus", accent: "from-orange-500 to-amber-400", text: "Aptitude, communication, coding, technical screens, and interview readiness." },
      { name: "Product Based", short: "Product", accent: "from-blue-500 to-emerald-400", text: "DSA, coding clarity, CS fundamentals, system thinking, and project depth." },
      { name: "Startup / New-Age Product", short: "Startup", accent: "from-violet-500 to-cyan-400", text: "Fast product loops: coding, backend depth, design thinking, and ownership." }
    ];

    return categoryMeta.map(category => ({
      ...category,
      companies: companyCardMetrics.filter(company => {
        const isInCategory = (company.category || "Mass Recruiter") === category.name;
        if (!isInCategory) return false;
        if (!searchText) return true;
        return [
          company.company,
          company.category,
          company.overview,
          ...(company.topics || [])
        ].join(" ").toLowerCase().includes(searchText);
      })
    })).filter(category => category.companies.length);
  }, [companyCardMetrics, companySearch]);
  const buildGeneratedCompanyBrief = company => ({
    ...company,
    isGeneratedCompanyBrief: true,
    title: `${company.company} Hiring Practice`,
    badge: company.category || "Company Practice",
    testName: `${company.company} Practice Test`,
    patternTitle: `${company.company} Practice Pattern`,
    patternMeta: company.duration,
    checklistTitle: `${company.company} Candidate Notes`,
    description: company.overview,
    sections: (company.rows || []).filter(row => row.questions !== "discussion").slice(0, 4).map(row => ({
      name: row.label,
      focus: `${row.questions} ${company.countLabel.toLowerCase()} | ${row.duration}`
    })),
    officialNotes: [
      `${company.company} hiring stages are role and drive specific.`,
      "This practice set uses company-shaped preparation content, not leaked exam material.",
      "Use the official job post, recruiter mail, or campus communication as the final source of truth."
    ],
    topics: company.topics
  });

  const openStudyPath = path => {
    setSelectedStudyPath(path);
    setSelectedGuideSection("Quantitative Aptitude");
    setHasOpenedStudyPath(true);

    window.requestAnimationFrame(() => {
      document.getElementById("study-path-detail")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const openStudyPathGuide = (path, sectionName) => {
    setSelectedStudyPath(path);
    setSelectedGuideSection(sectionName);
    setHasOpenedStudyPath(true);

    window.setTimeout(() => {
      const guideTarget = document.getElementById(`path-guide-${sectionName.toLowerCase().replaceAll(" ", "-")}`);
      const detailTarget = document.getElementById("study-path-detail");
      (guideTarget || detailTarget)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 140);
  };

  const openPrepTab = label => {
    setIsCompanyPageOpen(false);
    setActivePrepTab(label);
    const targetId = {
      "Placement-Training Prep Guide": "study-paths",
      "Chapterwise Test": "prep-feature-panel",
      "Module Wise Test": "quant-roadmap",
      "Full Mock Test": "prep-feature-panel",
      "Get All India Rank": "performance-metrics",
      "Our Services": "our-services"
    }[label] || "prep-feature-panel";

    window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const openSubjectTopics = sectionName => {
    const track = syllabusRoadmaps.find(item => item.section === sectionName);
    const firstTopic = track?.roadmap[0]?.topics[0];
    setIsCompanyPageOpen(false);
    setSelectedTutorialSection(sectionName);
    setSelectedGuideSection(sectionName);
    setSelectedTutorialTopicKey(firstTopic ? `${sectionName}-0-0` : "");

    window.requestAnimationFrame(() => {
      document.getElementById("subject-topics")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const openCompanyPage = () => {
    setSelectedTutorialSection(null);
    setSelectedTutorialTopicKey("");
    setIsCompanyPageOpen(true);
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    });
  };

  const openMindMap = () => {
    setIsMindMapOpen(true);
    window.setTimeout(() => {
      document.getElementById("topic-mind-map")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  const downloadTopicPdf = () => {
    if (!selectedTutorialTopic || !selectedTopicContent) return;

    const title = selectedTutorialTopic.topic.name;
    const moduleTitle = `${selectedTutorialTopic.module.module} | ${selectedTutorialTopic.module.title}`;
    const practiceSetsHtml = selectedTopicPracticeSets.map(set => `
      <section>
        <h2>${escapeHtml(set.title)}</h2>
        ${(set.simpleConceptSteps || set.conceptSteps || []).length ? `
          <h3>Core Method</h3>
          <ul>${(set.simpleConceptSteps || set.conceptSteps).flatMap(step => getConceptLines(step)).map(step => `<li>${escapeHtml(step)}</li>`).join("")}</ul>
        ` : ""}
        ${set.solved?.length ? `
          <h3>Solved Practice Problems</h3>
          ${set.solved.map((item, index) => `
            <div class="problem">
              <p><strong>Solved ${index + 1}:</strong> ${escapeHtml(item.question)}</p>
              <p>${escapeHtml(item.solution)}</p>
              <p class="answer"><strong>Answer:</strong> ${escapeHtml(item.answer)}</p>
            </div>
          `).join("")}
        ` : ""}
      </section>
    `).join("") || "";

    const html = `
      <!doctype html>
      <html>
        <head>
          <title>${escapeHtml(title)} Notes</title>
          <style>
            @page { margin: 18mm; }
            body { color: #0f172a; font-family: Arial, sans-serif; line-height: 1.55; }
            h1 { font-size: 34px; margin: 8px 0 4px; }
            h2 { border-top: 1px solid #dbe4ee; font-size: 22px; margin-top: 28px; padding-top: 18px; }
            h3 { color: #047857; font-size: 13px; letter-spacing: 0.08em; margin-top: 14px; text-transform: uppercase; }
            .module { color: #059669; font-size: 13px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; }
            .meta { color: #475569; font-size: 13px; font-weight: 700; margin: 10px 0 24px; }
            ul { margin: 8px 0 14px 20px; padding: 0; }
            li { margin-bottom: 7px; }
            .problem { background: #f8fafc; border: 1px solid #dbe4ee; border-radius: 10px; margin: 10px 0; padding: 12px 14px; }
            .answer { color: #047857; }
          </style>
        </head>
        <body>
          <p class="module">${escapeHtml(moduleTitle)}</p>
          <h1>${escapeHtml(title)}</h1>
          <p class="meta">${selectedTutorialTopic.topic.hours} hrs | ${escapeHtml(getWeightageBadge(title).label)} | ${escapeHtml(selectedTutorialTopic.module.difficulty)}</p>
          ${practiceSetsHtml}
        </body>
      </html>
    `;

    const printWindow = window.open("", "_blank");
    if (printWindow) {
      printWindow.document.open();
      printWindow.document.write(html);
      printWindow.document.close();
      printWindow.focus();
      window.setTimeout(() => {
        printWindow.print();
      }, 350);
      return;
    }

    const iframe = document.createElement("iframe");
    iframe.style.position = "fixed";
    iframe.style.right = "0";
    iframe.style.bottom = "0";
    iframe.style.width = "0";
    iframe.style.height = "0";
    iframe.style.border = "0";
    document.body.appendChild(iframe);
    const iframeWindow = iframe.contentWindow;
    if (!iframeWindow) {
      iframe.remove();
      return;
    }
    iframeWindow.document.open();
    iframeWindow.document.write(html);
    iframeWindow.document.close();
    window.setTimeout(() => {
      iframeWindow.focus();
      iframeWindow.print();
      iframe.remove();
    }, 350);
  };

  const downloadTopicPpt = () => {
    if (!selectedTutorialTopic || !selectedTopicContent) return;

    const title = selectedTutorialTopic.topic.name;
    const moduleTitle = `${selectedTutorialTopic.module.module} | ${selectedTutorialTopic.module.title}`;
    const fileName = `${title.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}-notes.pptx`;
    const sets = selectedTopicPracticeSets;
    const xmlText = value => escapeHtml(value).replaceAll("\n", " ");
    const paragraphXml = (text, size = 2200, color = "0f172a", bold = false) => `
      <a:p>
        <a:r>
          <a:rPr lang="en-US" sz="${size}"${bold ? ' b="1"' : ""}>
            <a:solidFill><a:srgbClr val="${color}"/></a:solidFill>
          </a:rPr>
          <a:t>${xmlText(text)}</a:t>
        </a:r>
      </a:p>`;
    const textBox = (id, x, y, cx, cy, paragraphs, fill = "FFFFFF", stroke = "D9E6F2") => `
      <p:sp>
        <p:nvSpPr><p:cNvPr id="${id}" name="Text ${id}"/><p:cNvSpPr txBox="1"/><p:nvPr/></p:nvSpPr>
        <p:spPr>
          <a:xfrm><a:off x="${x}" y="${y}"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm>
          <a:prstGeom prst="roundRect"><a:avLst/></a:prstGeom>
          <a:solidFill><a:srgbClr val="${fill}"/></a:solidFill>
          <a:ln w="12700"><a:solidFill><a:srgbClr val="${stroke}"/></a:solidFill></a:ln>
        </p:spPr>
        <p:txBody><a:bodyPr wrap="square" lIns="140000" tIns="100000" rIns="140000" bIns="100000"/><a:lstStyle/>${paragraphs.join("")}</p:txBody>
      </p:sp>`;
    const slideXml = shapes => `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
      <p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
        <p:cSld><p:bg><p:bgPr><a:solidFill><a:srgbClr val="F4FBF8"/></a:solidFill><a:effectLst/></p:bgPr></p:bg><p:spTree>
          <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
          <p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
          ${shapes}
        </p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr>
      </p:sld>`;
    const coverSlide = slideXml(`
      ${textBox(2, 760000, 850000, 10600000, 4700000, [
        paragraphXml(moduleTitle.toUpperCase(), 1700, "059669", true),
        paragraphXml(title, 4600, "020617", true),
        paragraphXml(`${selectedTutorialTopic.topic.hours} hrs | ${getWeightageBadge(title).label} | ${selectedTutorialTopic.module.difficulty}`, 2100, "475569", true)
      ], "FFFFFF", "A7F3D0")}
    `);
    const contentSlides = sets.flatMap((set, index) => {
      const conceptSteps = (set.simpleConceptSteps || set.conceptSteps || []).flatMap(step => getConceptLines(step)).slice(0, 6);
      const solvedItems = set.solved || [];
      const conceptSlide = slideXml(`
        ${textBox(2, 520000, 320000, 11100000, 900000, [
          paragraphXml(`SUBTOPIC ${index + 1}`, 1500, "059669", true),
          paragraphXml(set.title, 3000, "020617", true)
        ], "FFFFFF", "A7F3D0")}
        ${textBox(3, 520000, 1450000, 11100000, 4700000, [
          paragraphXml("Core Method", 1700, "047857", true),
          ...conceptSteps.map(step => paragraphXml(`• ${step}`, 1450, "334155"))
        ], "ECFDF5", "A7F3D0")}
      `);

      const solvedSlides = solvedItems.map((item, solvedIndex) => slideXml(`
        ${textBox(2, 520000, 280000, 11100000, 720000, [
          paragraphXml(`${set.title} | Solved Question ${solvedIndex + 1}`, 1500, "059669", true),
          paragraphXml(item.question, 2300, "020617", true)
        ], "FFFFFF", "A7F3D0")}
        ${textBox(3, 520000, 1250000, 11100000, 3450000, [
          paragraphXml("Step-by-step solution", 1700, "1D4ED8", true),
          paragraphXml(item.solution, 1550, "334155")
        ], "EFF6FF", "BFDBFE")}
        ${textBox(4, 520000, 5000000, 11100000, 850000, [
          paragraphXml(`Final Answer: ${item.answer}`, 2100, "047857", true)
        ], "ECFDF5", "A7F3D0")}
      `));

      return [conceptSlide, ...solvedSlides];
    });
    const slideCount = contentSlides.length + 1;

    const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
      <Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
        <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
        <Default Extension="xml" ContentType="application/xml"/>
        <Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/>
        <Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/>
        <Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/>
        <Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>
        ${Array.from({ length: slideCount }, (_, index) => `<Override PartName="/ppt/slides/slide${index + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>`).join("")}
      </Types>`;
    const rootRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="ppt/presentation.xml"/></Relationships>`;
    const presentationRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="slideMasters/slideMaster1.xml"/>${Array.from({ length: slideCount }, (_, index) => `<Relationship Id="rId${index + 2}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide${index + 1}.xml"/>`).join("")}<Relationship Id="rId${slideCount + 2}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="theme/theme1.xml"/></Relationships>`;
    const presentation = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><p:presentation xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"><p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst><p:sldIdLst>${Array.from({ length: slideCount }, (_, index) => `<p:sldId id="${256 + index}" r:id="rId${index + 2}"/>`).join("")}</p:sldIdLst><p:sldSz cx="12192000" cy="6858000" type="screen4x3"/><p:notesSz cx="6858000" cy="9144000"/></p:presentation>`;
    const slideLayout = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><p:sldLayout xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" type="blank" preserve="1"><p:cSld name="Blank"><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr></p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sldLayout>`;
    const slideMaster = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><p:sldMaster xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"><p:cSld><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr></p:spTree></p:cSld><p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/><p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/></p:sldLayoutIdLst><p:txStyles><p:titleStyle/><p:bodyStyle/><p:otherStyle/></p:txStyles></p:sldMaster>`;
    const slideMasterRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/></Relationships>`;
    const slideRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/></Relationships>`;
    const theme = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Aptitude Forge"><a:themeElements><a:clrScheme name="Forge"><a:dk1><a:srgbClr val="0F172A"/></a:dk1><a:lt1><a:srgbClr val="FFFFFF"/></a:lt1><a:dk2><a:srgbClr val="334155"/></a:dk2><a:lt2><a:srgbClr val="ECFDF5"/></a:lt2><a:accent1><a:srgbClr val="059669"/></a:accent1><a:accent2><a:srgbClr val="2563EB"/></a:accent2><a:accent3><a:srgbClr val="F59E0B"/></a:accent3><a:accent4><a:srgbClr val="EF4444"/></a:accent4><a:accent5><a:srgbClr val="14B8A6"/></a:accent5><a:accent6><a:srgbClr val="8B5CF6"/></a:accent6><a:hlink><a:srgbClr val="2563EB"/></a:hlink><a:folHlink><a:srgbClr val="8B5CF6"/></a:folHlink></a:clrScheme><a:fontScheme name="Office"><a:majorFont><a:latin typeface="Arial"/></a:majorFont><a:minorFont><a:latin typeface="Arial"/></a:minorFont></a:fontScheme><a:fmtScheme name="Office"><a:fillStyleLst/><a:lnStyleLst/><a:effectStyleLst/><a:bgFillStyleLst/></a:fmtScheme></a:themeElements></a:theme>`;

    const files = [
      { name: "[Content_Types].xml", data: contentTypes },
      { name: "_rels/.rels", data: rootRels },
      { name: "ppt/presentation.xml", data: presentation },
      { name: "ppt/_rels/presentation.xml.rels", data: presentationRels },
      { name: "ppt/slideMasters/slideMaster1.xml", data: slideMaster },
      { name: "ppt/slideMasters/_rels/slideMaster1.xml.rels", data: slideMasterRels },
      { name: "ppt/slideLayouts/slideLayout1.xml", data: slideLayout },
      { name: "ppt/theme/theme1.xml", data: theme },
      { name: "ppt/slides/slide1.xml", data: coverSlide },
      { name: "ppt/slides/_rels/slide1.xml.rels", data: slideRels },
      ...contentSlides.flatMap((slide, index) => [
        { name: `ppt/slides/slide${index + 2}.xml`, data: slide },
        { name: `ppt/slides/_rels/slide${index + 2}.xml.rels`, data: slideRels }
      ])
    ];

    const blob = createZip(files);
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const getTopicNotesText = () => {
    if (!selectedTutorialTopic || !selectedTopicContent) return "";

    const title = selectedTutorialTopic.topic.name;
    const moduleTitle = `${selectedTutorialTopic.module.module} | ${selectedTutorialTopic.module.title}`;
    const lines = [
      `${moduleTitle}`,
      `${title}`,
      `${selectedTutorialTopic.topic.hours} hrs | ${getWeightageBadge(title).label} | ${selectedTutorialTopic.module.difficulty}`,
      "",
      "Use this content in NotebookLM to generate a mind map, summary, flashcards, or study guide.",
      ""
    ];

    selectedTopicPracticeSets.forEach(set => {
      lines.push(set.title);
      lines.push("");

      const conceptSteps = set.simpleConceptSteps || set.conceptSteps || [];
      if (conceptSteps.length) {
        lines.push("Core Method");
        conceptSteps.flatMap(step => getConceptLines(step)).forEach(step => lines.push(`- ${step}`));
        lines.push("");
      }

      if (set.solved?.length) {
        lines.push("Solved Practice Problems");
        set.solved.forEach((item, index) => {
          lines.push(`${index + 1}. ${item.question}`);
          lines.push(`Solution: ${item.solution}`);
          lines.push(`Answer: ${item.answer}`);
          lines.push("");
        });
      }
    });

    return lines.join("\n");
  };

  const copyTextToClipboard = async text => {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return;
    }

    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    textarea.remove();
  };

  const openNotebookLm = async () => {
    const notesText = getTopicNotesText();
    if (!notesText) return;

    try {
      await copyTextToClipboard(notesText);
    } catch {
      const blob = new Blob([notesText], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${selectedTutorialTopic.topic.name.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}-notebooklm-notes.txt`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    }

    window.open("https://notebooklm.google.com/", "_blank");
  };

  const renderCompanyPrepSection = (className = "relative z-10 scroll-mt-36 bg-slate-50 px-4 py-8 dark:bg-slate-950 sm:px-6 lg:scroll-mt-40 lg:px-8") => (
    <section className={className} id="company-prep">
      <div className="mx-auto max-w-7xl">
        <div className="overflow-hidden rounded-lg border border-slate-900 bg-slate-950 shadow-[0_22px_70px_-48px_rgba(15,23,42,0.95)] dark:border-white/10">
          <div className="h-1 bg-gradient-to-r from-orange-500 via-emerald-400 to-blue-500" />
          <div className="px-4 py-3 sm:flex sm:items-center sm:justify-between sm:gap-5">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.18em] text-orange-300">Company preparation</p>
            <h2 className="mt-1 text-xl font-black leading-tight text-white sm:text-2xl">Company PYQ/Mock practice</h2>
          </div>
          <div className="mt-2 flex w-full max-w-md items-center gap-2 rounded-md border border-white/10 bg-white/8 px-2 py-1.5 sm:mt-0">
            <span className="text-[10px] font-black uppercase tracking-wide text-slate-400">Search</span>
            <input
              className="min-w-0 flex-1 bg-transparent text-xs font-bold text-white outline-none placeholder:text-slate-500"
              onChange={event => setCompanySearch(event.target.value)}
              placeholder="company, category, topic"
              type="search"
              value={companySearch}
            />
          </div>
          </div>
        </div>

        <div className="mt-3 grid gap-3">
          {companyCategoryGroups.length === 0 ? (
          <div className="rounded-lg border border-slate-200 bg-white px-4 py-6 text-center text-sm font-bold text-slate-500 dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-300">
            No companies match "{companySearch}".
          </div>
          ) : null}
          {companyCategoryGroups.map(category => (
          <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-[0_18px_48px_-46px_rgba(15,23,42,0.7)] dark:border-white/10 dark:bg-slate-900/70" key={category.name}>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-3 py-2.5 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="flex items-center gap-2.5">
                <span className={`h-8 w-1.5 rounded-full bg-gradient-to-b ${category.accent}`} />
                <div>
                  <p className="text-[9px] font-black uppercase tracking-[0.16em] text-slate-500 dark:text-slate-300">{category.short}</p>
                  <h3 className="text-base font-black text-slate-950 dark:text-white">{category.name}</h3>
                </div>
              </div>
              <p className="max-w-2xl text-xs font-semibold leading-5 text-slate-500 dark:text-slate-400">{category.text}</p>
            </div>
            <motion.div className="grid items-stretch gap-2 p-2.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.16 }} variants={stagger}>
          {category.companies.map(company => (
            <motion.div className="h-full" variants={fadeUp} key={company.company}>
              <Card className="group relative flex h-full flex-col overflow-hidden border-slate-200 bg-[linear-gradient(180deg,#ffffff_0%,#f8fbff_100%)] p-2 shadow-[0_14px_38px_-38px_rgba(15,23,42,0.82)] transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_22px_56px_-42px_rgba(15,23,42,0.72)] dark:border-white/10 dark:bg-slate-900/78">
                <div className={`absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r ${category.accent}`} />
                <div className="pointer-events-none absolute -right-16 -top-20 h-36 w-36 rounded-full bg-blue-500/8 blur-2xl transition group-hover:bg-blue-500/14" />
                <div className="flex items-start justify-between gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-md bg-orange-50 text-orange-700 ring-1 ring-orange-100 transition group-hover:bg-slate-950 group-hover:text-white dark:bg-orange-500/15 dark:text-orange-200 dark:ring-orange-400/10">
                    <BriefcaseBusiness size={13} />
                  </span>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[9px] font-black text-slate-600 dark:bg-white/10 dark:text-slate-300">{company.difficulty}</span>
                </div>
                <h3 className="mt-1.5 text-sm font-black leading-5 text-slate-950 dark:text-white">{company.company}</h3>
                <p className="mt-0.5 line-clamp-2 min-h-8 text-[10.5px] font-semibold leading-4 text-slate-500 dark:text-slate-400">{company.overview}</p>
                <div className="mt-1.5 grid grid-cols-2 gap-1">
                  <div className="rounded-md border border-slate-100 bg-slate-50 px-2 py-1 dark:border-white/10 dark:bg-white/[0.04]">
                    <p className="text-[13px] font-black leading-4 text-slate-950 dark:text-white">{company.displayCount}</p>
                    <p className="mt-0.5 text-[9px] font-black uppercase tracking-wide text-slate-400">{company.displayCountLabel}</p>
                  </div>
                  <div className="rounded-md border border-slate-100 bg-slate-50 px-2 py-1 dark:border-white/10 dark:bg-white/[0.04]">
                    <p className="text-[13px] font-black leading-4 text-slate-950 dark:text-white">{company.duration}</p>
                    <p className="mt-0.5 text-[9px] font-black uppercase tracking-wide text-slate-400">Duration</p>
                  </div>
                </div>
                <div className="mt-1.5 flex flex-wrap gap-1">
                  {company.topics.map(topic => (
                    <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white/90 px-1.5 py-0.5 text-[8.5px] font-black text-slate-600 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] dark:border-white/10 dark:bg-white/10 dark:text-slate-300" key={topic}>
                      <span className={`h-1.5 w-1.5 rounded-full bg-gradient-to-r ${category.accent}`} />
                      {topic}
                    </span>
                  ))}
                </div>
                <div className="mt-auto pt-2">
                  <Button
                    className={`h-7 w-full rounded-md text-xs font-black shadow-none transition ${company.questionCount ? "border-0 bg-slate-950 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200" : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-white/10 dark:text-slate-200 dark:hover:bg-white/15"}`}
                    size="sm"
                    onClick={() => {
                      if (!company.questionCount) {
                        onAdmin();
                        return;
                      }
                      if (company.company === "TCS") {
                        setSelectedCompanyBrief(tcsNqtBrief);
                        return;
                      }
                      if (company.company === "Infosys") {
                        setSelectedCompanyBrief(infosysBrief);
                        return;
                      }
                      if (company.company === "Wipro") {
                        setSelectedCompanyBrief(wiproBrief);
                        return;
                      }
                      if (company.company === "Accenture") {
                        setSelectedCompanyBrief(accentureBrief);
                        return;
                      }
                      if (company.company === "Cognizant") {
                        setSelectedCompanyBrief(cognizantBrief);
                        return;
                      }
                      if (company.company === "Capgemini") {
                        setSelectedCompanyBrief(capgeminiBrief);
                        return;
                      }
                      if (company.company === "Deloitte") {
                        setSelectedCompanyBrief(deloitteBrief);
                        return;
                      }
                      setSelectedCompanyBrief(buildGeneratedCompanyBrief(company));
                    }}
                  >
                    <PlayCircle size={14} /> {company.questionCount ? "Start Test" : "Upload PYQs"}
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
            </motion.div>
          </div>
          ))}
        </div>
      </div>
    </section>
  );

  if (selectedCompanyBrief) {
    const isInfosysBrief = selectedCompanyBrief.company === "Infosys";
    const isWiproBrief = selectedCompanyBrief.company === "Wipro";
    const isAccentureBrief = selectedCompanyBrief.company === "Accenture";
    const isCognizantBrief = selectedCompanyBrief.company === "Cognizant";
    const isCapgeminiBrief = selectedCompanyBrief.company === "Capgemini";
    const isDeloitteBrief = selectedCompanyBrief.company === "Deloitte";
    const isGeneratedCompanyBrief = selectedCompanyBrief.isGeneratedCompanyBrief === true;
    const isDistinctHiringBrief = isCognizantBrief || isCapgeminiBrief || isDeloitteBrief;
    const isJourneyBrief = isWiproBrief;
    const generatedMoreInfo = [
      {
        title: "Hiring Shape",
        text: selectedCompanyBrief.category === "Mass Recruiter" ? "Campus-style aptitude, technical screening, and interview readiness." : "Role-specific engineering evaluation with coding and technical depth.",
        details: selectedCompanyBrief.officialNotes
      },
      {
        title: "Practice Focus",
        text: selectedCompanyBrief.category === "Startup / New-Age Product" ? "Coding speed, backend thinking, ownership, and system decisions." : selectedCompanyBrief.category === "Product Based" ? "DSA, CS fundamentals, design thinking, and project depth." : "Aptitude, communication, technical basics, and HR readiness.",
        details: (selectedCompanyBrief.rows || []).map(row => `${row.label}: ${row.questions} | ${row.duration}`)
      },
      {
        title: "Eligibility Criteria",
        text: "Eligibility is role, batch, and drive specific.",
        details: ["Check the active job description for branch, batch, CGPA, backlog, and location rules.", "Official campus or recruiter communication overrides generic preparation patterns."]
      }
    ];
    const generatedPatternSections = [{
      badge: selectedCompanyBrief.category || "Practice",
      title: selectedCompanyBrief.patternTitle,
      note: "Company-shaped practice content with exact connected counts for this app.",
      rows: (selectedCompanyBrief.rows || []).map(row => ({
        section: row.label,
        questions: row.questions,
        time: row.duration,
        focus: `${row.section}${row.chapter ? ` / ${row.chapter}` : ""}`
      }))
    }];
    const detailMoreInfo = isGeneratedCompanyBrief ? generatedMoreInfo : isInfosysBrief ? infosysMoreInfo : isWiproBrief ? wiproMoreInfo : isAccentureBrief ? accentureMoreInfo : isCognizantBrief ? cognizantMoreInfo : isCapgeminiBrief ? capgeminiMoreInfo : isDeloitteBrief ? deloitteMoreInfo : tcsNqtMoreInfo;
    const detailPatternSections = isGeneratedCompanyBrief ? generatedPatternSections : isInfosysBrief ? infosysPatternSections : isWiproBrief ? wiproPatternSections : isAccentureBrief ? accenturePatternSections : isCognizantBrief ? cognizantPatternSections : isCapgeminiBrief ? capgeminiPatternSections : isDeloitteBrief ? deloittePatternSections : tcsNqtPatternSections;
    const detailFlow = isInfosysBrief ? infosysFlow : isWiproBrief ? wiproFlow : isCognizantBrief ? cognizantFlow : isCapgeminiBrief ? capgeminiFlow : isDeloitteBrief ? deloitteFlow : tcsNqtFlow;
    const detailAdditionalInfo = isGeneratedCompanyBrief ? selectedCompanyBrief.officialNotes : isInfosysBrief ? infosysAdditionalInfo : isWiproBrief ? wiproAdditionalInfo : isAccentureBrief ? accentureAdditionalInfo : isCognizantBrief ? cognizantAdditionalInfo : isCapgeminiBrief ? capgeminiAdditionalInfo : isDeloitteBrief ? deloitteAdditionalInfo : tcsNqtAdditionalInfo;
    const generatedApplyInfo = {
      title: `Apply Through ${selectedCompanyBrief.company} Careers`,
      text: "Use the official careers site, verified recruiter mail, or campus placement route.",
      details: [
        "Check the active job description for role, batch, location, and eligibility rules.",
        "Prepare the practice areas shown on this page before the assessment or interview.",
        "Use official communication for assessment platform, schedule, documents, and next steps."
      ]
    };
    const detailApplyInfo = isGeneratedCompanyBrief ? generatedApplyInfo : isInfosysBrief ? infosysApplyInfo : isWiproBrief ? wiproApplyInfo : isAccentureBrief ? accentureApplyInfo : isCognizantBrief ? cognizantApplyInfo : isCapgeminiBrief ? capgeminiApplyInfo : isDeloitteBrief ? deloitteApplyInfo : tcsNqtApplyInfo;
    const detailApplicationUrl = isGeneratedCompanyBrief ? "https://www.google.com/search?q=" + encodeURIComponent(`${selectedCompanyBrief.company} careers`) : isInfosysBrief ? infosysApplicationUrl : isWiproBrief ? wiproApplicationUrl : isAccentureBrief ? accentureApplicationUrl : isCognizantBrief ? cognizantApplicationUrl : isCapgeminiBrief ? capgeminiApplicationUrl : isDeloitteBrief ? deloitteApplicationUrl : tcsNqtApplicationUrl;
    const detailTestName = selectedCompanyBrief.testName || (isInfosysBrief ? "Infosys Practice Test" : "TCS Mock Test");
    const detailPatternTitle = selectedCompanyBrief.patternTitle || (isInfosysBrief ? "Infosys Overall Pattern" : "TCS NQT Overall Pattern");
    const detailPatternMeta = selectedCompanyBrief.patternMeta || (isInfosysBrief ? "120 mins | 60 Qs" : "190 mins | 81-83 Qs");
    const detailChecklistTitle = selectedCompanyBrief.checklistTitle || "Exam Control Checklist";
    const distinctOverviewTone = isCognizantBrief
      ? {
        label: "GenC Entry Path",
        panel: "border-sky-200 bg-sky-50 dark:border-sky-500/20 dark:bg-sky-500/10",
        pill: "bg-sky-600 text-white",
        text: "text-sky-700 dark:text-sky-200"
      }
      : isCapgeminiBrief
        ? {
          label: "Exceller Assessment Board",
          panel: "border-cyan-200 bg-cyan-50 dark:border-cyan-500/20 dark:bg-cyan-500/10",
          pill: "bg-cyan-600 text-white",
          text: "text-cyan-700 dark:text-cyan-200"
        }
        : isDeloitteBrief
          ? {
            label: "Campus Profile Dossier",
            panel: "border-lime-200 bg-lime-50 dark:border-lime-500/20 dark:bg-lime-500/10",
            pill: "bg-lime-600 text-white",
            text: "text-lime-700 dark:text-lime-200"
          }
          : null;
    const journeySteps = isCognizantBrief ? [
      { title: "GenC Application", text: "Apply through Cognizant Careers, Superset, or a verified campus route." },
      { title: "Communication Gate", text: "Complete written or spoken English checks where required." },
      { title: "Aptitude + Technical", text: "Move through numerical, logical, verbal, and technical assessment stages." },
      { title: "Interview Shortlist", text: "Attend technical and HR discussion after assessment shortlisting." }
    ] : isCapgeminiBrief ? [
      { title: "Official Registration", text: "Apply through Capgemini Careers, Exceller, or campus placement route." },
      { title: "Game-Based Gate", text: "Complete cognitive tasks that check attention, memory, and decisions." },
      { title: "Pseudocode + English", text: "Attempt code-logic MCQs and communication or written-English checks." },
      { title: "Interview Track", text: "Proceed to technical/HR rounds and Analyst or Senior Analyst mapping." }
    ] : isDeloitteBrief ? [
      { title: "Profile Submission", text: "Submit job-specific profile, resume, transcript details, and preferences." },
      { title: "Recruiter Review", text: "Deloitte or campus teams review fit for the specific opportunity." },
      { title: "Analytical Screening", text: "Complete aptitude, communication, or role-specific checks when scheduled." },
      { title: "Interview Evaluation", text: "Attend technical, case, behavioral, or HR discussions by function." }
    ] : [
      { title: "Official Route", text: "Apply through Wipro Careers or a verified campus drive." },
      { title: "Online Assessment", text: "Complete aptitude, written communication, and coding rounds." },
      { title: "Discussion", text: "Shortlisted candidates move to business, technical, or HR discussion." },
      { title: "Onboarding", text: "Offer steps, verification, and joining depend on role and business fit." }
    ];

    return (
      <main className="min-h-screen bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
        <div className="fixed inset-x-0 top-0 z-50 bg-white shadow-[0_10px_32px_-22px_rgba(15,23,42,0.45)]">
          <header className="border-b border-slate-200 px-4 py-2 sm:px-6 lg:px-10">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-5">
              <button className="flex items-center gap-3 text-left" onClick={() => onStart()} type="button">
                <span className="relative grid h-9 w-9 place-items-center rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-700">
                  <Brain className="text-emerald-700" size={19} />
                  <span className="absolute -bottom-1 -right-1 grid h-[18px] w-[18px] place-items-center rounded-md bg-emerald-500 text-white">
                    <Sparkles size={11} />
                  </span>
                </span>
                <span className="whitespace-nowrap text-xl font-black tracking-normal text-slate-950">Aptitude Forge</span>
              </button>

              <nav className="hidden items-center gap-3 overflow-x-auto text-[12px] font-bold text-slate-800 [scrollbar-width:none] md:flex lg:gap-4 [&::-webkit-scrollbar]:hidden">
                {prepTabs.map((item, index) => (
                  <button
                    className={`whitespace-nowrap rounded px-1 py-1.5 transition hover:bg-slate-100 hover:text-emerald-700 ${activePrepTab === item.label ? "text-emerald-700" : index === 0 ? "text-slate-800" : ""}`}
                    key={item.label}
                    onClick={() => openPrepTab(item.label)}
                    type="button"
                  >
                    {item.label}
                  </button>
                ))}
                <button className="rounded px-1 py-1.5 transition hover:bg-slate-100 hover:text-emerald-700" onClick={onAdmin} type="button">Admin</button>
              </nav>
            </div>
          </header>

          <div className="border-b border-slate-900 bg-[#282a35] shadow-[0_10px_28px_-24px_rgba(0,0,0,0.9)]">
            <div className="overflow-hidden">
              <div className="mx-auto flex min-h-12 max-w-7xl items-stretch overflow-x-auto pl-4 sm:pl-6 lg:pl-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {topCourseTags.map(tag => {
                  const isActive = tag.target === "company-prep";
                  return (
                  <button
                    className={`shrink-0 border-b-4 px-5 py-3 text-[15px] font-black tracking-normal antialiased transition hover:bg-black hover:text-white ${
                      isActive
                        ? "border-emerald-400 bg-[#343746] text-white"
                        : "border-transparent text-white"
                    }`}
                    key={tag.label}
                    onClick={() => {
                      if (tag.section) {
                        openSubjectTopics(tag.section);
                        setSelectedCompanyBrief(null);
                        return;
                      }
                      if (tag.action) {
                        openPrepTab(tag.action);
                        setSelectedCompanyBrief(null);
                        return;
                      }
                      if (tag.target === "company-prep") {
                        setSelectedCompanyBrief(null);
                        openCompanyPage();
                        return;
                      }
                      setSelectedCompanyBrief(null);
                      setTimeout(() => document.getElementById(tag.target)?.scrollIntoView({ behavior: "smooth", block: "start" }), 0);
                    }}
                    type="button"
                  >
                    {tag.label}
                  </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="grid min-h-screen pt-[6.9rem] lg:grid-cols-[14rem_1fr]">
          <aside className="self-start border-r border-slate-200 bg-white/95 backdrop-blur dark:border-white/10 dark:bg-slate-900/92 lg:sticky lg:top-[6.9rem] lg:h-[calc(100vh-6.9rem)]">
            <div className="flex h-full flex-col gap-2 overflow-y-auto px-3 py-3">
              <Button className="h-9 justify-start rounded-md px-2.5 text-xs" size="sm" variant="ghost" onClick={() => setSelectedCompanyBrief(null)}>
                <ArrowRight className="rotate-180" size={16} /> Back
              </Button>

              <Button
                className="h-10 rounded-md px-3 text-xs font-black text-white shadow-none hover:brightness-95"
                style={{ backgroundColor: "#3b82f6", borderColor: "#3b82f6", color: "#ffffff" }}
                variant="secondary"
                onClick={() => onStart({ testType: "Company PYQ", company: selectedCompanyBrief.company })}
              >
                <Zap size={15} /> Start {detailTestName}
              </Button>

              <div>
                <h2 className="text-[11px] font-black uppercase tracking-wide text-slate-500 dark:text-slate-300">More Information</h2>
                <div className="mt-2 grid gap-1.5">
                  {detailMoreInfo.map(item => {
                    const isActive = activeTcsInfoTitle === item.title;

                    return (
                    <button
                      className={`rounded-md border px-2.5 py-2 text-left transition dark:border-white/10 dark:bg-white/5 ${
                        isActive
                          ? "border-sky-200 bg-sky-50 dark:border-sky-400/30 dark:bg-sky-400/10"
                          : "border-slate-200 bg-white hover:border-sky-200 hover:bg-sky-50"
                      }`}
                      key={item.title}
                      onClick={() => setActiveTcsInfoTitle(isActive ? "" : item.title)}
                      type="button"
                    >
                      <span className="flex items-start justify-between gap-2 text-[11px] font-black leading-4 text-slate-800 dark:text-slate-100">
                        <span>{item.title}</span>
                        <span className="shrink-0 text-[10px] text-sky-600 dark:text-sky-300">{isActive ? "Hide" : "View"}</span>
                      </span>
                      {item.text ? (
                        <span className="mt-1 block text-[10px] font-semibold leading-4 text-slate-500 dark:text-slate-300">{item.text}</span>
                      ) : null}
                      {isActive ? (
                        <span className="mt-2 block border-t border-slate-200 pt-2 dark:border-white/10">
                          {item.details.map(detail => (
                            <span className="mt-1 block text-[10px] font-semibold leading-4 text-slate-600 dark:text-slate-200" key={detail}>
                              {detail}
                            </span>
                          ))}
                        </span>
                      ) : null}
                    </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </aside>

          <section className="min-w-0">
            <div className="mx-auto grid max-w-7xl gap-4 px-4 py-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_14.5rem] lg:px-7">
              <div className="min-w-0">
              <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-slate-900">
                <section className="border-b border-slate-200 bg-white p-4 text-slate-800 dark:border-white/10 dark:bg-slate-900 dark:text-slate-100 sm:p-5">
                  <div className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-white/10 dark:bg-white/[0.035]">
                    <div className="border-b border-slate-200 bg-slate-50 px-4 py-3 dark:border-white/10 dark:bg-white/[0.04]">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-wide text-slate-500 dark:text-slate-300">Overview</p>
                          <h1 className="mt-1 text-lg font-black leading-6 text-slate-950 dark:text-white">{selectedCompanyBrief.title}</h1>
                        </div>
                        <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-black text-slate-600 dark:border-white/10 dark:bg-slate-950/40 dark:text-slate-200">{selectedCompanyBrief.badge || `${selectedCompanyBrief.company} Hiring Test`}</span>
                      </div>
                    </div>
                    <div className="p-4">
                      <p className="max-w-5xl text-sm font-semibold leading-6 text-slate-700 dark:text-slate-200">
                        {selectedCompanyBrief.description || "TCS NQT is a national-level assessment conducted by TCS to shortlist fresh graduates for hiring tracks such as TCS Ninja, Digital, and Prime. The test checks aptitude, reasoning, verbal ability, and role-specific advanced skills through Foundation and Advanced sections."}
                      </p>
                      {isDistinctHiringBrief ? (
                      <div className={`mt-4 rounded-lg border p-3 ${distinctOverviewTone.panel}`}>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className={`text-[10px] font-black uppercase tracking-wide ${distinctOverviewTone.text}`}>{distinctOverviewTone.label}</p>
                          <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-black text-slate-700 ring-1 ring-white/80 dark:bg-slate-950/50 dark:text-slate-200 dark:ring-white/10">{detailPatternMeta}</span>
                        </div>
                        <div className={`mt-3 grid gap-2 ${isDeloitteBrief ? "md:grid-cols-4" : "md:grid-cols-3"}`}>
                          {(isDeloitteBrief
                            ? ["Profile", "Transcript", "Screening", "Interview"].map((name, index) => ({ name, focus: ["Resume and job-specific application", "Campus academic details", "Recruiter and hiring-manager review", "Technical, case, behavioral, or HR discussion"][index] }))
                            : selectedCompanyBrief.sections
                          ).map((item, index) => (
                            <div className="rounded-md border border-white/80 bg-white px-3 py-2 dark:border-white/10 dark:bg-slate-950/45" key={item.name}>
                              <span className={`inline-grid h-6 w-6 place-items-center rounded text-[10px] font-black ${distinctOverviewTone.pill}`}>{index + 1}</span>
                              <p className="mt-2 text-sm font-black text-slate-950 dark:text-white">{item.name}</p>
                              <p className="mt-1 text-[11px] font-semibold leading-4 text-slate-600 dark:text-slate-300">{item.focus}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                      ) : (
                      <div className="mt-4 grid gap-2 sm:grid-cols-2">
                        {selectedCompanyBrief.sections.slice(0, 2).map((item, index) => (
                          <div className="flex items-center gap-3 rounded-md border border-slate-200 bg-slate-50 px-3 py-2.5 dark:border-white/10 dark:bg-slate-950/30" key={item.name}>
                            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-white text-[11px] font-black text-slate-500 ring-1 ring-slate-200 dark:bg-white/10 dark:text-slate-200 dark:ring-white/10">{index + 1}</span>
                            <div>
                              <p className="text-[10px] font-black uppercase tracking-wide text-slate-400">{selectedCompanyBrief.company}</p>
                              <p className="mt-0.5 text-sm font-black text-slate-800 dark:text-slate-100">{item.name}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                      )}
                    </div>
                  </div>
                </section>

                {isAccentureBrief ? (
                <div className="grid gap-3 p-3">
                  <section className="overflow-hidden rounded-lg border border-purple-200 bg-white dark:border-purple-500/20 dark:bg-slate-900">
                    <div className="bg-purple-50 px-3 py-3 dark:bg-purple-500/10">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-wide text-purple-700 dark:text-purple-200">Accenture Selection Gates</p>
                          <h2 className="mt-0.5 text-lg font-black text-slate-950 dark:text-white">Application to Offer Verification</h2>
                          <p className="mt-1 max-w-4xl text-xs font-semibold leading-5 text-slate-600 dark:text-slate-300">Accenture hiring is organized as gates for eligibility, cognitive fit, technical readiness, coding, communication, and interview alignment.</p>
                        </div>
                        <span className="rounded-full bg-white px-3 py-1 text-xs font-black text-purple-700 ring-1 ring-purple-200 dark:bg-slate-950/60 dark:text-purple-200 dark:ring-purple-500/25">ASE / Advanced ASE</span>
                      </div>
                    </div>
                    <div className="grid gap-0 md:grid-cols-6">
                      {[
                        { title: "Apply", text: "Official careers or campus route" },
                        { title: "Cognitive", text: "English, reasoning, abstract" },
                        { title: "Technical", text: "Pseudocode and CS basics" },
                        { title: "Coding", text: "Two programming problems" },
                        { title: "Communication", text: "Spoken-English screening" },
                        { title: "Interview", text: "Technical, HR, offer checks" }
                      ].map((gate, index) => (
                        <div className="border-t border-slate-200 bg-white p-2.5 dark:border-white/10 dark:bg-slate-900 md:border-r md:last:border-r-0" key={gate.title}>
                          <div className="flex items-center gap-2">
                            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-purple-600 text-[10px] font-black text-white">{index + 1}</span>
                            <h3 className="text-xs font-black text-slate-950 dark:text-white">{gate.title}</h3>
                          </div>
                          <p className="mt-1 text-[11px] font-semibold leading-4 text-slate-600 dark:text-slate-300">{gate.text}</p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="grid gap-3 lg:grid-cols-[1.1fr_0.9fr]">
                    <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-white/10 dark:bg-slate-900">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-wide text-slate-500 dark:text-slate-300">Assessment Matrix</p>
                          <h2 className="mt-0.5 text-base font-black text-slate-950 dark:text-white">{detailPatternTitle}</h2>
                        </div>
                        <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-black text-purple-700 dark:bg-purple-500/10 dark:text-purple-200">{detailPatternMeta}</span>
                      </div>
                      <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200 dark:border-white/10">
                        <table className="w-full min-w-[42rem] border-collapse text-left text-xs">
                          <thead className="bg-slate-100 text-[11px] font-black uppercase tracking-wide text-slate-500 dark:bg-white/[0.06] dark:text-slate-300">
                            <tr>
                              <th className="px-3 py-2">Gate</th>
                              <th className="px-3 py-2">Questions</th>
                              <th className="px-3 py-2">Time</th>
                              <th className="px-3 py-2">What It Checks</th>
                            </tr>
                          </thead>
                          <tbody>
                            {detailPatternSections.flatMap(section => section.rows).map(row => (
                              <tr className="border-t border-slate-200 dark:border-white/10" key={row.section}>
                                <td className="px-3 py-2.5 font-black text-slate-950 dark:text-white">{row.section}</td>
                                <td className="px-3 py-2.5 font-bold text-slate-600 dark:text-slate-300">{row.questions}</td>
                                <td className="px-3 py-2.5 font-bold text-slate-600 dark:text-slate-300">{row.time}</td>
                                <td className="px-3 py-2.5 font-semibold leading-5 text-slate-600 dark:text-slate-300">{row.focus}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    <div className="grid gap-3">
                      {accentureMoreInfo.map(item => (
                        <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-white/10 dark:bg-slate-900" key={item.title}>
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <h3 className="text-sm font-black text-slate-950 dark:text-white">{item.title}</h3>
                              <p className="mt-1 text-[11px] font-semibold leading-4 text-slate-500 dark:text-slate-300">{item.text}</p>
                            </div>
                            <span className="rounded-md bg-purple-50 px-2 py-1 text-[10px] font-black text-purple-700 dark:bg-purple-500/10 dark:text-purple-200">Info</span>
                          </div>
                          <div className="mt-2 grid gap-1.5">
                            {item.details.slice(0, 2).map(detail => (
                              <p className="rounded-md bg-slate-50 px-2.5 py-1.5 text-[11px] font-semibold leading-4 text-slate-600 dark:bg-white/[0.04] dark:text-slate-300" key={detail}>{detail}</p>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="rounded-lg border border-amber-200 bg-amber-50 p-3 dark:border-amber-500/20 dark:bg-amber-500/10">
                    <h2 className="text-sm font-black text-slate-950 dark:text-white">Offer and Eligibility Guardrails</h2>
                    <div className="mt-2 grid gap-1.5 md:grid-cols-2">
                      {accentureAdditionalInfo.slice(4).map(item => (
                        <p className="rounded-md bg-white px-2.5 py-1.5 text-[11px] font-semibold leading-4 text-slate-600 ring-1 ring-amber-100 dark:bg-slate-950/45 dark:text-slate-300 dark:ring-amber-500/20" key={item}>{item}</p>
                      ))}
                    </div>
                  </section>
                </div>
                ) : isGeneratedCompanyBrief ? (
                <div className="grid gap-3 p-3.5">
                  <section className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-white/10 dark:bg-slate-900">
                    <div className={`h-1 bg-gradient-to-r ${selectedCompanyBrief.accent || "from-slate-600 to-blue-500"}`} />
                    <div className="grid gap-3 p-3 lg:grid-cols-[0.85fr_1.15fr]">
                      <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-white/10 dark:bg-slate-950/40">
                        <p className="text-[10px] font-black uppercase tracking-wide text-slate-500 dark:text-slate-300">{selectedCompanyBrief.category}</p>
                        <h2 className="mt-1 text-lg font-black text-slate-950 dark:text-white">
                          {selectedCompanyBrief.category === "Mass Recruiter" ? "Assessment Pipeline" : selectedCompanyBrief.category === "Product Based" ? "Engineering Interview Loop" : "Product Execution Loop"}
                        </h2>
                        <p className="mt-2 text-xs font-semibold leading-5 text-slate-600 dark:text-slate-300">{selectedCompanyBrief.overview}</p>
                        <div className="mt-3 grid grid-cols-2 gap-2">
                          <div className="rounded-md bg-white px-3 py-2 ring-1 ring-slate-200 dark:bg-white/10 dark:ring-white/10">
                            <p className="text-lg font-black text-slate-950 dark:text-white">{selectedCompanyBrief.questionCount}</p>
                            <p className="text-[10px] font-black uppercase text-slate-400">{selectedCompanyBrief.countLabel}</p>
                          </div>
                          <div className="rounded-md bg-white px-3 py-2 ring-1 ring-slate-200 dark:bg-white/10 dark:ring-white/10">
                            <p className="text-lg font-black text-slate-950 dark:text-white">{selectedCompanyBrief.duration}</p>
                            <p className="text-[10px] font-black uppercase text-slate-400">Pattern</p>
                          </div>
                        </div>
                      </div>

                      <div className="grid gap-2 sm:grid-cols-2">
                        {detailPatternSections.flatMap(section => section.rows).map(row => (
                          <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-white/10 dark:bg-slate-950/35" key={row.section}>
                            <div className="flex flex-wrap items-start justify-between gap-2">
                              <h3 className="text-sm font-black text-slate-950 dark:text-white">{row.section}</h3>
                              <div className="flex flex-wrap gap-1.5">
                                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-black text-slate-700 dark:bg-white/10 dark:text-slate-200">{row.questions}</span>
                                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-black text-slate-700 dark:bg-white/10 dark:text-slate-200">{row.time}</span>
                              </div>
                            </div>
                            <p className="mt-2 text-[11px] font-semibold leading-4 text-slate-500 dark:text-slate-300">{row.focus}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </section>

                  <section className="grid items-start gap-3 md:grid-cols-3">
                    {detailMoreInfo.map(item => (
                      <div className="h-fit rounded-lg border border-slate-200 bg-white p-3 dark:border-white/10 dark:bg-slate-900" key={item.title}>
                        <h3 className="text-sm font-black text-slate-950 dark:text-white">{item.title}</h3>
                        <p className="mt-1 text-xs font-semibold leading-5 text-slate-500 dark:text-slate-300">{item.text}</p>
                        <div className="mt-2 grid gap-1.5">
                          {item.details.slice(0, 3).map(detail => (
                            <p className="rounded-md bg-slate-50 px-2.5 py-1.5 text-[11px] font-semibold leading-4 text-slate-600 dark:bg-white/[0.04] dark:text-slate-300" key={detail}>{detail}</p>
                          ))}
                        </div>
                      </div>
                    ))}
                  </section>
                </div>
                ) : isDistinctHiringBrief ? (
                <div className="grid gap-3 p-3.5">
                  {isCognizantBrief ? (
                  <>
                    <section className="overflow-hidden rounded-lg border border-sky-200 bg-white dark:border-sky-500/20 dark:bg-slate-900">
                      <div className="border-b border-sky-100 bg-sky-50 px-4 py-3 dark:border-sky-500/20 dark:bg-sky-500/10">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <p className="text-[10px] font-black uppercase tracking-wide text-sky-700 dark:text-sky-200">GenC Candidate Pipeline</p>
                            <h2 className="mt-1 text-lg font-black text-slate-950 dark:text-white">Application, Screening, Assessment, Interview</h2>
                          </div>
                          <span className="rounded-full bg-white px-3 py-1 text-xs font-black text-sky-700 ring-1 ring-sky-200 dark:bg-slate-950/60 dark:text-sky-200 dark:ring-sky-500/25">Superset / Campus</span>
                        </div>
                      </div>
                      <div className="grid md:grid-cols-5">
                        {[
                          { title: "Apply", text: "Campus, Superset, or careers route" },
                          { title: "Screen", text: "Role-fit and eligibility review" },
                          { title: "Assess", text: "Communication, aptitude, technical" },
                          { title: "Interview", text: "Virtual or in-person team discussion" },
                          { title: "Result", text: "Mail, Superset, or placement officer" }
                        ].map((step, index) => (
                          <div className="border-t border-slate-200 p-3 dark:border-white/10 md:border-r md:last:border-r-0" key={step.title}>
                            <span className="text-[10px] font-black uppercase text-sky-600 dark:text-sky-300">Step {index + 1}</span>
                            <h3 className="mt-1 text-sm font-black text-slate-950 dark:text-white">{step.title}</h3>
                            <p className="mt-1 text-xs font-semibold leading-5 text-slate-600 dark:text-slate-300">{step.text}</p>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section className="grid items-start gap-3 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
                      <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-white/10 dark:bg-slate-900">
                        <p className="text-[10px] font-black uppercase tracking-wide text-slate-500 dark:text-slate-300">Assessment Snapshot</p>
                        <div className="mt-3 grid gap-2 sm:grid-cols-2">
                          {detailPatternSections.flatMap(section => section.rows).map(row => (
                            <div className="rounded-md border border-slate-200 bg-slate-50 px-3 py-2 dark:border-white/10 dark:bg-slate-950/40" key={row.section}>
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <h3 className="text-sm font-black text-slate-950 dark:text-white">{row.section}</h3>
                                <div className="flex flex-wrap gap-1.5">
                                  <span className="rounded bg-white px-2 py-1 text-[10px] font-black text-slate-600 ring-1 ring-slate-200 dark:bg-white/10 dark:text-slate-200 dark:ring-white/10">{row.questions}</span>
                                  <span className="rounded bg-white px-2 py-1 text-[10px] font-black text-slate-600 ring-1 ring-slate-200 dark:bg-white/10 dark:text-slate-200 dark:ring-white/10">{row.time}</span>
                                </div>
                              </div>
                              <p className="mt-1 text-xs font-semibold leading-5 text-slate-600 dark:text-slate-300">{row.focus}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="grid items-start gap-2 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                        {detailMoreInfo.map(item => (
                          <div className="h-fit rounded-lg border border-sky-100 bg-sky-50 p-3 dark:border-sky-500/20 dark:bg-sky-500/10" key={item.title}>
                            <h3 className="text-sm font-black text-slate-950 dark:text-white">{item.title}</h3>
                            <p className="mt-1 text-xs font-semibold leading-5 text-slate-600 dark:text-slate-300">{item.text}</p>
                          </div>
                        ))}
                      </div>
                    </section>
                  </>
                  ) : null}

                  {isCapgeminiBrief ? (
                  <>
                    <section className="rounded-lg border border-cyan-200 bg-white p-3 dark:border-cyan-500/20 dark:bg-slate-900">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-wide text-cyan-700 dark:text-cyan-200">Exceller Assessment Modules</p>
                          <h2 className="mt-1 text-lg font-black text-slate-950 dark:text-white">Scored Skills, Cognitive Games, and Work-Style Profile</h2>
                        </div>
                        <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-black text-cyan-700 ring-1 ring-cyan-100 dark:bg-cyan-500/10 dark:text-cyan-200 dark:ring-cyan-500/25">{detailPatternMeta}</span>
                      </div>
                      <div className="mt-3 grid gap-2 md:grid-cols-5">
                        {detailPatternSections.flatMap(section => section.rows).map((row, index) => (
                          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-white/10 dark:bg-slate-950/40" key={row.section}>
                            <span className="grid h-7 w-7 place-items-center rounded-md bg-cyan-600 text-[11px] font-black text-white">{index + 1}</span>
                            <h3 className="mt-2 text-sm font-black text-slate-950 dark:text-white">{row.section}</h3>
                            <div className="mt-2 flex flex-wrap gap-1.5">
                              <span className="rounded bg-white px-2 py-1 text-[10px] font-black text-slate-600 ring-1 ring-slate-200 dark:bg-white/10 dark:text-slate-200 dark:ring-white/10">{row.questions}</span>
                              <span className="rounded bg-white px-2 py-1 text-[10px] font-black text-slate-600 ring-1 ring-slate-200 dark:bg-white/10 dark:text-slate-200 dark:ring-white/10">{row.time}</span>
                            </div>
                            <p className="mt-2 text-[11px] font-semibold leading-4 text-slate-600 dark:text-slate-300">{row.focus}</p>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section className="grid items-start gap-3 md:grid-cols-3">
                      {detailMoreInfo.map(item => (
                        <div className="h-fit rounded-lg border border-slate-200 bg-white p-3 dark:border-white/10 dark:bg-slate-900" key={item.title}>
                          <h3 className="text-sm font-black text-slate-950 dark:text-white">{item.title}</h3>
                          <div className="mt-2 grid gap-1.5">
                            {item.details.slice(0, 3).map(detail => (
                              <p className="rounded-md bg-cyan-50 px-2.5 py-1.5 text-[11px] font-semibold leading-4 text-slate-600 dark:bg-cyan-500/10 dark:text-slate-300" key={detail}>{detail}</p>
                            ))}
                          </div>
                        </div>
                      ))}
                    </section>
                  </>
                  ) : null}

                  {isDeloitteBrief ? (
                  <>
                    <section className="grid items-start gap-3 lg:grid-cols-[0.8fr_1.2fr]">
                      <div className="rounded-lg border border-lime-200 bg-lime-50 p-4 dark:border-lime-500/20 dark:bg-lime-500/10">
                        <p className="text-[10px] font-black uppercase tracking-wide text-lime-700 dark:text-lime-200">Candidate Dossier</p>
                        <h2 className="mt-1 text-lg font-black text-slate-950 dark:text-white">Profile-Led Campus Review</h2>
                        <p className="mt-2 text-xs font-semibold leading-5 text-slate-600 dark:text-slate-300">Deloitte's campus process starts with a job-specific profile, resume, transcript details, and location preference before shortlisted candidates move into interviews.</p>
                        <div className="mt-3 grid gap-2">
                          {["Resume", "Transcript", "Location Preference", "Role Fit"].map(item => (
                            <span className="rounded-md bg-white px-3 py-2 text-xs font-black text-slate-700 ring-1 ring-lime-100 dark:bg-slate-950/45 dark:text-slate-200 dark:ring-lime-500/20" key={item}>{item}</span>
                          ))}
                        </div>
                      </div>
                      <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-white/10 dark:bg-slate-900">
                        <p className="text-[10px] font-black uppercase tracking-wide text-slate-500 dark:text-slate-300">Selection Path</p>
                        <div className="mt-3 grid gap-2">
                          {detailPatternSections.flatMap(section => section.rows).map(row => (
                            <div className="grid gap-2 rounded-md border border-slate-200 bg-slate-50 px-3 py-2 dark:border-white/10 dark:bg-slate-950/40 sm:grid-cols-[12rem_1fr]" key={row.section}>
                              <div>
                                <h3 className="text-sm font-black text-slate-950 dark:text-white">{row.section}</h3>
                                <p className="mt-0.5 text-[10px] font-black uppercase text-lime-700 dark:text-lime-200">{row.questions} | {row.time}</p>
                              </div>
                              <p className="text-xs font-semibold leading-5 text-slate-600 dark:text-slate-300">{row.focus}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </section>

                    <section className="grid gap-3 md:grid-cols-3">
                      {detailMoreInfo.map(item => (
                        <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-white/10 dark:bg-slate-900" key={item.title}>
                          <h3 className="text-sm font-black text-slate-950 dark:text-white">{item.title}</h3>
                          <p className="mt-1 text-xs font-semibold leading-5 text-slate-500 dark:text-slate-300">{item.text}</p>
                        </div>
                      ))}
                    </section>
                  </>
                  ) : null}
                </div>
                ) : isJourneyBrief ? (
                <div className="grid gap-4 p-4">
                  <section className={`rounded-lg border p-4 ${isAccentureBrief ? "border-orange-200 bg-orange-50 dark:border-orange-500/20 dark:bg-orange-500/10" : "border-violet-200 bg-violet-50 dark:border-violet-500/20 dark:bg-violet-500/10"}`}>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className={`text-[10px] font-black uppercase tracking-wide ${isAccentureBrief ? "text-orange-700 dark:text-orange-200" : "text-violet-700 dark:text-violet-200"}`}>{selectedCompanyBrief.company} Hiring Journey</p>
                        <h2 className="mt-1 text-lg font-black text-slate-950 dark:text-white">{isAccentureBrief ? "Apply, Assess, Communicate, Interview" : "Apply, Assess, Discuss, Onboard"}</h2>
                      </div>
                      <span className={`rounded-full bg-white px-3 py-1 text-xs font-black ring-1 dark:bg-slate-950/60 ${isAccentureBrief ? "text-orange-700 ring-orange-200 dark:text-orange-200 dark:ring-orange-500/25" : "text-violet-700 ring-violet-200 dark:text-violet-200 dark:ring-violet-500/25"}`}>{selectedCompanyBrief.badge}</span>
                    </div>
                    <div className="mt-4 grid gap-3 md:grid-cols-4">
                      {journeySteps.map((step, index) => (
                        <div className={`rounded-lg border bg-white p-3 dark:bg-slate-950/45 ${isAccentureBrief ? "border-orange-100 dark:border-orange-500/20" : "border-violet-100 dark:border-violet-500/20"}`} key={step.title}>
                          <span className={`grid h-8 w-8 place-items-center rounded-md text-xs font-black text-white ${isAccentureBrief ? "bg-orange-600" : "bg-violet-600"}`}>{index + 1}</span>
                          <h3 className="mt-3 text-sm font-black text-slate-950 dark:text-white">{step.title}</h3>
                          <p className="mt-1 text-xs font-semibold leading-5 text-slate-600 dark:text-slate-300">{step.text}</p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="rounded-lg border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-slate-900">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-wide text-slate-500 dark:text-slate-300">Assessment Mix</p>
                        <h2 className="mt-1 text-lg font-black text-slate-950 dark:text-white">{detailPatternTitle}</h2>
                      </div>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-black text-slate-700 dark:bg-white/10 dark:text-slate-200">{detailPatternMeta}</span>
                    </div>
                    <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-5">
                      {detailPatternSections.flatMap(section => section.rows).map(row => (
                        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-white/10 dark:bg-slate-950/40" key={row.section}>
                          <p className="text-sm font-black text-slate-950 dark:text-white">{row.section}</p>
                          <div className="mt-3 flex flex-wrap gap-2">
                            <span className="rounded-md bg-white px-2 py-1 text-xs font-black text-slate-700 ring-1 ring-slate-200 dark:bg-white/10 dark:text-slate-200 dark:ring-white/10">{row.questions} Qs</span>
                            <span className="rounded-md bg-white px-2 py-1 text-xs font-black text-slate-700 ring-1 ring-slate-200 dark:bg-white/10 dark:text-slate-200 dark:ring-white/10">{row.time}</span>
                          </div>
                          <p className="mt-3 text-xs font-semibold leading-5 text-slate-600 dark:text-slate-300">{row.focus}</p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="grid gap-3 md:grid-cols-3">
                    {detailMoreInfo.map(item => (
                      <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-slate-900" key={item.title}>
                        <h3 className="text-sm font-black text-slate-950 dark:text-white">{item.title}</h3>
                        <p className="mt-1 text-xs font-semibold leading-5 text-slate-500 dark:text-slate-300">{item.text}</p>
                        <div className="mt-3 grid gap-2">
                          {item.details.slice(0, 3).map(detail => (
                            <p className="rounded-md bg-slate-50 px-2.5 py-2 text-[11px] font-semibold leading-5 text-slate-600 dark:bg-white/[0.04] dark:text-slate-300" key={detail}>{detail}</p>
                          ))}
                        </div>
                      </div>
                    ))}
                  </section>
                </div>
                ) : (
                <div>
                  <div className="min-w-0 p-3.5 lg:p-4">
                    <div className="grid items-start gap-4">
                      <div className="grid gap-4">
                        <div className="overflow-hidden rounded-lg border border-slate-200 bg-white p-3 shadow-none dark:border-white/10 dark:bg-slate-900">
                          <div className="rounded-md border border-slate-200 bg-white p-3 dark:border-white/10 dark:bg-white/[0.03]">
                            <div className="mx-auto max-w-6xl">
                              <div className="mx-auto w-full max-w-[16rem] rounded-md border border-slate-200 bg-white px-4 py-2 text-center shadow-none dark:border-white/10 dark:bg-slate-900">
                                <p className="text-xs font-black leading-5 text-slate-950 dark:text-white">{detailFlow.total.title}</p>
                                <p className="text-xs font-semibold leading-4 text-slate-600 dark:text-slate-300">{detailFlow.total.meta}</p>
                              </div>

                              <div className="mx-auto h-3 w-px bg-slate-300 dark:bg-slate-600" />
                              <div className="mx-auto hidden h-px w-[88%] bg-slate-300 dark:bg-slate-600 md:block" />

                              <div className="grid gap-3 md:grid-cols-2">
                                <div className="relative pt-3 md:before:absolute md:before:left-1/2 md:before:top-0 md:before:h-3 md:before:w-px md:before:bg-slate-300 md:before:content-[''] dark:md:before:bg-slate-600">
                                  <div className="mx-auto w-full max-w-[20rem] rounded-md border border-slate-200 bg-white px-3 py-2 text-center shadow-none dark:border-white/10 dark:bg-slate-900">
                                    <p className="text-xs font-black leading-5 text-slate-950 dark:text-white">{detailFlow.foundation.title}</p>
                                    <p className="text-xs font-semibold leading-4 text-slate-600 dark:text-slate-300">{detailFlow.foundation.meta}</p>
                                  </div>
                                  <div className="mx-auto mt-2 grid max-w-[22rem] gap-1.5">
                                    {detailFlow.foundation.children.map(item => (
                                      <div className="relative pl-4 before:absolute before:left-0 before:top-0 before:h-full before:w-px before:bg-slate-300 after:absolute after:left-0 after:top-1/2 after:h-px after:w-3 after:bg-slate-300 dark:before:bg-slate-600 dark:after:bg-slate-600" key={item.title}>
                                        <div className="rounded-md border border-slate-200 bg-white px-3 py-2 text-center dark:border-white/10 dark:bg-slate-950/50">
                                          <p className="text-xs font-black leading-5 text-slate-800 dark:text-slate-100">{item.title}</p>
                                          <p className="text-xs font-semibold leading-4 text-slate-500 dark:text-slate-300">{item.meta}</p>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                <div className="relative pt-3 md:before:absolute md:before:left-1/2 md:before:top-0 md:before:h-3 md:before:w-px md:before:bg-slate-300 md:before:content-[''] dark:md:before:bg-slate-600">
                                  <div className="mx-auto w-full max-w-[20rem] rounded-md border border-slate-200 bg-white px-3 py-2 text-center shadow-none dark:border-white/10 dark:bg-slate-900">
                                    <p className="text-xs font-black leading-5 text-slate-950 dark:text-white">{detailFlow.advanced.title}</p>
                                    <p className="text-xs font-semibold leading-4 text-slate-600 dark:text-slate-300">{detailFlow.advanced.meta}</p>
                                  </div>
                                  <div className="mx-auto mt-2 grid max-w-2xl gap-2 sm:grid-cols-2">
                                    {detailFlow.advanced.children.map(item => (
                                      <div className="grid justify-items-center" key={item.title}>
                                        <div className="h-2 w-px bg-slate-300 dark:bg-slate-600" />
                                        <div className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-center dark:border-white/10 dark:bg-slate-950/50">
                                          <p className="text-xs font-black leading-5 text-slate-800 dark:text-slate-100">{item.title}</p>
                                          <p className="text-xs font-semibold leading-4 text-slate-500 dark:text-slate-300">{item.meta}</p>
                                        </div>
                                        <div className="h-2 w-px bg-slate-300 dark:bg-slate-600" />
                                        <div className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-center dark:border-white/10 dark:bg-slate-950/50">
                                          <p className="text-xs font-black leading-5 text-slate-800 dark:text-slate-100">{item.detail}</p>
                                          <p className="text-xs font-semibold leading-4 text-slate-500 dark:text-slate-300">{item.subMeta}</p>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="h-fit overflow-hidden rounded-lg border border-slate-200 bg-white shadow-none dark:border-white/10 dark:bg-slate-900" id="tcs-pattern-table">
                          <div className="border-b border-slate-200 bg-slate-50/80 px-3.5 py-3 dark:border-white/10 dark:bg-white/[0.035]">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                              <h2 className="mt-1 text-lg font-black text-slate-950 dark:text-white">{detailPatternTitle}</h2>
                            </div>
                              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-black text-slate-700 dark:bg-white/10 dark:text-slate-200">
                                {detailPatternMeta}
                              </span>
                            </div>
                          </div>
                          <div className="grid gap-3 p-3">
                            {detailPatternSections.map((section, sectionIndex) => {
                              const isAdvanced = sectionIndex === 1;
                              const panelClass = "border-slate-200 bg-white dark:border-white/10 dark:bg-slate-900";
                              const badgeClass = isAdvanced
                                ? "bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200"
                                : "bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200";
                              const headerClass = "bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200";
                              const rowAccent = "text-slate-900 dark:text-slate-100";

                              return (
                              <div className={`overflow-hidden rounded-lg border ${panelClass}`} key={section.title}>
                                <div className="flex flex-wrap items-start justify-between gap-3 px-3 py-3">
                                  <div>
                                    <span className={`inline-flex rounded-md px-2.5 py-1 text-[10px] font-black uppercase tracking-wide ${badgeClass}`}>
                                      {section.badge || (isAdvanced ? "Part B" : "Part A")}
                                    </span>
                                    <h3 className="mt-2 text-sm font-black text-slate-950 dark:text-white">{section.title}</h3>
                                    <p className="mt-1 text-xs font-semibold leading-5 text-slate-500 dark:text-slate-300">{section.note}</p>
                                  </div>
                                </div>

                                <div className="overflow-x-auto border-t border-slate-200/80 bg-white dark:border-white/10 dark:bg-slate-950/35">
                                  <table className="w-full min-w-[42rem] border-collapse text-left text-xs">
                                    <thead>
                                      <tr className={`${headerClass} text-[11px] uppercase tracking-wide`}>
                                        <th className="w-[22%] px-3 py-2.5 font-black">Section</th>
                                        <th className="w-[13%] px-3 py-2.5 font-black">Questions</th>
                                        <th className="w-[16%] px-3 py-2.5 font-black">Time</th>
                                        <th className="px-3 py-2.5 font-black">Syllabus Focus</th>
                                      </tr>
                                    </thead>
                                    <tbody>
                                      {section.rows.map((row, rowIndex) => (
                                        <tr className={`${rowIndex % 2 === 0 ? "bg-white dark:bg-slate-950/40" : "bg-slate-50/70 dark:bg-white/[0.035]"} border-b border-slate-200 last:border-b-0 dark:border-white/10`} key={row.section}>
                                          <td className="px-3 py-3 align-top">
                                            <p className="font-black leading-5 text-slate-950 dark:text-white">{row.section}</p>
                                          </td>
                                          <td className="px-3 py-3 align-top">
                                            <span className={`inline-flex min-w-12 justify-center rounded-md bg-slate-100 px-2 py-1 text-xs font-black ${rowAccent} dark:bg-white/10`}>
                                              {row.questions}
                                            </span>
                                          </td>
                                          <td className="px-3 py-3 align-top">
                                            <span className="inline-flex rounded-md bg-slate-100 px-2 py-1 text-xs font-black text-slate-700 dark:bg-white/10 dark:text-slate-200">
                                              {row.time}
                                            </span>
                                          </td>
                                          <td className="px-3 py-3 align-top font-semibold leading-5 text-slate-600 dark:text-slate-300">{row.focus}</td>
                                        </tr>
                                      ))}
                                    </tbody>
                                  </table>
                                </div>
                              </div>
                              );
                            })}
                          </div>
                        </div>

                      </div>

                    </div>

                  </div>

                </div>
                )}

                <div className="border-t border-slate-200 p-3.5 dark:border-white/10 lg:p-4">
                  <h2 className="text-base font-black text-slate-950 dark:text-white">{detailChecklistTitle}</h2>
                  <div className="mt-3 grid gap-2 md:grid-cols-2">
                    {detailAdditionalInfo.map(item => (
                      <p className="rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold leading-5 text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300" key={item}>
                        {item}
                      </p>
                    ))}
                  </div>
                  <Button
                    className="mt-4 h-10 w-full rounded-md text-xs font-black text-white shadow-none hover:brightness-95 sm:w-auto sm:px-6"
                    style={{ backgroundColor: "#3b82f6", borderColor: "#3b82f6", color: "#ffffff" }}
                    variant="secondary"
                    onClick={() => onStart({ testType: "Company PYQ", company: selectedCompanyBrief.company })}
                  >
                    <Zap size={15} /> Start {detailTestName}
                  </Button>
                </div>
              </div>
              </div>

              <aside className="min-w-0 lg:sticky lg:top-[7.9rem] lg:max-h-[calc(100vh-8.9rem)] lg:self-start lg:overflow-y-auto">
                <div className="rounded-lg border border-slate-200 bg-white p-3 shadow-sm dark:border-white/10 dark:bg-slate-900">
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="text-[13px] font-black leading-5 text-slate-900 dark:text-white">{detailApplyInfo.title}</h2>
                    <span className="rounded-full bg-slate-100 px-1.5 py-0.5 text-[9px] font-black text-slate-500 dark:bg-white/10 dark:text-slate-300">View</span>
                  </div>
                  <ol className="mt-3 grid gap-2">
                    {detailApplyInfo.details.map((step, index) => (
                      <li className="flex gap-2 rounded-md border border-slate-100 bg-slate-50/80 px-2.5 py-2 text-[11px] font-semibold leading-5 text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200" key={step}>
                        <span className="grid h-5 min-w-5 place-items-center rounded-full bg-blue-500 text-[10px] font-black text-white dark:bg-blue-300 dark:text-slate-950">{index + 1}</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                  <Button
                    className="mt-3 h-9 w-full rounded-md text-xs font-black text-white shadow-none hover:brightness-95"
                    style={{ backgroundColor: "#3b82f6", borderColor: "#3b82f6", color: "#ffffff" }}
                    variant="secondary"
                    onClick={() => window.open(detailApplicationUrl, "_blank")}
                  >
                    <FileText size={13} /> Application Link
                  </Button>
                </div>
              </aside>
            </div>
          </section>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen overflow-hidden bg-slate-950 text-white">
      <motion.section
        className={`relative overflow-hidden ${tutorialTrack || isCompanyPageOpen ? "min-h-0 bg-transparent" : "min-h-[36rem] bg-[#0b1020] lg:min-h-screen"}`}
        initial="hidden"
        animate="visible"
        variants={stagger}
      >
        {!tutorialTrack && !isCompanyPageOpen ? (
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_24%_28%,rgba(34,211,238,0.32),transparent_23rem),radial-gradient(circle_at_76%_28%,rgba(52,211,153,0.24),transparent_24rem),radial-gradient(circle_at_58%_88%,rgba(59,130,246,0.22),transparent_28rem),linear-gradient(135deg,#0b1020_0%,#111827_48%,#06131c_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:56px_56px] opacity-25 [mask-image:radial-gradient(circle_at_50%_28%,black,transparent_76%)]" />
          <div className="absolute left-[10%] top-36 h-56 w-[34rem] rounded-[2rem] border border-white/10 bg-white/[0.045] shadow-[0_34px_100px_-72px_rgba(34,211,238,0.85)] backdrop-blur-xl" />
          <div className="absolute right-[8%] top-28 h-72 w-[36rem] rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-white/[0.08] via-cyan-300/[0.06] to-emerald-300/[0.05] shadow-[0_40px_130px_-72px_rgba(15,23,42,0.95)] backdrop-blur-xl" />
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-white via-white/72 to-transparent" />
          <div className="absolute -left-24 bottom-[-11rem] h-[18rem] w-[90rem] rotate-[5deg] bg-white" />
        </div>
        ) : null}

        <div className="fixed inset-x-0 top-0 z-50 bg-white shadow-[0_10px_32px_-22px_rgba(15,23,42,0.45)]">
          <motion.header className="border-b border-slate-200 px-4 py-2 sm:px-6 lg:px-10" variants={fadeUp}>
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-5">
              <button className="flex items-center gap-3 text-left" onClick={() => onStart()} type="button">
                <span className="relative grid h-9 w-9 place-items-center rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-700">
                  <Brain className="text-emerald-700" size={19} />
                  <span className="absolute -bottom-1 -right-1 grid h-[18px] w-[18px] place-items-center rounded-md bg-emerald-500 text-white">
                    <Sparkles size={11} />
                  </span>
                </span>
                <span className="whitespace-nowrap text-xl font-black tracking-normal text-slate-950">Aptitude Forge</span>
              </button>

              <nav className="hidden items-center gap-3 overflow-x-auto text-[12px] font-bold text-slate-800 [scrollbar-width:none] md:flex lg:gap-4 [&::-webkit-scrollbar]:hidden">
                {prepTabs.map((item, index) => (
                  <button
                    className={`whitespace-nowrap rounded px-1 py-1.5 transition hover:bg-slate-100 hover:text-emerald-700 ${activePrepTab === item.label ? "text-emerald-700" : index === 0 ? "text-slate-800" : ""}`}
                    key={item.label}
                    onClick={() => openPrepTab(item.label)}
                    type="button"
                  >
                    {item.label}
                  </button>
                ))}
                <button className="rounded px-1 py-1.5 transition hover:bg-slate-100 hover:text-emerald-700" onClick={onAdmin} type="button">Admin</button>
              </nav>

            </div>
          </motion.header>

          <motion.div className="border-b border-slate-900 bg-[#282a35] shadow-[0_10px_28px_-24px_rgba(0,0,0,0.9)]" variants={fadeUp}>
            <div className="overflow-hidden">
              <div className="mx-auto flex min-h-12 max-w-7xl items-stretch overflow-x-auto pl-4 sm:pl-6 lg:pl-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {topCourseTags.map(tag => {
                  const isActive = tag.target === "company-prep" ? isCompanyPageOpen : tag.section && tag.section === selectedTutorialSection;
                  return (
                  <button
                    className={`shrink-0 border-b-4 px-5 py-3 text-[15px] font-black tracking-normal antialiased transition hover:bg-black hover:text-white ${
                      isActive
                        ? "border-emerald-400 bg-[#343746] text-white"
                        : "border-transparent text-white"
                    }`}
                    key={tag.label}
                    onClick={() => {
                      if (tag.section) {
                        openSubjectTopics(tag.section);
                        return;
                      }
                      if (tag.action) {
                        openPrepTab(tag.action);
                        return;
                      }
                      if (tag.target === "company-prep") {
                        openCompanyPage();
                        return;
                      }
                      document.getElementById(tag.target)?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                    type="button"
                  >
                    {tag.label}
                  </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>

        {!tutorialTrack && !isCompanyPageOpen ? (
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-36 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:px-14 lg:pb-20 lg:pt-40">
          <motion.div className="relative order-2 min-h-[11rem] lg:order-1 lg:min-h-[14rem]" variants={fadeUp}>
            <motion.div
              className="absolute left-16 top-24 h-[13.5rem] w-[22rem] max-w-[78vw] origin-top-left -rotate-[4deg] scale-[0.34] rounded-[1.5rem] border border-white/70 bg-white/94 p-3 shadow-[0_30px_68px_-40px_rgba(0,0,0,0.95)] sm:left-20 sm:top-24 sm:scale-[0.38] lg:left-24 lg:top-24 lg:scale-[0.42]"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="relative h-full overflow-hidden rounded-[1.1rem] border border-slate-200 bg-gradient-to-br from-slate-50 via-cyan-50 to-white p-2.5 text-slate-950">
                <div className="pointer-events-none absolute -right-14 -top-14 h-36 w-36 rounded-full bg-cyan-300/30 blur-2xl" />
                <div className="flex items-center justify-between">
                  <div className="flex gap-2">
                    {["bg-rose-400", "bg-amber-400", "bg-emerald-400"].map(color => (
                      <span className={`h-3.5 w-3.5 rounded-full ${color}`} key={color} />
                    ))}
                  </div>
                  <span className="rounded-full bg-slate-950 px-2.5 py-1 text-[9px] font-black uppercase tracking-wide text-white">Mock Lab</span>
                </div>

                <div className="mt-2 grid grid-cols-2 gap-1.5">
                  {mockMetrics.map(([label, value, color]) => (
                    <div className="rounded-lg border border-white bg-white/82 p-2 shadow-[0_12px_28px_-26px_rgba(15,23,42,0.55)]" key={label}>
                      <div className={`h-1.5 rounded-full bg-gradient-to-r ${color}`} />
                      <p className="mt-1.5 text-[11px] font-black text-slate-600">{label}</p>
                      <p className="text-lg font-black text-slate-950">{value}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-2 rounded-lg border border-white bg-white/78 p-2 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-black text-slate-500">Readiness path</span>
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-black text-emerald-600">Live</span>
                  </div>
                  <div className="mt-1.5 grid grid-cols-5 gap-1.5">
                    {[0, 1, 2, 3, 4].map(index => (
                      <div className="h-6 rounded-md bg-slate-100 p-0.5" key={index}>
                        <motion.div
                          className={`h-full rounded ${index < 3 ? "bg-gradient-to-t from-cyan-500 to-emerald-300" : "bg-slate-200"}`}
                          initial={{ scaleY: 0.35 }}
                          animate={{ scaleY: index < 3 ? [0.65, 1, 0.82] : 0.35 }}
                          transition={{ duration: 2.4, repeat: Infinity, delay: index * 0.12, ease: "easeInOut" }}
                          style={{ transformOrigin: "bottom" }}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="absolute -right-3 bottom-4 hidden h-16 w-16 rounded-[1rem] bg-gradient-to-br from-cyan-400 to-violet-500 p-1.5 shadow-2xl shadow-cyan-950/30 sm:block">
                  <div className="grid h-full place-items-center rounded-xl bg-white/20 text-center text-white">
                    <Network size={18} />
                    <p className="text-[8px] font-black">Rank Map</p>
                  </div>
                </div>
              </div>
            </motion.div>

          </motion.div>

          <motion.div
            className="order-1 -translate-x-3 translate-y-12 text-center lg:order-2 lg:-translate-x-12 lg:translate-y-16"
            variants={stagger}
          >
            <div className="mx-auto max-w-3xl rounded-[1.75rem] border border-white/12 bg-slate-950/30 px-6 py-7 shadow-[0_36px_110px_-70px_rgba(0,0,0,0.95)] backdrop-blur-xl sm:px-8 lg:px-10">
              <motion.div
                className="mx-auto inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-white/10 px-4 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-cyan-100 shadow-[0_18px_44px_-34px_rgba(34,211,238,0.9)] backdrop-blur"
                variants={fadeUp}
              >
                <Zap size={12} />
                Placement Prep Studio
              </motion.div>
              <motion.h1
                className="mx-auto mt-5 max-w-2xl text-balance text-2xl font-black leading-tight tracking-normal text-white sm:text-3xl"
                variants={fadeUp}
              >
                Practice smarter for aptitude and technical rounds
              </motion.h1>
              <motion.p
                className="mx-auto mt-3 max-w-2xl text-sm font-semibold leading-6 text-white/72 sm:text-base"
                variants={fadeUp}
              >
                Build aptitude speed and technical interview readiness with focused tests, company practice, and subject prep.
              </motion.p>

              <motion.div className="mt-7 flex flex-wrap justify-center gap-3" variants={fadeUp}>
                <Button
                  className="min-h-12 rounded-2xl border-0 bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 px-7 text-sm font-black text-slate-950 shadow-[0_20px_52px_-24px_rgba(45,212,191,0.95)] hover:brightness-110 dark:border-0"
                  onClick={() => onStart()}
                >
                  Start Practice <ArrowRight size={18} />
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
        ) : null}

      </motion.section>

      {tutorialTrack ? (
        <section className="relative z-10 h-screen overflow-hidden bg-[#f4f6f8] px-0 pb-0 pt-[6.9rem] text-slate-950 dark:bg-slate-950 dark:text-white" id="subject-topics">
          <div className="h-[calc(100vh-6.9rem)] overflow-hidden border-y border-slate-300 bg-white shadow-none dark:border-white/10 dark:bg-slate-900/80">
            <div className="grid h-full lg:grid-cols-[15rem_1fr]">
              <aside className="h-full overflow-y-auto overscroll-contain border-r border-slate-300 bg-[#eef1f4] [scrollbar-color:#8b8b8b_#eef1f4] [scrollbar-width:auto] dark:border-white/10 dark:bg-slate-950/70">
                <div className="sticky top-0 z-10 border-b border-slate-300 bg-[#eef1f4] px-3.5 py-3 dark:border-white/10 dark:bg-slate-950">
                  <h2 className="text-lg font-semibold tracking-normal text-slate-950 dark:text-white">{tutorialTrack.section}</h2>
                  <p className="mt-0.5 text-[9px] font-black uppercase tracking-wide text-slate-600 dark:text-slate-400">{tutorialTrack.roadmap.length} modules syllabus</p>
                </div>

                <div className="pb-2">
                  {tutorialTrack.roadmap.map((module, moduleIndex) => (
                    <div className="border-b border-slate-300/70 pb-1 dark:border-white/10" key={module.title}>
                      <div className="px-3.5 pb-1 pt-2.5">
                        <div className="inline-flex rounded-md bg-slate-950 px-2 py-0.5 text-[9px] font-black uppercase tracking-[0.08em] text-white dark:bg-white dark:text-slate-950">
                          {module.module.replace(/\s+/g, "")}
                        </div>
                        <p className="mt-1 text-[10px] font-black uppercase leading-4 tracking-[0.08em] text-slate-600 dark:text-slate-400">
                          {module.title}
                        </p>
                      </div>
                      {module.topics.map((topic, topicIndex) => {
                        const key = `${tutorialTrack.section}-${moduleIndex}-${topicIndex}`;
                        const isActive = selectedTutorialTopic?.key === key;
                        return (
                          <button
                            className={`flex w-full items-center justify-between gap-2 px-3.5 py-1.5 text-left text-[13px] font-semibold transition ${
                              isActive
                                ? "bg-[#04aa6d] text-white shadow-[inset_4px_0_0_rgba(15,23,42,0.32)]"
                                : "text-slate-950 hover:bg-white hover:text-[#047857] dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-emerald-200"
                            }`}
                            key={topic.name}
                            onClick={() => setSelectedTutorialTopicKey(key)}
                            type="button"
                          >
                            <span className="min-w-0 leading-5">{topic.name}</span>
                            <span className={`shrink-0 rounded-full px-1.5 py-0.5 text-[9px] font-black ${isActive ? "bg-white/15 text-white" : "bg-white text-slate-500 ring-1 ring-slate-200 dark:bg-white/10 dark:text-slate-300 dark:ring-white/10"}`}>{topic.hours}h</span>
                          </button>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </aside>

              <div className="h-full overflow-y-auto overscroll-contain bg-slate-50 p-4 [scrollbar-color:#8b8b8b_#ffffff] [scrollbar-width:auto] dark:bg-slate-900 sm:p-5 lg:p-6">
                {selectedTutorialTopic ? (
                  <div className="mx-auto max-w-7xl">
                    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-slate-950/60">
                      <p className="text-[11px] font-black uppercase tracking-[0.15em] text-[#04aa6d] dark:text-emerald-300">
                        {selectedTutorialTopic.module.module} | {selectedTutorialTopic.module.title}
                      </p>
                      <div className="mt-1.5 flex flex-col gap-2 xl:flex-row xl:items-end xl:justify-between">
                        <div>
                          <h2 className="text-3xl font-black tracking-normal text-slate-950 dark:text-white">
                            {selectedTutorialTopic.topic.name}
                          </h2>
                          <div className="mt-2 flex flex-wrap gap-2">
                            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-black text-slate-700 ring-1 ring-slate-200 dark:bg-white/10 dark:text-slate-300 dark:ring-white/10">
                              {selectedTutorialTopic.topic.hours} hrs
                            </span>
                            <span className={`rounded-full border px-2.5 py-1 text-[11px] font-black ${getWeightageBadge(selectedTutorialTopic.topic.name).className}`}>
                              {getWeightageBadge(selectedTutorialTopic.topic.name).label}
                            </span>
                            <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-black text-blue-700 dark:bg-blue-500/15 dark:text-blue-200">
                              {selectedTutorialTopic.module.difficulty}
                            </span>
                          </div>
                        </div>
                        {selectedTopicContent ? (
                          <div className="flex flex-wrap gap-2 xl:justify-end">
                            <button
                              className="inline-flex items-center gap-1 rounded-full bg-slate-950 px-2.5 py-0.5 text-[10px] font-black text-white shadow-sm transition hover:bg-[#04aa6d] dark:bg-white dark:text-slate-950 dark:hover:bg-[#04aa6d] dark:hover:text-white"
                              onClick={downloadTopicPdf}
                              type="button"
                            >
                              <Download size={11} />
                              Download PDF
                            </button>
                            <button
                              className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-black text-blue-700 ring-1 ring-blue-200 transition hover:bg-blue-600 hover:text-white hover:ring-blue-600 dark:bg-blue-500/15 dark:text-blue-200 dark:ring-blue-500/20"
                              onClick={downloadTopicPpt}
                              type="button"
                              title="Download chapter notes."
                            >
                              <FileText size={11} />
                              Download Notes
                            </button>
                            <button
                              className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-black text-emerald-700 ring-1 ring-emerald-200 transition hover:bg-emerald-600 hover:text-white hover:ring-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-200 dark:ring-emerald-500/20"
                              onClick={openMindMap}
                              type="button"
                              title="Generate a mind map from these notes."
                            >
                              <Brain size={11} />
                              Generate Mind Map
                            </button>
                          </div>
                        ) : null}
                      </div>
                    </div>

                    {selectedTopicContent?.practiceSets?.length && isMindMapOpen ? (
                      <div
                        className="mt-5 scroll-mt-6 overflow-hidden rounded-2xl border border-emerald-200 bg-gradient-to-br from-white via-emerald-50 to-cyan-50 p-5 shadow-[0_22px_70px_-52px_rgba(15,118,110,0.55)] dark:border-emerald-500/20 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950"
                        id="topic-mind-map"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <p className="text-xs font-black uppercase tracking-[0.14em] text-emerald-700 dark:text-emerald-300">Auto Mind Map</p>
                            <h3 className="mt-1 text-2xl font-black text-slate-950 dark:text-white">{selectedTutorialTopic.topic.name}</h3>
                          </div>
                          <button
                            className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-black text-slate-600 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 dark:border-white/10 dark:bg-white/10 dark:text-slate-200"
                            onClick={() => setIsMindMapOpen(false)}
                            type="button"
                          >
                            Close
                          </button>
                        </div>

                        <div className="mt-6 grid gap-4 lg:grid-cols-[0.78fr_1.22fr]">
                          <div className="flex min-h-48 items-center justify-center rounded-2xl border border-emerald-200 bg-white/85 p-5 text-center shadow-inner dark:border-white/10 dark:bg-white/[0.06]">
                            <div>
                              <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-slate-950 text-white dark:bg-white dark:text-slate-950">
                                <Brain size={26} />
                              </span>
                              <p className="mt-4 text-2xl font-black text-slate-950 dark:text-white">{selectedTutorialTopic.topic.name}</p>
                              <p className="mt-2 text-sm font-bold text-slate-500 dark:text-slate-300">
                                {selectedTopicPracticeSets.length} connected subtopics
                              </p>
                            </div>
                          </div>

                          <div className="grid gap-3">
                            {selectedTopicPracticeSets.map((set, index) => {
                              const conceptSteps = set.simpleConceptSteps || set.conceptSteps || [];
                              return (
                                <div
                                  className="relative rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-white/[0.055]"
                                  key={set.title}
                                >
                                  <span className="absolute -left-2 top-5 hidden h-px w-2 bg-emerald-300 md:block" />
                                  <div className="flex flex-wrap items-start justify-between gap-3">
                                    <div className="flex items-start gap-3">
                                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-emerald-600 text-xs font-black text-white">
                                      {index + 1}
                                      </span>
                                      <div>
                                        <h4 className="text-base font-black text-slate-950 dark:text-white">{set.title}</h4>
                                        <p className="mt-1 text-xs font-bold text-slate-500 dark:text-slate-400">
                                          {conceptSteps.length} concept points | {set.solved?.length || 0} solved patterns
                                        </p>
                                      </div>
                                    </div>
                                    <button
                                      className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-black text-slate-600 transition hover:bg-[#04aa6d] hover:text-white dark:bg-white/10 dark:text-slate-200"
                                      onClick={() => document.getElementById(`subtopic-${getAnchorId(set.title)}`)?.scrollIntoView({ behavior: "smooth", block: "start" })}
                                      type="button"
                                    >
                                      Open lesson
                                    </button>
                                  </div>
                                  <div className="mt-3 grid gap-3 lg:grid-cols-2">
                                    <div className="rounded-xl border border-emerald-100 bg-emerald-50/70 p-3 dark:border-emerald-500/20 dark:bg-emerald-500/10">
                                      <p className="text-[10px] font-black uppercase tracking-[0.12em] text-emerald-700 dark:text-emerald-200">Complete Concept Points</p>
                                      <div className="mt-2 grid gap-2">
                                        {conceptSteps.map(step => (
                                          <p
                                            className="rounded-lg bg-white px-3 py-2 text-xs font-semibold leading-5 text-slate-700 ring-1 ring-emerald-100 dark:bg-slate-950/50 dark:text-slate-200 dark:ring-emerald-500/15"
                                            key={step}
                                          >
                                            {step}
                                          </p>
                                        ))}
                                      </div>
                                    </div>

                                    <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-3 dark:border-blue-500/20 dark:bg-blue-500/10">
                                      <p className="text-[10px] font-black uppercase tracking-[0.12em] text-blue-700 dark:text-blue-200">Solved Pattern Map</p>
                                      <div className="mt-2 grid gap-2">
                                        {(set.solved || []).map((item, solvedIndex) => (
                                          <div
                                            className="rounded-lg bg-white px-3 py-2 text-xs leading-5 ring-1 ring-blue-100 dark:bg-slate-950/50 dark:ring-blue-500/15"
                                            key={item.question}
                                          >
                                            <p className="font-black text-slate-900 dark:text-white">{solvedIndex + 1}. {item.question}</p>
                                            <p className="mt-1 font-bold text-blue-700 dark:text-blue-200">Answer: {item.answer}</p>
                                          </div>
                                        ))}
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    ) : null}

                    {selectedTopicContent?.practiceSets?.length ? (
                      <div className="mt-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm dark:border-white/10 dark:bg-slate-950/50">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="text-[11px] font-black uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">Subtopics</p>
                          <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-black text-slate-500 ring-1 ring-slate-200 dark:bg-white/10 dark:text-slate-300 dark:ring-white/10">
                            Click to jump
                          </span>
                        </div>
                        <div className="mt-2 grid gap-2 md:grid-cols-2 xl:grid-cols-4">
                          {selectedTopicPracticeSets.map((set, index) => (
                            <button
                              className="group relative flex min-h-10 items-center justify-between gap-2 overflow-hidden rounded-lg border border-blue-200 bg-gradient-to-r from-blue-50 via-white to-cyan-50 px-3 py-1.5 text-left text-[13px] font-bold leading-5 text-slate-950 shadow-[0_10px_28px_-22px_rgba(37,99,235,0.85)] ring-1 ring-blue-50 transition hover:border-[#04aa6d] hover:bg-[#04aa6d] hover:from-[#04aa6d] hover:to-emerald-500 hover:text-white hover:shadow-md dark:border-blue-500/25 dark:from-blue-950/35 dark:via-slate-950/70 dark:to-slate-950 dark:text-slate-100 dark:ring-blue-500/10 dark:hover:border-[#04aa6d] dark:hover:from-[#04aa6d] dark:hover:to-emerald-500"
                              key={set.title}
                              onClick={() => document.getElementById(`subtopic-${getAnchorId(set.title)}`)?.scrollIntoView({ behavior: "smooth", block: "start" })}
                              type="button"
                            >
                              <span className="absolute inset-y-0 left-0 w-1 bg-blue-600 transition group-hover:bg-white/70 dark:bg-blue-400" />
                              <span className="min-w-0">
                                <span className="mr-2 text-blue-600 group-hover:text-white/80 dark:text-blue-300">{index + 1}.</span>
                                {set.title}
                              </span>
                              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-blue-600 text-white shadow-sm ring-1 ring-blue-500/20 transition group-hover:bg-white/20 group-hover:text-white group-hover:ring-white/30 dark:bg-blue-500 dark:text-white dark:ring-blue-300/20">
                                <ArrowRight size={13} />
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : null}

                    {selectedTopicContent ? (
                      <div className="mt-3 grid gap-3">
                        {selectedTopicContent.definition ? (
                          <>
                            <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-950/50">
                              <p className="text-xs font-black uppercase tracking-[0.14em] text-[#04aa6d]">Topic Definition</p>
                              <p className="mt-2 text-[15px] font-semibold leading-7 text-slate-700 dark:text-slate-200">
                                {selectedTopicContent.definition}
                              </p>
                            </div>

                            {selectedTopicVisuals.length ? (
                              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 shadow-sm dark:border-white/10 dark:bg-white/[0.045]">
                                <div className="flex flex-wrap items-end justify-between gap-2">
                                  <div>
                                    <p className="text-xs font-black uppercase tracking-[0.14em] text-[#04aa6d]">Concept Pictures</p>
                                    <h3 className="mt-1 text-xl font-black tracking-normal text-slate-950 dark:text-white">
                                      See the idea before solving
                                    </h3>
                                  </div>
                                  <span className="rounded-full bg-white px-3 py-1 text-[11px] font-black text-slate-500 ring-1 ring-slate-200 dark:bg-white/10 dark:text-slate-300 dark:ring-white/10">
                                    {selectedTopicVisuals.length} visuals
                                  </span>
                                </div>
                                <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                                  {selectedTopicVisuals.map(visual => (
                                    <TopicVisualCard key={visual.title} visual={visual} />
                                  ))}
                                </div>
                              </div>
                            ) : null}

                            {!hasStepByStepLesson && (selectedTopicContent.focusAreas?.length || selectedTopicContent.patterns?.length) ? (
                            <div className="grid gap-4 lg:grid-cols-2">
                              <div className="rounded-lg border border-slate-200 bg-slate-50 p-5 dark:border-white/10 dark:bg-white/[0.045]">
                                <p className="text-xs font-black uppercase tracking-[0.14em] text-slate-500">What to Prepare</p>
                                <div className="mt-3 grid gap-2">
                                  {selectedTopicContent.focusAreas?.map(item => (
                                    <div className="flex gap-2 text-sm font-semibold leading-6 text-slate-700 dark:text-slate-200" key={item}>
                                      <CheckCircle2 className="mt-1 shrink-0 text-[#04aa6d]" size={15} />
                                      <span>{item}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <div className="rounded-lg border border-slate-200 bg-slate-50 p-5 dark:border-white/10 dark:bg-white/[0.045]">
                                <p className="text-xs font-black uppercase tracking-[0.14em] text-slate-500">Question Patterns</p>
                                <div className="mt-3 grid gap-2">
                                  {selectedTopicContent.patterns?.map(item => (
                                    <div className="flex gap-2 text-sm font-semibold leading-6 text-slate-700 dark:text-slate-200" key={item}>
                                      <ArrowRight className="mt-1 shrink-0 text-blue-600 dark:text-blue-300" size={15} />
                                      <span>{item}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                            ) : null}

                            {!hasStepByStepLesson && (selectedTopicContent.formulaBox?.length || selectedTopicContent.practicePlan) ? (
                            <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
                              <div className="rounded-lg border border-blue-200 bg-blue-50 p-5 dark:border-blue-500/20 dark:bg-blue-500/10">
                                <p className="text-xs font-black uppercase tracking-[0.14em] text-blue-700 dark:text-blue-200">Core Formulas and Shortcuts</p>
                                <div className="mt-3 grid gap-2">
                                  {selectedTopicContent.formulaBox?.map(item => (
                                    <p className="rounded-md border border-blue-100 bg-white px-3 py-2 text-sm font-bold leading-6 text-slate-800 dark:border-blue-500/15 dark:bg-slate-950/50 dark:text-slate-100" key={item}>
                                      {item}
                                    </p>
                                  ))}
                                </div>
                              </div>

                              <div className="rounded-lg border border-amber-200 bg-amber-50 p-5 dark:border-amber-500/20 dark:bg-amber-500/10">
                                <p className="text-xs font-black uppercase tracking-[0.14em] text-amber-700 dark:text-amber-200">Practice Strategy</p>
                                <p className="mt-3 text-sm font-semibold leading-7 text-slate-700 dark:text-slate-200">
                                  {selectedTopicContent.practicePlan}
                                </p>
                              </div>
                            </div>
                            ) : null}
                          </>
                        ) : null}

                        {selectedTopicContent.detailedConcepts && !selectedTopicContent.practiceSets ? (
                          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-950/50">
                            <div className="border-b border-slate-200 pb-4 dark:border-white/10">
                              <p className="text-xs font-black uppercase tracking-[0.14em] text-[#04aa6d]">Complete Concept Explanation</p>
                              <h3 className="mt-1 text-2xl font-black tracking-normal text-slate-950 dark:text-white">
                                Number System: Full Concept Notes with Examples
                              </h3>
                              <p className="mt-2 text-sm font-semibold leading-6 text-slate-600 dark:text-slate-300">
                                Read each concept first, then solve the attached examples. This follows the same preparation flow used in aptitude learning portals: concept, rule, example, and exam tip.
                              </p>
                            </div>

                            <div className="mt-5 grid gap-5">
                              {selectedTopicContent.detailedConcepts.map(concept => (
                                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/[0.045]" key={concept.title}>
                                  <h4 className="text-lg font-black text-slate-950 dark:text-white">{concept.title}</h4>
                                  <p className="mt-2 text-sm font-semibold leading-7 text-slate-700 dark:text-slate-200">{concept.explanation}</p>

                                  <div className="mt-4 rounded-lg border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-slate-950/45">
                                    <p className="text-xs font-black uppercase tracking-[0.12em] text-slate-500">Rules to Remember</p>
                                    <div className="mt-3 grid gap-2 md:grid-cols-2">
                                      {concept.rules.map(rule => (
                                        <div className="flex gap-2 text-sm font-semibold leading-6 text-slate-700 dark:text-slate-200" key={rule}>
                                          <CheckCircle2 className="mt-1 shrink-0 text-[#04aa6d]" size={15} />
                                          <span>{rule}</span>
                                        </div>
                                      ))}
                                    </div>
                                  </div>

                                  <div className="mt-4 grid gap-3">
                                    {concept.examples.map((example, index) => (
                                      <div className="rounded-lg border border-blue-100 bg-blue-50 p-4 dark:border-blue-500/20 dark:bg-blue-500/10" key={example.question}>
                                        <p className="text-xs font-black uppercase tracking-[0.12em] text-blue-700 dark:text-blue-200">Worked Example {index + 1}</p>
                                        <p className="mt-2 text-sm font-black text-slate-950 dark:text-white">{example.question}</p>
                                        <SolutionText className="mt-2 text-sm font-semibold leading-7 text-slate-700 dark:text-slate-200">{example.solution}</SolutionText>
                                        <p className="mt-2 w-fit rounded-full bg-white px-3 py-1 text-xs font-black text-blue-700 ring-1 ring-blue-100 dark:bg-slate-950/60 dark:text-blue-200 dark:ring-blue-500/20">
                                          Answer: {example.answer}
                                        </p>
                                      </div>
                                    ))}
                                  </div>

                                  <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 dark:border-amber-500/20 dark:bg-amber-500/10">
                                    <p className="text-xs font-black uppercase tracking-[0.12em] text-amber-700 dark:text-amber-200">Exam Tip</p>
                                    <p className="mt-1 text-sm font-semibold leading-6 text-slate-700 dark:text-slate-200">{concept.examTip}</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        ) : null}

                        {selectedTopicContent.concepts && !selectedTopicContent.practiceSets ? (
                          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-950/50">
                            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-slate-200 pb-3 dark:border-white/10">
                              <div>
                                <p className="text-xs font-black uppercase tracking-[0.14em] text-[#04aa6d]">Concept Notes</p>
                                <h3 className="mt-1 text-xl font-black text-slate-950 dark:text-white">Number System Concepts with Examples</h3>
                              </div>
                              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-black text-slate-600 dark:bg-white/10 dark:text-slate-300">
                                Aptitude lesson format
                              </span>
                            </div>

                            <div className="mt-4 grid gap-4">
                              {selectedTopicContent.concepts.map(concept => (
                                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/[0.045]" key={concept.title}>
                                  <h4 className="text-base font-black text-slate-950 dark:text-white">{concept.title}</h4>
                                  <p className="mt-2 text-sm font-semibold leading-7 text-slate-700 dark:text-slate-200">{concept.explanation}</p>
                                  <div className="mt-3 grid gap-2 md:grid-cols-2">
                                    {concept.points.map(point => (
                                      <div className="flex gap-2 text-sm font-semibold leading-6 text-slate-700 dark:text-slate-200" key={point}>
                                        <CheckCircle2 className="mt-1 shrink-0 text-[#04aa6d]" size={15} />
                                        <span>{point}</span>
                                      </div>
                                    ))}
                                  </div>
                                  <div className="mt-4 rounded-md border border-emerald-200 bg-emerald-50 p-3 dark:border-emerald-500/20 dark:bg-emerald-500/10">
                                    <p className="text-xs font-black uppercase tracking-[0.12em] text-emerald-700 dark:text-emerald-200">Example</p>
                                    <p className="mt-2 text-sm font-black text-slate-950 dark:text-white">{concept.example.question}</p>
                                    <SolutionText className="mt-1 text-sm font-semibold leading-6 text-slate-700 dark:text-slate-200">{concept.example.solution}</SolutionText>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        ) : null}

                        {selectedTopicContent.solvedExamples && !selectedTopicContent.practiceSets ? (
                          <div className="rounded-lg border border-blue-200 bg-blue-50 p-5 dark:border-blue-500/20 dark:bg-blue-500/10">
                            <p className="text-xs font-black uppercase tracking-[0.14em] text-blue-700 dark:text-blue-200">Solved Examples</p>
                            <div className="mt-4 grid gap-3">
                              {selectedTopicContent.solvedExamples.map((example, index) => (
                                <div className="rounded-lg border border-blue-100 bg-white p-4 dark:border-blue-500/15 dark:bg-slate-950/50" key={example.question}>
                                  <p className="text-sm font-black text-slate-950 dark:text-white">Example {index + 1}: {example.question}</p>
                                  <SolutionText className="mt-2 text-sm font-semibold leading-6 text-slate-700 dark:text-slate-200">{example.solution}</SolutionText>
                                  <p className="mt-2 w-fit rounded-full bg-blue-100 px-3 py-1 text-xs font-black text-blue-700 dark:bg-blue-500/20 dark:text-blue-200">Answer: {example.answer}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        ) : null}

                        {selectedTopicContent.practiceExamples && !selectedTopicContent.practiceSets ? (
                          <div className="rounded-lg border border-amber-200 bg-amber-50 p-5 dark:border-amber-500/20 dark:bg-amber-500/10">
                            <p className="text-xs font-black uppercase tracking-[0.14em] text-amber-700 dark:text-amber-200">Practice Examples</p>
                            <div className="mt-4 grid gap-3 md:grid-cols-2">
                              {selectedTopicContent.practiceExamples.map((example, index) => (
                                <div className="rounded-lg border border-amber-100 bg-white p-4 dark:border-amber-500/15 dark:bg-slate-950/50" key={example.question}>
                                  <p className="text-sm font-black text-slate-950 dark:text-white">Q{index + 1}. {example.question}</p>
                                  <p className="mt-2 text-xs font-black uppercase tracking-[0.12em] text-amber-700 dark:text-amber-200">Answer: {example.answer}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        ) : null}

                        {selectedTopicPracticeSets.length ? (
                          <div className="grid gap-3">
                              {selectedTopicPracticeSets.map((set, setIndex) => (
                                <div
                                  className="scroll-mt-6 rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-slate-950/50"
                                  id={`subtopic-${getAnchorId(set.title)}`}
                                  key={set.title}
                                >
                                  <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-2 dark:border-white/10">
                                    <span className="rounded-full bg-slate-950 px-2.5 py-1 text-[11px] font-black text-white dark:bg-white dark:text-slate-950">
                                      Step {setIndex + 1}
                                    </span>
                                    <h4 className="text-[17px] font-black text-slate-950 dark:text-white">{set.title}</h4>
                                  </div>

                                  <div className="mt-3 grid items-start gap-3">
                                    {set.questions?.length && !set.solved?.length ? (
                                      <div className="grid gap-2">
                                        <p className="text-[11px] font-black uppercase tracking-[0.12em] text-slate-500">Practice Questions</p>
                                        <div className="grid gap-2 md:grid-cols-2">
                                          {set.questions.map((question, index) => (
                                            <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[13px] font-semibold leading-5 text-slate-800 dark:border-white/10 dark:bg-slate-950/45 dark:text-slate-100" key={question}>
                                              <span className="font-black text-slate-500 dark:text-slate-400">Q{index + 1}. </span>
                                              {question}
                                            </div>
                                          ))}
                                        </div>
                                      </div>
                                    ) : null}

                                    {set.solved?.length ? (
                                      <div className="grid gap-2">
                                        <p className="text-[11px] font-black uppercase tracking-[0.12em] text-blue-700 dark:text-blue-200">Examples</p>
                                        <div className="grid gap-3">
                                          {set.solved.map((example, index) => (
                                            <div className="rounded-lg border border-blue-100 bg-blue-50/70 p-4 shadow-sm dark:border-blue-500/20 dark:bg-blue-500/10" key={example.question}>
                                              <p className="text-[11px] font-black uppercase tracking-[0.12em] text-blue-700 dark:text-blue-200">Example {index + 1}</p>
                                              <p className="mt-1.5 text-base font-black leading-7 text-slate-950 dark:text-white">{example.question}</p>
                                              <SolutionText className="mt-3 text-[15px] font-semibold leading-7 text-slate-700 dark:text-slate-200">{example.solution}</SolutionText>
                                              <p className="mt-3 w-fit rounded-full bg-white px-3 py-1 text-xs font-black text-blue-700 ring-1 ring-blue-100 dark:bg-slate-950/60 dark:text-blue-200 dark:ring-blue-500/20">
                                                Answer: {example.answer}
                                              </p>
                                              {example.diagram ? (
                                                <div className="mt-3">
                                                  <DirectionSolutionDiagram diagram={example.diagram} />
                                                </div>
                                              ) : null}
                                            </div>
                                          ))}
                                        </div>
                                      </div>
                                    ) : null}
                                  </div>
                                </div>
                              ))}
                          </div>
                        ) : null}
                      </div>
                    ) : null}

                    <Button className="mt-7 rounded-lg bg-[#04aa6d] hover:bg-[#059862]" onClick={() => onStart({ testType: "Chapterwise" })}>
                      Start Practice <ArrowRight size={16} />
                    </Button>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {!tutorialTrack ? (
      <>
      {!isCompanyPageOpen ? (
      <>
      <motion.section
        className="relative z-10 scroll-mt-36 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-cyan-50/70 px-4 py-12 text-slate-950 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 dark:text-white sm:px-6 lg:scroll-mt-40 lg:px-8"
        id="performance-metrics"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.18 }}
        variants={stagger}
      >
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(14,165,233,0.08),transparent_38%,rgba(16,185,129,0.08)_72%,rgba(245,158,11,0.08))] dark:bg-[linear-gradient(120deg,rgba(14,165,233,0.14),transparent_38%,rgba(16,185,129,0.12)_72%,rgba(245,158,11,0.1))]" />
        <div className="relative mx-auto max-w-7xl">
          <motion.div className="flex flex-col gap-3 text-center" variants={fadeUp}>
            <span className="mx-auto inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/60 px-3.5 py-1.5 text-[10px] font-black uppercase tracking-[0.16em] text-slate-500 shadow-[0_14px_36px_-30px_rgba(15,23,42,0.6)] backdrop-blur-xl dark:border-white/10 dark:bg-white/8 dark:text-white/50">
              <Users size={12} />
              Performance Metrics
            </span>
            <h2 className="text-2xl font-black tracking-normal text-slate-950 dark:text-white sm:text-3xl">
              Know exactly where you stand
            </h2>
            <p className="mx-auto max-w-2xl text-sm font-semibold leading-6 text-slate-500 dark:text-white/55">
              Every attempt turns into clear placement signals: rank, accuracy, percentile, speed, and progress across aptitude sections.
            </p>
          </motion.div>

          <motion.div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3" variants={stagger}>
            {performanceMetrics.map(metric => (
              <motion.div
                className="group relative overflow-hidden rounded-2xl border border-white/70 bg-white/64 p-4 shadow-[0_24px_70px_-44px_rgba(15,23,42,0.55),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-2xl transition dark:border-white/10 dark:bg-white/[0.075] dark:shadow-[0_26px_80px_-48px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.08)]"
                key={metric.label}
                variants={fadeUp}
                whileHover={{ y: -6, rotateX: 2, rotateY: -2 }}
              >
                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${metric.color}`} />
                <div className="flex items-start justify-between gap-4">
                  <div className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${metric.iconBg} shadow-[inset_0_1px_0_rgba(255,255,255,0.5)]`}>
                    <metric.icon size={21} />
                  </div>
                  <span className={`rounded-full bg-gradient-to-r ${metric.color} px-3 py-1 text-xs font-black text-white shadow-[0_14px_28px_-20px_rgba(15,23,42,0.8)]`}>
                    {metric.value}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-black text-slate-950 dark:text-white">{metric.label}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-white/52">{metric.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      <section
        className="relative z-10 scroll-mt-36 bg-white px-4 py-10 dark:bg-slate-950 sm:px-6 lg:scroll-mt-40 lg:px-8"
        id="prep-feature-panel"
      >
        <div className="mx-auto max-w-7xl pb-9">
          <div className="flex gap-2 overflow-x-auto pb-4 md:hidden">
            {prepTabs.map(tab => (
              <button
                className={`shrink-0 rounded-full border px-3 py-2 text-xs font-black transition ${
                  activePrepTab === tab.label
                    ? "border-cyan-200 bg-cyan-50 text-cyan-700 dark:border-cyan-300/20 dark:bg-cyan-300/15 dark:text-cyan-100"
                    : "border-slate-200 bg-white/70 text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-white/50"
                }`}
                key={tab.label}
                onClick={() => openPrepTab(tab.label)}
                type="button"
              >
                {tab.label}
              </button>
            ))}
          </div>

          <motion.div
            className="relative overflow-hidden rounded-2xl border border-slate-200/70 bg-white/72 p-5 shadow-[0_26px_80px_-48px_rgba(15,23,42,0.5),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[0_26px_90px_-50px_rgba(0,0,0,0.95)] sm:p-6 lg:grid lg:grid-cols-[1.1fr_0.9fr] lg:gap-6"
            key={activeTab.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28 }}
          >
            <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${activeTab.accent}`} />
            <div>
              <div className="flex items-center gap-3">
                <span className={`grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${activeTab.accent} text-white shadow-[0_18px_34px_-24px_rgba(15,23,42,0.8)]`}>
                  <ActiveTabIcon size={21} />
                </span>
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.14em] text-slate-400 dark:text-white/40">{activeTab.label}</p>
                  <h2 className="text-xl font-black tracking-normal text-slate-950 dark:text-white sm:text-2xl">{activeTab.headline}</h2>
                </div>
              </div>
              <p className="mt-4 max-w-2xl text-sm font-semibold leading-6 text-slate-500 dark:text-white/55">{activeTab.text}</p>
              <div className="mt-5 grid gap-2 sm:grid-cols-3">
                {activeTab.bullets.map(item => (
                  <div className="flex items-start gap-2 rounded-xl border border-slate-100 bg-slate-50/70 p-3 text-sm font-bold text-slate-600 dark:border-white/10 dark:bg-white/[0.045] dark:text-white/60" key={item}>
                    <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-500" size={16} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              {activeTab.label === "Chapterwise Test" ? (
                <Button
                  className="mt-5 rounded-full px-5"
                  onClick={() => onStart({ testType: "Chapterwise" })}
                >
                  Start Chapter Test <ArrowRight size={16} />
                </Button>
              ) : null}
              {activeTab.label === "Full Mock Test" ? (
                <Button
                  className="mt-5 rounded-full px-5"
                  onClick={() => onStart({ testType: "Full Mock Test" })}
                >
                  Start Test <ArrowRight size={16} />
                </Button>
              ) : null}
              {activeTab.label === "Chapterwise Test" ? (
                <button
                  className="ml-3 mt-5 inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-blue-100 bg-white/80 px-5 text-sm font-black text-blue-700 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 dark:border-white/10 dark:bg-white/5 dark:text-blue-200"
                  onClick={() => document.getElementById("quant-roadmap")?.scrollIntoView({ behavior: "smooth", block: "start" })}
                  type="button"
                >
                  Explore Roadmap <BookOpen size={16} />
                </button>
              ) : null}
              {activeTab.label === "Module Wise Test" ? (
                <button
                  className="mt-5 inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-blue-100 bg-white/80 px-5 text-sm font-black text-blue-700 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 dark:border-white/10 dark:bg-white/5 dark:text-blue-200"
                  onClick={() => document.getElementById("quant-roadmap")?.scrollIntoView({ behavior: "smooth", block: "start" })}
                  type="button"
                >
                  View Module Tests <BookMarked size={16} />
                </button>
              ) : null}
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-3 lg:mt-0 lg:grid-cols-1">
              {activeTab.stats.map(([value, label]) => (
                <div className="rounded-xl border border-slate-100 bg-white/76 p-4 shadow-[0_16px_42px_-34px_rgba(15,23,42,0.55)] dark:border-white/10 dark:bg-slate-900/60" key={label}>
                  <p className="text-lg font-black text-slate-950 dark:text-white">{value}</p>
                  <p className="mt-1 text-[10px] font-black uppercase tracking-wide text-slate-400 dark:text-white/38">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-2 pb-7">
          {subjectPills.map((item, index) => (
            <span
              className={`rounded-full border px-3 py-1.5 text-xs font-black ${
                index === 0
                  ? "border-blue-100 bg-blue-50 text-blue-700 dark:border-blue-500/20 dark:bg-blue-500/15 dark:text-blue-200"
                  : index === 1
                    ? "border-emerald-100 bg-emerald-50 text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/15 dark:text-emerald-200"
                    : "border-amber-100 bg-amber-50 text-amber-700 dark:border-amber-500/20 dark:bg-amber-500/15 dark:text-amber-200"
              }`}
              key={item}
            >
              {item}
            </span>
          ))}
        </div>

        <div className="mx-auto grid max-w-7xl scroll-mt-36 gap-4 md:grid-cols-2 lg:scroll-mt-40 lg:grid-cols-4" id="our-services">
          {highlights.map(item => (
            <Card className="group border-slate-200/80 bg-white/90 p-5 shadow-[0_18px_46px_-36px_rgba(15,23,42,0.5)] transition hover:-translate-y-1 hover:border-cyan-200 hover:shadow-[0_24px_60px_-38px_rgba(8,47,73,0.45)] dark:border-white/10 dark:bg-slate-900/75" key={item.title}>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700 transition group-hover:scale-105 dark:bg-cyan-500/15 dark:text-cyan-200">
                <item.icon size={21} />
              </div>
              <h3 className="mt-4 text-base font-black">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{item.text}</p>
            </Card>
          ))}
        </div>

        <div className="mx-auto mt-8 grid max-w-7xl scroll-mt-36 gap-4 lg:scroll-mt-40 xl:grid-cols-[1.15fr_0.85fr]" id="technical-subjects">
          <Card className="border-slate-200/80 bg-white/92 p-5 shadow-[0_22px_62px_-44px_rgba(15,23,42,0.48)] dark:border-white/10 dark:bg-slate-900/78">
            <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.16em] text-emerald-600 dark:text-emerald-300">Technical subjects</p>
                <h2 className="mt-1 text-xl font-black text-slate-950 dark:text-white sm:text-2xl">Core CSE specialization preparation</h2>
              </div>
              <span className="w-fit rounded-full bg-emerald-50 px-3 py-1 text-xs font-black text-emerald-700 ring-1 ring-emerald-100 dark:bg-emerald-500/15 dark:text-emerald-200 dark:ring-emerald-500/20">
                One focused track
              </span>
            </div>
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {technicalSubjects.map(subject => (
                <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-white/10 dark:bg-white/[0.045]" key={subject.title}>
                  <div className="flex items-start gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-slate-950 text-white dark:bg-white dark:text-slate-950">
                      <subject.icon size={19} />
                    </span>
                    <div>
                      <h3 className="text-sm font-black text-slate-950 dark:text-white">{subject.title}</h3>
                      <p className="mt-1 text-xs font-semibold leading-5 text-slate-500 dark:text-slate-400">{subject.text}</p>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {subject.chips.map(chip => (
                      <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-black text-slate-600 ring-1 ring-slate-200 dark:bg-white/10 dark:text-slate-300 dark:ring-white/10" key={chip}>
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="scroll-mt-36 border-slate-200/80 bg-gradient-to-br from-white via-sky-50 to-emerald-50 p-5 shadow-[0_22px_62px_-44px_rgba(15,23,42,0.48)] dark:border-white/10 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950 lg:scroll-mt-40" id="interview-prep">
            <p className="text-xs font-black uppercase tracking-[0.16em] text-blue-600 dark:text-blue-300">Subject interview prep</p>
            <h2 className="mt-1 text-xl font-black text-slate-950 dark:text-white sm:text-2xl">Viva, technical, and HR-ready topics</h2>
            <p className="mt-2 text-sm font-semibold leading-6 text-slate-500 dark:text-slate-400">
              Prepare short explanations, concept clarity, and project-based answers for placement interview rounds.
            </p>
            <div className="mt-4 grid gap-2">
              {interviewPrepSubjects.map((item, index) => (
                <div className="flex items-center gap-2 rounded-xl border border-white/80 bg-white/82 px-3 py-2 text-sm font-bold text-slate-700 shadow-sm dark:border-white/10 dark:bg-white/[0.055] dark:text-slate-200" key={item}>
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-blue-600 text-[10px] font-black text-white">{index + 1}</span>
                  {item}
                </div>
              ))}
            </div>
          </Card>
        </div>

      </section>

      <section className="relative z-10 scroll-mt-36 bg-slate-50 px-4 py-12 dark:bg-slate-950 sm:px-6 lg:scroll-mt-40 lg:px-8" id="study-paths">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.16em] text-blue-600 dark:text-blue-300">Guided study paths</p>
              <h2 className="mt-2 text-2xl font-black text-slate-950 dark:text-white sm:text-3xl">Choose a placement-ready path</h2>
            </div>
            <p className="max-w-2xl text-sm font-semibold leading-6 text-slate-500 dark:text-slate-400">
              Structured routes for different preparation speeds, modules, practice volume, and progress indicators.
            </p>
          </div>

          <motion.div className="mt-7 grid gap-4 lg:grid-cols-3" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.16 }} variants={stagger}>
            {studyPaths.map(path => (
              <motion.div variants={fadeUp} key={path.title}>
                <Card className="h-full overflow-hidden border-slate-200/80 bg-white/88 p-5 shadow-[0_24px_70px_-46px_rgba(15,23,42,0.5)] backdrop-blur transition hover:-translate-y-1 dark:border-white/10 dark:bg-slate-900/74">
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white">
                      <Route size={21} />
                    </span>
                    <span className="rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-xs font-black text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/15 dark:text-emerald-200">{path.progress}% complete</span>
                  </div>
                  <h3 className="mt-4 text-lg font-black text-slate-950 dark:text-white">{path.title}</h3>
                  <div className="mt-3 grid grid-cols-2 gap-2 text-center">
                    <div className="rounded-xl bg-slate-50 p-2 dark:bg-white/5"><p className="text-sm font-black">{path.hours}h</p><p className="text-[10px] font-bold uppercase text-slate-400">Hours</p></div>
                    <div className="rounded-xl bg-slate-50 p-2 dark:bg-white/5"><p className="truncate text-sm font-black">{path.difficulty}</p><p className="text-[10px] font-bold uppercase text-slate-400">Level</p></div>
                  </div>
                  <div className="mt-4 h-2 rounded-full bg-slate-100 dark:bg-white/10">
                    <div className="h-full rounded-full bg-gradient-to-r from-blue-600 to-emerald-500" style={{ width: `${path.progress}%` }} />
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {path.modules.map(module => (
                      <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-black text-blue-700 dark:bg-blue-500/15 dark:text-blue-200" key={module}>{module}</span>
                    ))}
                  </div>
                  <div className="mt-5 grid gap-2">
                    {[
                      ["Quantitative Aptitude", "Quantitative Aptitude Prep Guide"],
                      ["Reasoning Ability", "Reasoning Prep Guide"],
                      ["Verbal Ability", "Verbal Ability Prep Roadmap"]
                    ].map(([sectionName, label]) => (
                      <button
                        className="min-h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 text-left text-xs font-black text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 dark:border-white/10 dark:bg-white/[0.055] dark:text-slate-200 dark:hover:bg-blue-500/10"
                        key={sectionName}
                        onClick={() => openStudyPathGuide(path, sectionName)}
                        type="button"
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <Button className="mt-5 w-full rounded-xl" onClick={() => openStudyPath(path)}>
                    {path.progress ? "Continue Path" : "Start Path"} <ArrowRight size={16} />
                  </Button>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {hasOpenedStudyPath ? (
        <section className="relative z-10 scroll-mt-36 bg-gradient-to-br from-slate-50 via-white to-cyan-50 px-4 py-10 text-slate-950 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 dark:text-white sm:px-6 lg:scroll-mt-40 lg:px-8" id="study-path-detail">
          <div className="mx-auto max-w-7xl">
            <motion.div initial="hidden" animate="visible" variants={stagger}>
              <motion.div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_22px_70px_-52px_rgba(15,23,42,0.55)] dark:border-white/10 dark:bg-slate-900/80" variants={fadeUp}>
                <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.16em] text-blue-600 dark:text-blue-300">Preparation syllabus</p>
                    <h2 className="mt-2 text-2xl font-black tracking-normal text-slate-950 dark:text-white">{selectedStudyPath.title}</h2>
                    <p className="mt-2 max-w-2xl text-sm font-semibold leading-6 text-slate-500 dark:text-slate-400">
                      Core module-wise syllabus for {selectedGuideSection}.
                    </p>
                  </div>
                  <div className="min-w-48">
                    <div className="flex items-center justify-between text-xs font-black uppercase tracking-wide text-slate-400">
                      <span>Progress</span>
                      <span className="text-emerald-600 dark:text-emerald-300">{selectedStudyPath.progress}%</span>
                    </div>
                    <div className="mt-2 h-2 rounded-full bg-slate-100 dark:bg-white/10">
                      <div className="h-full rounded-full bg-gradient-to-r from-blue-600 to-emerald-500" style={{ width: `${selectedStudyPath.progress}%` }} />
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div className="mt-5 grid gap-4" variants={stagger}>
                {selectedPathTracks.map(track => (
                  <motion.div variants={fadeUp} key={track.section}>
                    <Card className="scroll-mt-5 overflow-hidden border-slate-200/80 bg-white p-0 shadow-[0_14px_44px_-38px_rgba(15,23,42,0.38)] dark:border-white/10 dark:bg-slate-900/80" id={`path-guide-${track.section.toLowerCase().replaceAll(" ", "-")}`}>
                      <div className={`h-1 bg-gradient-to-r ${track.accent}`} />
                      <div className="p-3 sm:p-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <h3 className="text-lg font-black text-slate-950 dark:text-white">
                              {getPrepGuideTitle(track.section)}
                              <span className="font-semibold text-slate-500 dark:text-slate-400"> (Complete Syllabus Breakup & Preparation Plan)</span>
                            </h3>
                            <p className="mt-0.5 text-xs font-bold text-slate-500 dark:text-slate-400">
                              {track.section === "Quantitative Aptitude" ? "~80 Hrs | " : ""}{track.roadmap.length} modules
                            </p>
                          </div>
                          <Button
                            className="rounded-xl"
                            size="sm"
                            onClick={() => onStart({ testType: "Chapterwise" })}
                          >
                            Start Practice <ArrowRight size={15} />
                          </Button>
                        </div>

                        <div className="mt-3 grid gap-2.5">
                          {track.roadmap.map(module => (
                            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-2.5 dark:border-white/10 dark:bg-white/[0.045]" key={module.title}>
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex min-w-0 items-center gap-2.5">
                                  <span className="shrink-0 rounded-lg bg-slate-950 px-2.5 py-1.5 text-xs font-black uppercase tracking-wide text-white dark:bg-white dark:text-slate-950">
                                    {module.module.replace("Module ", "Module")}
                                  </span>
                                  <div className="min-w-0">
                                    <h4 className="truncate text-sm font-bold text-slate-600 dark:text-slate-300">{module.title}</h4>
                                    <p className="mt-0.5 text-[10px] font-black uppercase tracking-wide text-slate-400">{module.hours} hrs</p>
                                  </div>
                                </div>
                                <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-black text-slate-500 ring-1 ring-slate-200 dark:bg-white/10 dark:text-slate-300 dark:ring-white/10">
                                  {module.difficulty}
                                </span>
                              </div>

                              <div className="mt-2 grid gap-1.5 sm:grid-cols-2 xl:grid-cols-4">
                                {module.topics.map((topic, topicIndex) => {
                                  const badge = getWeightageBadge(topic.name);
                                  const isMockModule = module.module === "Module 6";
                                  return (
                                    <div className="min-w-0 rounded-lg border border-slate-200 bg-white px-3 py-2 dark:border-white/10 dark:bg-slate-950/60" key={topic.name}>
                                      <p className="min-w-0 text-sm leading-5 text-slate-800 dark:text-white" title={topic.name}>
                                        {isMockModule ? null : <span className="font-semibold text-slate-500 dark:text-slate-400">Chapter{topicIndex + 1} - </span>}
                                        <span className="font-black">{topic.name}</span>
                                      </p>
                                      <div className="mt-1.5 flex flex-wrap items-center gap-2">
                                        <span className="whitespace-nowrap text-[11px] font-bold text-slate-500 dark:text-slate-400">{topic.hours} hrs</span>
                                        <span className={`whitespace-nowrap rounded-full border px-2 py-0.5 text-[9px] font-black ${badge.className}`}>{badge.label}</span>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>

                              <div className="mt-2 rounded-lg border border-blue-100 bg-blue-50 px-2.5 py-2 dark:border-blue-500/20 dark:bg-blue-500/10">
                                <p className="text-xs font-black text-slate-900 dark:text-white">{module.revision.title}</p>
                                <p className="mt-1 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                                  {module.revision.duration} | {module.revision.questions} questions | Target {module.revision.targetAccuracy}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </section>
      ) : null}

      {!hasOpenedStudyPath ? (
        <section className="relative z-10 scroll-mt-36 bg-white px-4 py-12 dark:bg-slate-950 sm:px-6 lg:scroll-mt-40 lg:px-8" id="quant-roadmap">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.16em] text-emerald-600 dark:text-emerald-300">Prep guide syllabus</p>
              <h2 className="mt-2 text-2xl font-black text-slate-950 dark:text-white sm:text-3xl">Quant, reasoning, and verbal module roadmap</h2>
            </div>
            <p className="max-w-2xl text-sm font-semibold leading-6 text-slate-500 dark:text-slate-400">
              Every module ends with a mixed-topic module test. Module tests show duration, questions, target accuracy, and unlock status.
            </p>
          </div>

          <motion.div className="mt-7 grid gap-4 xl:grid-cols-2" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={stagger}>
            {syllabusRoadmaps.map(track => (
              <motion.div variants={fadeUp} key={track.section}>
                <Card className="h-full overflow-hidden border-slate-200/80 bg-white/92 p-0 shadow-[0_24px_70px_-48px_rgba(15,23,42,0.45)] dark:border-white/10 dark:bg-slate-900/75">
                  <div className={`h-1.5 bg-gradient-to-r ${track.accent}`} />
                  <div className="p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-black uppercase tracking-[0.16em] text-slate-400">Module-wise syllabus</p>
                        <h3 className="mt-1 text-xl font-black text-slate-950 dark:text-white">{track.section}</h3>
                        <p className="mt-2 max-w-xl text-sm font-semibold leading-6 text-slate-500 dark:text-slate-400">{track.description}</p>
                      </div>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-black text-slate-600 dark:bg-white/10 dark:text-slate-300">
                        {track.roadmap.length} Modules
                      </span>
                    </div>

                    <div className="mt-5 grid gap-3">
                      {track.roadmap.map(module => (
                        <div className="rounded-2xl border border-slate-100 bg-slate-50/72 p-3 dark:border-white/10 dark:bg-white/[0.045]" key={module.title}>
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                              <p className="text-[10px] font-black uppercase tracking-wide text-slate-400">{module.module} | {module.hours} hrs</p>
                              <h4 className="mt-1 text-base font-black text-slate-950 dark:text-white">{module.title}</h4>
                            </div>
                            <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-black text-slate-500 ring-1 ring-slate-200 dark:bg-white/10 dark:text-slate-300 dark:ring-white/10">
                              {module.difficulty}
                            </span>
                          </div>

                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {module.topics.map(topic => {
                              const badge = getWeightageBadge(topic.name);
                              return (
                                <span
                                  className={`rounded-full border px-2.5 py-1 text-[10px] font-black ${badge.className}`}
                                  key={topic.name}
                                  title={`${topic.hours} hrs`}
                                >
                                  {topic.name}
                                </span>
                              );
                            })}
                          </div>

                          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-dashed border-blue-200 bg-white/72 px-3 py-2 dark:border-blue-500/20 dark:bg-blue-500/10">
                            <div className="flex items-center gap-2">
                              <BookMarked className="text-blue-600 dark:text-blue-300" size={17} />
                              <div>
                                <p className="text-xs font-black text-slate-950 dark:text-white">{module.revision.title}</p>
                                <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                                  {module.revision.duration} | {module.revision.questions} questions | Target {module.revision.targetAccuracy}
                                </p>
                              </div>
                            </div>
                            <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-black ${module.completion >= 70 ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-200" : "bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-300"}`}>
                              {module.completion >= 70 ? <CheckCircle2 size={12} /> : <Lock size={12} />}
                              {module.completion >= 70 ? "Unlocked" : "Locked"}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      ) : null}

      </>
      ) : null}

      {renderCompanyPrepSection(isCompanyPageOpen ? "relative z-10 min-h-screen bg-slate-50 px-4 pb-12 pt-32 dark:bg-slate-950 sm:px-6 lg:px-8" : undefined)}

      </>
      ) : null}
    </main>
  );
}
