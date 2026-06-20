export const sectionLabels = {
  Quantitative: "Quant",
  "Logical Reasoning": "Reasoning",
  Verbal: "Verbal",
  "Quantitative Aptitude": "Quant",
  "Pseudo Code": "Pseudo",
  "Puzzle Solving": "Puzzle",
  "English Grammar": "Grammar",
  "English Writing": "Writing",
  Coding: "Coding",
  "Abstract Reasoning": "Abstract",
  "Technical Assessment": "Technical",
  "Communication Skills": "Communication",
  "Behavioral Profiling": "Behavioral",
  "System Design": "System Design",
  "Computer Science": "CS",
  "Leadership Principles": "Leadership",
  "Object Oriented Design": "OOD",
  "Debugging": "Debugging",
  "Product Thinking": "Product",
  "Backend Systems": "Backend",
  "API Design": "API Design",
  "Functional Programming": "Functional",
  "Scalable Design": "Scale"
};

export const companyPyqTests = [
  {
    company: "TCS",
    category: "Mass Recruiter",
    difficulty: "Moderate",
    durationMinutes: 190,
    sections: ["Quantitative", "Logical Reasoning", "Verbal", "Coding"],
    chapters: ["Number System", "Time and Work", "Series", "Grammar", "Advanced Quantitative", "Advanced Reasoning", "Advanced Coding"],
    overview: "Foundation and Advanced NQT practice for Ninja, Digital, and Prime preparation.",
    accent: "from-blue-600 to-cyan-500",
    parts: [
      {
        id: "foundation",
        label: "TCS NQT Part A: Foundation",
        shortLabel: "Foundation",
        difficulty: "Moderate",
        durationMinutes: 75,
        sections: ["Quantitative", "Logical Reasoning", "Verbal"],
        chapters: ["Number System", "Time and Work", "Series", "Grammar"],
        overview: "Numerical Ability, Reasoning Ability, and Verbal Ability.",
        rows: [
          { label: "Verbal Ability", section: "Verbal", questions: 25, duration: "25 mins" },
          { label: "Reasoning Ability", section: "Logical Reasoning", questions: 20, duration: "25 mins" },
          { label: "Numerical Ability", section: "Quantitative", questions: 20, duration: "25 mins" }
        ]
      },
      {
        id: "advanced",
        label: "TCS NQT Part B: Advanced",
        shortLabel: "Advanced",
        difficulty: "Difficult",
        durationMinutes: 115,
        sections: ["Quantitative", "Logical Reasoning", "Coding"],
        chapters: ["Advanced Quantitative", "Advanced Reasoning", "Advanced Coding"],
        overview: "Advanced Quantitative, Advanced Reasoning, and coding readiness.",
        rows: [
          { label: "Section 1: Advanced Quantitative + Reasoning", section: "Quantitative + Logical Reasoning", chapter: "Advanced Quantitative, Advanced Reasoning", questions: "14-16", duration: "25 mins" },
          { label: "Section 2: Advanced Coding", section: "Coding", chapter: "Advanced Coding", questions: 2, duration: "90 mins" }
        ],
        sectionParts: [
          {
            id: "advanced-section-1",
            label: "TCS NQT Part B: Advanced - Section 1",
            shortLabel: "Advanced Section 1",
            advancedSectionId: "section-1",
            difficulty: "Difficult",
            durationMinutes: 25,
            sections: ["Quantitative", "Logical Reasoning"],
            chapters: ["Advanced Quantitative", "Advanced Reasoning"],
            overview: "Advanced Quantitative and Advanced Reasoning with one shared 25-minute timer.",
            rows: [
              { label: "Advanced Quantitative + Reasoning", section: "Quantitative + Logical Reasoning", chapter: "Advanced Quantitative, Advanced Reasoning", questions: "14-16", duration: "25 mins" }
            ],
            nextSectionId: "advanced-section-2"
          },
          {
            id: "advanced-section-2",
            label: "TCS NQT Part B: Advanced - Section 2",
            shortLabel: "Advanced Section 2",
            advancedSectionId: "section-2",
            difficulty: "Difficult",
            durationMinutes: 90,
            sections: ["Coding"],
            chapters: ["Advanced Coding"],
            overview: "Advanced Coding with an independent 90-minute timer.",
            rows: [
              { label: "Advanced Coding", section: "Coding", chapter: "Advanced Coding", questions: 2, duration: "90 mins" }
            ]
          }
        ]
      }
    ]
  },
  {
    company: "Infosys",
    category: "Mass Recruiter",
    difficulty: "Moderate",
    durationMinutes: 120,
    sections: ["Logical Reasoning", "Quantitative Aptitude", "Verbal", "Pseudo Code", "Puzzle Solving", "English Grammar", "English Writing"],
    chapters: ["Logical Ability", "Quantitative Aptitude", "Verbal Ability", "Pseudo Code", "Puzzle Solving", "English Grammar", "English Writing"],
    overview: "Updated online assessment with reasoning, quantitative aptitude, verbal, pseudo code, puzzles, grammar, and writing.",
    accent: "from-emerald-600 to-teal-500",
    rows: [
      { label: "Logical Ability", section: "Logical Reasoning", chapter: "Logical Ability", questions: 15, duration: "25 mins" },
      { label: "Quantitative Aptitude", section: "Quantitative Aptitude", chapter: "Quantitative Aptitude", questions: 10, duration: "35 mins" },
      { label: "Verbal Ability", section: "Verbal", chapter: "Verbal Ability", questions: 20, duration: "20 mins" },
      { label: "Pseudo Code", section: "Pseudo Code", chapter: "Pseudo Code", questions: 5, duration: "10 mins" },
      { label: "Puzzle Solving", section: "Puzzle Solving", chapter: "Puzzle Solving", questions: 4, duration: "10 mins" },
      { label: "English Grammar", section: "English Grammar", chapter: "English Grammar", questions: 5, duration: "10 mins" },
      { label: "English Writing", section: "English Writing", chapter: "English Writing", questions: 1, duration: "10 mins" }
    ]
  },
  {
    company: "Wipro",
    category: "Mass Recruiter",
    difficulty: "Easy to Moderate",
    durationMinutes: 128,
    sections: ["Quantitative", "Logical Reasoning", "Verbal", "English Writing", "Coding"],
    chapters: ["Quantitative Ability", "Logical Ability", "Verbal Ability", "Written Communication", "Coding"],
    overview: "Elite/NTH-style graduate hiring with aptitude, written communication, coding, and interview stages.",
    accent: "from-violet-600 to-fuchsia-500",
    rows: [
      { label: "Quantitative Ability", section: "Quantitative", chapter: "Quantitative Ability", questions: 16, duration: "16 mins" },
      { label: "Logical Ability", section: "Logical Reasoning", chapter: "Logical Ability", questions: 14, duration: "18 mins" },
      { label: "Verbal Ability", section: "Verbal", chapter: "Verbal Ability", questions: 22, duration: "14 mins" },
      { label: "Written Communication", section: "English Writing", chapter: "Written Communication", questions: 1, duration: "20 mins" },
      { label: "Coding", section: "Coding", chapter: "Coding", questions: 2, duration: "60 mins" }
    ]
  },
  {
    company: "Accenture",
    category: "Mass Recruiter",
    difficulty: "Moderate",
    durationMinutes: 135,
    sections: ["Verbal", "Logical Reasoning", "Abstract Reasoning", "Technical Assessment", "Coding"],
    chapters: ["English Ability", "Critical Reasoning and Problem Solving", "Abstract Reasoning", "Technical Assessment", "Coding"],
    overview: "Multi-gate fresher hiring with cognitive, technical, coding, communication, and interview stages.",
    accent: "from-orange-500 to-rose-500",
    rows: [
      { label: "Cognitive Assessment", section: "Verbal", chapter: "English Ability", questions: 50, duration: "50 mins" },
      { label: "Technical Assessment", section: "Technical Assessment", chapter: "Technical Assessment", questions: 40, duration: "40 mins" },
      { label: "Coding", section: "Coding", chapter: "Coding", questions: 2, duration: "45 mins" }
    ]
  },
  {
    company: "Cognizant",
    category: "Mass Recruiter",
    difficulty: "Moderate",
    durationMinutes: 278,
    countLabel: "Questions / Tasks",
    durationLabel: "Up to 278 mins",
    sections: ["Verbal", "Logical Reasoning", "Quantitative", "Technical Assessment"],
    chapters: ["Communication Skills", "Verbal Ability", "Logical Reasoning", "Quantitative Aptitude", "Technical Assessment"],
    overview: "GenC-style hiring with 60-question communication screening, 80-question aptitude assessment, technical cluster assessment, and interview stages.",
    accent: "from-sky-600 to-indigo-600",
    rows: [
      { label: "Communication Assessment", section: "Verbal", chapter: "Communication Skills", questions: 60, duration: "58 mins" },
      { label: "Numerical Ability", section: "Quantitative", chapter: "Quantitative Aptitude", questions: 25, duration: "35 mins" },
      { label: "Logical Reasoning", section: "Logical Reasoning", chapter: "Logical Reasoning", questions: 35, duration: "45 mins" },
      { label: "Verbal Ability", section: "Verbal", chapter: "Verbal Ability", questions: 20, duration: "20 mins" },
      { label: "Technical Assessment", section: "Technical Assessment", chapter: "Technical Assessment", questions: 3, duration: "105-120 mins" },
      { label: "Technical + HR Interview", section: "Technical Assessment", chapter: "Technical Assessment", questions: "discussion", duration: "scheduled" }
    ]
  },
  {
    company: "Capgemini",
    category: "Mass Recruiter",
    difficulty: "Moderate",
    durationMinutes: 145,
    countLabel: "Items / Tasks",
    durationLabel: "145 mins",
    sections: ["Pseudo Code", "Logical Reasoning", "Verbal", "Behavioral Profiling", "Coding"],
    chapters: ["Pseudo Code", "Game Based Aptitude", "English Communication", "Behavioral Profiling", "Coding"],
    overview: "Exceller-style hiring with technical/pseudocode MCQs, English communication, game-based cognitive assessment, behavioral profiling, coding for higher tracks, and interviews.",
    accent: "from-cyan-600 to-blue-700",
    rows: [
      { label: "Technical MCQ + Pseudocode", section: "Pseudo Code", chapter: "Pseudo Code", questions: 40, duration: "40-50 mins" },
      { label: "English Communication", section: "Verbal", chapter: "English Communication", questions: 30, duration: "30 mins" },
      { label: "Game-Based Cognitive Assessment", section: "Logical Reasoning", chapter: "Game Based Aptitude", questions: 4, duration: "20-30 mins" },
      { label: "Behavioral / PowerSkills", section: "Behavioral Profiling", chapter: "Behavioral Profiling", questions: 100, duration: "20-25 mins" },
      { label: "Coding Round", section: "Coding", chapter: "Coding", questions: 2, duration: "45 mins" }
    ]
  },
  {
    company: "Deloitte",
    category: "Mass Recruiter",
    difficulty: "Moderate to Difficult",
    durationMinutes: 90,
    countLabel: "Questions / Tasks",
    durationLabel: "90 mins",
    sections: ["Quantitative", "Logical Reasoning", "Verbal", "Technical Assessment", "Coding"],
    chapters: ["Analytical Aptitude", "Logical Reasoning", "English Proficiency", "Technical Assessment", "Coding"],
    overview: "Deloitte NLA-style campus practice with 67 questions/tasks across aptitude, English, technical skills, coding, and interview follow-up.",
    accent: "from-lime-600 to-emerald-600",
    rows: [
      { label: "Quantitative Aptitude", section: "Quantitative", chapter: "Analytical Aptitude", questions: 10, duration: "90 mins overall" },
      { label: "Logical Reasoning", section: "Logical Reasoning", chapter: "Logical Reasoning", questions: 12, duration: "90 mins overall" },
      { label: "English Proficiency", section: "Verbal", chapter: "English Proficiency", questions: 13, duration: "90 mins overall" },
      { label: "Technical Skills", section: "Technical Assessment", chapter: "Technical Assessment", questions: 30, duration: "90 mins overall" },
      { label: "Coding", section: "Coding", chapter: "Coding", questions: 2, duration: "90 mins overall" }
    ]
  },
  {
    company: "HCLTech",
    category: "Mass Recruiter",
    difficulty: "Moderate",
    durationMinutes: 95,
    countLabel: "Questions / Tasks",
    durationLabel: "95 mins",
    sections: ["Quantitative", "Logical Reasoning", "Verbal", "Technical Assessment", "Coding"],
    chapters: ["Quantitative Aptitude", "Logical Reasoning", "Verbal Ability", "Technical Assessment", "Coding"],
    overview: "HCLTech-style assessment with quant, reasoning, verbal, computer fundamentals, coding, and interview readiness.",
    accent: "from-blue-700 to-sky-500",
    rows: [
      { label: "Quantitative Aptitude", section: "Quantitative", chapter: "Quantitative Aptitude", questions: 15, duration: "15 mins" },
      { label: "Logical Reasoning", section: "Logical Reasoning", chapter: "Logical Reasoning", questions: 15, duration: "15 mins" },
      { label: "Verbal Ability", section: "Verbal", chapter: "Verbal Ability", questions: 15, duration: "15 mins" },
      { label: "Computer Fundamentals", section: "Technical Assessment", chapter: "Technical Assessment", questions: 30, duration: "30 mins" },
      { label: "Technical / Coding", section: "Coding", chapter: "Coding", questions: 2, duration: "20 mins" },
      { label: "Technical + HR Interview", section: "Technical Assessment", chapter: "Technical Assessment", questions: "discussion", duration: "scheduled" }
    ]
  },
  {
    company: "Tech Mahindra",
    category: "Mass Recruiter",
    difficulty: "Moderate",
    durationMinutes: 155,
    countLabel: "Questions / Tasks",
    durationLabel: "155 mins approx",
    sections: ["Quantitative", "Logical Reasoning", "Verbal", "English Writing", "Behavioral Profiling", "Pseudo Code", "Technical Assessment", "Coding"],
    chapters: ["Quantitative Aptitude", "Logical Reasoning", "Verbal Ability", "Written Communication", "Behavioral Profiling", "Pseudo Code", "Technical Assessment", "Coding"],
    overview: "Tech Mahindra ELTP-style multi-round assessment with aptitude, essay, psychometric, technical MCQs, coding, and communication stages.",
    accent: "from-red-600 to-rose-500",
    rows: [
      { label: "Logical Reasoning", section: "Logical Reasoning", chapter: "Logical Reasoning", questions: 12, duration: "15 mins" },
      { label: "Quantitative Aptitude", section: "Quantitative", chapter: "Quantitative Aptitude", questions: 12, duration: "15 mins" },
      { label: "Verbal Ability", section: "Verbal", chapter: "Verbal Ability", questions: 12, duration: "15 mins" },
      { label: "Essay / Story Writing", section: "English Writing", chapter: "Written Communication", questions: 1, duration: "15-25 mins" },
      { label: "Psychometric / Personality", section: "Behavioral Profiling", chapter: "Behavioral Profiling", questions: 72, duration: "15 mins" },
      { label: "Computer Programming MCQs", section: "Pseudo Code", chapter: "Pseudo Code", questions: 12, duration: "15 mins" },
      { label: "Computer Science MCQs", section: "Technical Assessment", chapter: "Technical Assessment", questions: 12, duration: "15 mins" },
      { label: "Automata / Coding", section: "Coding", chapter: "Coding", questions: 2, duration: "45 mins" },
      { label: "Interview", section: "Technical Assessment", chapter: "Technical Assessment", questions: "discussion", duration: "scheduled" }
    ]
  },
  {
    company: "LTIMindtree",
    category: "Mass Recruiter",
    difficulty: "Moderate to Difficult",
    durationMinutes: 180,
    countLabel: "Questions / Tasks",
    durationLabel: "180 mins approx",
    sections: ["Quantitative", "Logical Reasoning", "Verbal", "Coding"],
    chapters: ["Quantitative Aptitude", "Logical Reasoning", "Verbal Ability", "Coding"],
    overview: "LTIMindtree-style assessment with 50 aptitude questions plus four coding problems across implementation, DSA, and advanced algorithms.",
    accent: "from-indigo-600 to-blue-500",
    rows: [
      { label: "English Communication", section: "Verbal", chapter: "Verbal Ability", questions: 20, duration: "20 mins" },
      { label: "Quantitative Ability", section: "Quantitative", chapter: "Quantitative Aptitude", questions: 15, duration: "20 mins" },
      { label: "Logical Reasoning", section: "Logical Reasoning", chapter: "Logical Reasoning", questions: 15, duration: "20 mins" },
      { label: "Technical Coding", section: "Coding", chapter: "Coding", questions: 4, duration: "120 mins" }
    ]
  },
  {
    company: "Amazon",
    category: "Product Based",
    difficulty: "Difficult",
    durationMinutes: 120,
    countLabel: "Practice Items",
    displayCount: "2 coding + sim",
    displayCountLabel: "Real pattern",
    durationLabel: "Role based",
    sections: ["Coding", "Technical Assessment", "System Design", "Leadership Principles"],
    chapters: ["Coding", "Data Structures", "System Design", "Leadership Principles"],
    overview: "Role-based product hiring practice focused on DSA, coding rounds, system design, leadership principles, and bar-raiser style interviews.",
    accent: "from-amber-500 to-orange-600",
    rows: [
      { label: "Coding Practice", section: "Coding", chapter: "Coding", questions: 10, duration: "role based" },
      { label: "Data Structures", section: "Technical Assessment", chapter: "Data Structures", questions: 10, duration: "role based" },
      { label: "System Design", section: "System Design", chapter: "System Design", questions: 5, duration: "role based" },
      { label: "Leadership Principles", section: "Leadership Principles", chapter: "Leadership Principles", questions: 5, duration: "behavioral" }
    ]
  },
  {
    company: "Microsoft",
    category: "Product Based",
    difficulty: "Difficult",
    durationMinutes: 120,
    countLabel: "Practice Items",
    displayCount: "No fixed count",
    displayCountLabel: "Real pattern",
    durationLabel: "Role based",
    sections: ["Coding", "Technical Assessment", "System Design", "Computer Science"],
    chapters: ["Coding", "Data Structures", "System Design", "Computer Science"],
    overview: "Product engineering practice for DSA, problem solving, design discussion, project depth, and collaborative interview rounds.",
    accent: "from-sky-500 to-emerald-500",
    rows: [
      { label: "Coding Practice", section: "Coding", chapter: "Coding", questions: 10, duration: "role based" },
      { label: "Data Structures", section: "Technical Assessment", chapter: "Data Structures", questions: 10, duration: "role based" },
      { label: "System Design", section: "System Design", chapter: "System Design", questions: 5, duration: "role based" },
      { label: "CS Fundamentals", section: "Computer Science", chapter: "Computer Science", questions: 5, duration: "role based" }
    ]
  },
  {
    company: "Google",
    category: "Product Based",
    difficulty: "Difficult",
    durationMinutes: 120,
    countLabel: "Practice Items",
    displayCount: "No fixed count",
    displayCountLabel: "Real pattern",
    durationLabel: "Role based",
    sections: ["Coding", "Technical Assessment", "System Design", "Computer Science"],
    chapters: ["Coding", "Data Structures", "System Design", "Computer Science"],
    overview: "Product hiring practice centered on DSA, algorithms, coding clarity, system thinking, and Googleyness-style behavioral discussion.",
    accent: "from-blue-500 to-red-500",
    rows: [
      { label: "Coding Practice", section: "Coding", chapter: "Coding", questions: 12, duration: "role based" },
      { label: "Data Structures", section: "Technical Assessment", chapter: "Data Structures", questions: 10, duration: "role based" },
      { label: "System Design", section: "System Design", chapter: "System Design", questions: 6, duration: "role based" }
    ]
  },
  {
    company: "Adobe",
    category: "Product Based",
    difficulty: "Difficult",
    durationMinutes: 120,
    countLabel: "Practice Items",
    displayCount: "Varies by role",
    displayCountLabel: "Real pattern",
    durationLabel: "Role based",
    sections: ["Coding", "Technical Assessment", "Object Oriented Design", "System Design"],
    chapters: ["Coding", "Data Structures", "Object Oriented Design", "System Design"],
    overview: "Product engineering practice for DSA, coding, object-oriented design, project discussion, and role-specific interviews.",
    accent: "from-red-600 to-pink-500",
    rows: [
      { label: "Coding Practice", section: "Coding", chapter: "Coding", questions: 10, duration: "role based" },
      { label: "Data Structures", section: "Technical Assessment", chapter: "Data Structures", questions: 10, duration: "role based" },
      { label: "Object-Oriented Design", section: "Object Oriented Design", chapter: "Object Oriented Design", questions: 5, duration: "role based" }
    ]
  },
  {
    company: "Zoho",
    category: "Product Based",
    difficulty: "Moderate to Difficult",
    durationMinutes: 180,
    countLabel: "Practice Items",
    displayCount: "Multi-round",
    displayCountLabel: "Real pattern",
    durationLabel: "Multi-round",
    sections: ["Coding", "Technical Assessment", "Debugging"],
    chapters: ["Coding", "Data Structures", "Debugging"],
    overview: "Product-company hiring practice for aptitude, programming, advanced coding, technical discussion, and HR conversation.",
    accent: "from-emerald-600 to-lime-500",
    rows: [
      { label: "Coding Practice", section: "Coding", chapter: "Coding", questions: 15, duration: "multi-round" },
      { label: "Data Structures", section: "Technical Assessment", chapter: "Data Structures", questions: 10, duration: "multi-round" },
      { label: "Debugging", section: "Debugging", chapter: "Debugging", questions: 5, duration: "multi-round" }
    ]
  },
  {
    company: "Freshworks",
    category: "Product Based",
    difficulty: "Moderate to Difficult",
    durationMinutes: 120,
    countLabel: "Practice Items",
    displayCount: "No fixed count",
    displayCountLabel: "Real pattern",
    durationLabel: "Role based",
    sections: ["Coding", "Debugging", "Product Thinking"],
    chapters: ["Coding", "Debugging", "Product Thinking"],
    overview: "SaaS product hiring practice for coding, debugging, product thinking, project discussion, and engineering interviews.",
    accent: "from-green-600 to-teal-500",
    rows: [
      { label: "Coding / Debugging", section: "Coding", chapter: "Coding", questions: 10, duration: "role based" },
      { label: "Debugging", section: "Debugging", chapter: "Debugging", questions: 10, duration: "role based" },
      { label: "Product / System Thinking", section: "Product Thinking", chapter: "Product Thinking", questions: 5, duration: "role based" }
    ]
  },
  {
    company: "Flipkart",
    category: "Startup / New-Age Product",
    difficulty: "Difficult",
    durationMinutes: 120,
    countLabel: "Practice Items",
    displayCount: "No fixed count",
    displayCountLabel: "Real pattern",
    durationLabel: "Role based",
    sections: ["Coding", "Technical Assessment", "Scalable Design"],
    chapters: ["Coding", "Data Structures", "Scalable Design"],
    overview: "New-age product hiring practice for DSA, coding, scalable design, projects, and problem-solving interviews.",
    accent: "from-yellow-500 to-blue-500",
    rows: [
      { label: "Coding Practice", section: "Coding", chapter: "Coding", questions: 12, duration: "role based" },
      { label: "Data Structures", section: "Technical Assessment", chapter: "Data Structures", questions: 10, duration: "role based" },
      { label: "Scalable Design", section: "Scalable Design", chapter: "Scalable Design", questions: 6, duration: "role based" }
    ]
  },
  {
    company: "Razorpay",
    category: "Startup / New-Age Product",
    difficulty: "Difficult",
    durationMinutes: 120,
    countLabel: "Practice Items",
    displayCount: "No fixed count",
    displayCountLabel: "Real pattern",
    durationLabel: "Role based",
    sections: ["Coding", "Backend Systems", "API Design"],
    chapters: ["Coding", "Backend Systems", "API Design"],
    overview: "Fintech product hiring practice for coding, backend fundamentals, APIs, distributed systems, and ownership discussion.",
    accent: "from-blue-700 to-indigo-500",
    rows: [
      { label: "Coding / Backend Practice", section: "Coding", chapter: "Coding", questions: 10, duration: "role based" },
      { label: "Backend Systems", section: "Backend Systems", chapter: "Backend Systems", questions: 12, duration: "role based" },
      { label: "System / API Design", section: "API Design", chapter: "API Design", questions: 8, duration: "role based" }
    ]
  },
  {
    company: "PhonePe",
    category: "Startup / New-Age Product",
    difficulty: "Difficult",
    durationMinutes: 120,
    countLabel: "Practice Items",
    displayCount: "No fixed count",
    displayCountLabel: "Real pattern",
    durationLabel: "Role based",
    sections: ["Coding", "Backend Systems", "System Design"],
    chapters: ["Coding", "Backend Systems", "System Design"],
    overview: "Fintech product hiring practice for DSA, coding speed, backend reliability, system design, and engineering interviews.",
    accent: "from-purple-700 to-violet-500",
    rows: [
      { label: "Coding Practice", section: "Coding", chapter: "Coding", questions: 14, duration: "role based" },
      { label: "Backend Systems", section: "Backend Systems", chapter: "Backend Systems", questions: 12, duration: "role based" },
      { label: "System Design", section: "System Design", chapter: "System Design", questions: 7, duration: "role based" }
    ]
  },
  {
    company: "Juspay",
    category: "Startup / New-Age Product",
    difficulty: "Difficult",
    durationMinutes: 120,
    countLabel: "Practice Items",
    displayCount: "No fixed count",
    displayCountLabel: "Real pattern",
    durationLabel: "Role based",
    sections: ["Coding", "Functional Programming", "System Design"],
    chapters: ["Coding", "Functional Programming", "System Design"],
    overview: "Payments product hiring practice for functional problem solving, coding, backend fundamentals, and system-thinking interviews.",
    accent: "from-slate-700 to-cyan-600",
    rows: [
      { label: "Coding / Problem Solving", section: "Coding", chapter: "Coding", questions: 16, duration: "role based" },
      { label: "Functional Programming", section: "Functional Programming", chapter: "Functional Programming", questions: 14, duration: "role based" },
      { label: "Architecture Thinking", section: "System Design", chapter: "System Design", questions: 10, duration: "role based" }
    ]
  }
];

export function getSectionLabel(section) {
  return sectionLabels[section] || section;
}

export function getCompanyDifficultyLevels(companyTest) {
  if (companyTest.difficulty.includes("Easy")) return ["Easy", "Moderate"];
  if (companyTest.difficulty.includes("Difficult")) return ["Moderate", "Difficult"];
  return ["Moderate"];
}

function isRealCompanyPyq(question, companyTest) {
  const sourceType = String(question.sourceType || "").toLowerCase();
  const company = String(question.company || "").trim().toLowerCase();
  const targetCompany = String(companyTest.company || "").trim().toLowerCase();

  return (
    question.isPyq === true &&
    question.difficultyVerified === true &&
    company === targetCompany &&
    (sourceType === "real-pyq" || sourceType === "pyq")
  );
}

export function getCompanyQuestionSet(questions, companyTest) {
  const companySections = new Set(companyTest.sections);
  const companyChapters = new Set(companyTest.chapters);
  const difficultySet = new Set(
    companyTest.parts
      ? companyTest.parts.flatMap(part => getCompanyDifficultyLevels(part))
      : getCompanyDifficultyLevels(companyTest)
  );
  const partSet = companyTest.parts ? new Set(companyTest.parts.map(part => part.id)) : null;

  return questions.filter(question =>
    isRealCompanyPyq(question, companyTest) &&
    (!companyTest.partId || question.nqtPart === companyTest.partId) &&
    (!partSet || partSet.has(question.nqtPart)) &&
    companySections.has(question.section) &&
    companyChapters.has(question.chapter) &&
    difficultySet.has(question.difficulty)
  );
}
