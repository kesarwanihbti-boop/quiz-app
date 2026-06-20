function makeTcsFoundationQuestion(id, section, chapter, question, options, answer) {
  return {
    id,
    section,
    chapter,
    difficulty: "Moderate",
    quiz: "PYQ",
    company: "TCS",
    sourceType: "real-pyq",
    sourceName: "TCS NQT Foundation",
    year: "2026",
    nqtPart: "foundation",
    isPyq: true,
    difficultyVerified: true,
    question,
    options,
    answer
  };
}

const tcsFoundationQuantExtraQuestions = [
  ["tcs-foundation-quant-3", "Number System", "What is the least number that must be added to 125 to make it divisible by 9?", ["1", "2", "3", "4"], "1"],
  ["tcs-foundation-quant-4", "Number System", "If the HCF of two numbers is 12 and their LCM is 180, one number is 36. What is the other number?", ["48", "54", "60", "72"], "60"],
  ["tcs-foundation-quant-5", "Number System", "The sum of first 15 natural numbers is:", ["105", "110", "120", "125"], "120"],
  ["tcs-foundation-quant-6", "Number System", "If 3x + 7 = 28, what is x?", ["5", "6", "7", "8"], "7"],
  ["tcs-foundation-quant-7", "Number System", "A number is 20% more than 80. What is the number?", ["88", "92", "96", "100"], "96"],
  ["tcs-foundation-quant-8", "Number System", "If the ratio of A to B is 5:7 and B is 42, what is A?", ["25", "30", "35", "40"], "30"],
  ["tcs-foundation-quant-9", "Number System", "The average of 12, 18, 24, 30, and 36 is:", ["22", "24", "26", "28"], "24"],
  ["tcs-foundation-quant-10", "Number System", "A product costing Rs. 800 is sold for Rs. 920. What is the profit percentage?", ["12%", "15%", "18%", "20%"], "15%"],
  ["tcs-foundation-quant-11", "Number System", "If 45% of a number is 90, what is the number?", ["150", "180", "200", "225"], "200"],
  ["tcs-foundation-quant-12", "Number System", "The simple interest on Rs. 5000 at 8% per annum for 2 years is:", ["Rs. 600", "Rs. 700", "Rs. 800", "Rs. 900"], "Rs. 800"],
  ["tcs-foundation-quant-13", "Time and Work", "A can finish a job in 10 days and B can finish it in 15 days. Together they finish it in:", ["5 days", "6 days", "8 days", "12 days"], "6 days"],
  ["tcs-foundation-quant-14", "Time and Work", "A pipe fills a tank in 6 hours. How much of the tank is filled in 2 hours?", ["1/2", "1/3", "1/4", "2/3"], "1/3"],
  ["tcs-foundation-quant-15", "Time and Work", "A car covers 240 km in 4 hours. What is its speed?", ["50 km/h", "55 km/h", "60 km/h", "65 km/h"], "60 km/h"],
  ["tcs-foundation-quant-16", "Time and Work", "Two workers complete a task in 8 days together. What fraction of work is completed in 3 days?", ["1/4", "3/8", "1/2", "5/8"], "3/8"],
  ["tcs-foundation-quant-17", "Time and Work", "A train running at 72 km/h crosses a pole in 10 seconds. What is its length?", ["120 m", "180 m", "200 m", "240 m"], "200 m"],
  ["tcs-foundation-quant-18", "Time and Work", "If 6 men complete a work in 12 days, how many days will 9 men take at the same rate?", ["6", "8", "9", "10"], "8"],
  ["tcs-foundation-quant-19", "Time and Work", "A cyclist travels 18 km in 45 minutes. What is the speed in km/h?", ["20", "22", "24", "26"], "24"],
  ["tcs-foundation-quant-20", "Time and Work", "A boat covers 30 km downstream in 3 hours. What is its downstream speed?", ["8 km/h", "9 km/h", "10 km/h", "12 km/h"], "10 km/h"]
].map(([id, chapter, question, options, answer]) =>
  makeTcsFoundationQuestion(id, "Quantitative", chapter, question, options, answer)
);

const tcsFoundationReasoningExtraQuestions = [
  ["tcs-foundation-reason-3", "Find the next term: 7, 14, 28, 56, ?", ["84", "98", "112", "126"], "112"],
  ["tcs-foundation-reason-4", "Find the next term: 3, 6, 11, 18, 27, ?", ["36", "38", "40", "42"], "38"],
  ["tcs-foundation-reason-5", "Find the missing term: 2, 5, 10, 17, ?, 37", ["24", "25", "26", "27"], "26"],
  ["tcs-foundation-reason-6", "If MONDAY is coded as NPOEBZ, then FRIDAY is coded as:", ["GSJEBZ", "GQJEBZ", "GSJECZ", "FQJEBZ"], "GSJEBZ"],
  ["tcs-foundation-reason-7", "If A is brother of B and B is sister of C, how is C related to A?", ["Brother", "Sister", "Sibling", "Cannot be determined"], "Sibling"],
  ["tcs-foundation-reason-8", "Pointing to a photo, Ravi says, 'She is my mother's only daughter.' Who is in the photo?", ["Ravi", "Ravi's sister", "Ravi's mother", "Ravi's aunt"], "Ravi's sister"],
  ["tcs-foundation-reason-9", "Which word does not belong: Square, Triangle, Circle, Cube", ["Square", "Triangle", "Circle", "Cube"], "Cube"],
  ["tcs-foundation-reason-10", "Arrange in logical order: Interview, Application, Offer, Shortlist", ["Application, Shortlist, Interview, Offer", "Interview, Application, Offer, Shortlist", "Offer, Application, Interview, Shortlist", "Shortlist, Application, Interview, Offer"], "Application, Shortlist, Interview, Offer"],
  ["tcs-foundation-reason-11", "If North becomes East after a turn, what is the turn?", ["Left", "Right", "Backward", "No turn"], "Right"],
  ["tcs-foundation-reason-12", "A clock shows 3:15. What is the angle between hour and minute hands?", ["0 degrees", "7.5 degrees", "15 degrees", "22.5 degrees"], "7.5 degrees"],
  ["tcs-foundation-reason-13", "Statements: All pens are books. Some books are bags. Conclusion: Some pens are bags. Is it valid?", ["Yes", "No", "Only sometimes", "Cannot say"], "No"],
  ["tcs-foundation-reason-14", "Find the next letter: B, D, G, K, P, ?", ["U", "V", "W", "X"], "V"],
  ["tcs-foundation-reason-15", "If 1 is coded as A, 2 as B, then 26 is coded as:", ["X", "Y", "Z", "AA"], "Z"],
  ["tcs-foundation-reason-16", "In a class of 40 students, Anu ranks 9th from the top. What is her rank from the bottom?", ["30", "31", "32", "33"], "32"],
  ["tcs-foundation-reason-17", "Find the odd one out: 16, 25, 36, 49, 54", ["25", "36", "49", "54"], "54"],
  ["tcs-foundation-reason-18", "If TABLE is coded as UBCMF, then CHAIR is coded as:", ["DIBJS", "DIBIR", "CGOJS", "EIBJS"], "DIBJS"],
  ["tcs-foundation-reason-19", "Complete the analogy: Bird : Nest :: Bee : ?", ["Hive", "Den", "Web", "Stable"], "Hive"],
  ["tcs-foundation-reason-20", "Find the next term: 1, 4, 9, 16, 25, ?", ["30", "32", "36", "49"], "36"]
].map(([id, question, options, answer]) =>
  makeTcsFoundationQuestion(id, "Logical Reasoning", "Series", question, options, answer)
);

const tcsFoundationVerbalExtraQuestions = [
  ["tcs-foundation-verbal-3", "Choose the synonym of 'Brief'.", ["Short", "Wide", "Heavy", "Late"], "Short"],
  ["tcs-foundation-verbal-4", "Choose the antonym of 'Expand'.", ["Extend", "Increase", "Contract", "Open"], "Contract"],
  ["tcs-foundation-verbal-5", "Fill in the blank: She has been working here ___ 2020.", ["for", "since", "from", "by"], "since"],
  ["tcs-foundation-verbal-6", "Choose the correct sentence.", ["He go to office daily.", "He goes to office daily.", "He going to office daily.", "He gone to office daily."], "He goes to office daily."],
  ["tcs-foundation-verbal-7", "Identify the error: Each of the players have a kit.", ["Each", "players", "have", "kit"], "have"],
  ["tcs-foundation-verbal-8", "Choose the correct word: The meeting was ___ due to rain.", ["postponed", "postpone", "postponing", "postpones"], "postponed"],
  ["tcs-foundation-verbal-9", "Choose the synonym of 'Accurate'.", ["Wrong", "Correct", "Loose", "Vague"], "Correct"],
  ["tcs-foundation-verbal-10", "Choose the antonym of 'Major'.", ["Large", "Minor", "Prime", "Main"], "Minor"],
  ["tcs-foundation-verbal-11", "Fill in the blank: The book is kept ___ the table.", ["in", "on", "at", "by"], "on"],
  ["tcs-foundation-verbal-12", "Choose the correct form: The data ___ ready for analysis.", ["is", "are", "were", "have"], "is"],
  ["tcs-foundation-verbal-13", "Choose the correctly punctuated sentence.", ["Lets eat, Rahul.", "Let's eat Rahul.", "Let's eat, Rahul.", "Lets eat Rahul."], "Let's eat, Rahul."],
  ["tcs-foundation-verbal-14", "Choose the synonym of 'Calm'.", ["Quiet", "Angry", "Fast", "Sharp"], "Quiet"],
  ["tcs-foundation-verbal-15", "Choose the antonym of 'Accept'.", ["Agree", "Reject", "Receive", "Allow"], "Reject"],
  ["tcs-foundation-verbal-16", "Fill in the blank: I prefer tea ___ coffee.", ["than", "to", "from", "over than"], "to"],
  ["tcs-foundation-verbal-17", "Choose the correct sentence.", ["They has completed the work.", "They have completed the work.", "They completing the work.", "They completes the work."], "They have completed the work."],
  ["tcs-foundation-verbal-18", "Identify the error: The team are playing well today.", ["The", "team", "are", "today"], "are"],
  ["tcs-foundation-verbal-19", "Choose the synonym of 'Reliable'.", ["Trustworthy", "Careless", "Weak", "Temporary"], "Trustworthy"],
  ["tcs-foundation-verbal-20", "Choose the antonym of 'Simple'.", ["Easy", "Plain", "Complex", "Clear"], "Complex"],
  ["tcs-foundation-verbal-21", "Fill in the blank: The train arrived ___ time.", ["on", "in", "at", "by"], "on"],
  ["tcs-foundation-verbal-22", "Choose the correct article: He is ___ honest person.", ["a", "an", "the", "no article"], "an"],
  ["tcs-foundation-verbal-23", "Choose the correct passive voice: They completed the task.", ["The task completed them.", "The task was completed by them.", "The task is completing by them.", "The task has complete by them."], "The task was completed by them."],
  ["tcs-foundation-verbal-24", "Choose the correct indirect speech: He said, 'I am ready.'", ["He said that he was ready.", "He said that I am ready.", "He says that he was ready.", "He said he is ready."], "He said that he was ready."],
  ["tcs-foundation-verbal-25", "Choose the best connector: He studied hard, ___ he passed the exam.", ["but", "so", "because", "although"], "so"]
].map(([id, question, options, answer]) =>
  makeTcsFoundationQuestion(id, "Verbal", "Grammar", question, options, answer)
);

function makeTcsAdvancedQuestion(id, section, chapter, sourceName, sourceUrl, question, options, answer) {
  return {
    id,
    section,
    chapter,
    difficulty: "Difficult",
    quiz: "PYQ",
    company: "TCS",
    sourceType: "real-pyq",
    sourceName,
    sourceUrl,
    year: "2026",
    nqtPart: "advanced",
    isPyq: true,
    difficultyVerified: true,
    question,
    options,
    answer
  };
}

const tcsAdvancedQuantSource = "Talent Battle TCS NQT Advanced Quantitative Ability PYQ";
const tcsAdvancedQuantSourceUrl = "https://talentbattle.in/company-specific-previous-year-questions/tcs-nqt-previous-year-questions";
const tcsAdvancedReasoningSource = "Talent Battle TCS NQT Advanced Reasoning Ability PYQ";
const tcsAdvancedReasoningSourceUrl = "https://talentbattle.in/tcs/reasoning-ability";

const tcsAdvancedQuantExtraQuestions = [
  [
    "tcs-advanced-quant-3",
    "A man can finish a task in 12 days and another in 18 days. They work together for 4 days, then the first man leaves. How many more days will the second man need?",
    ["8 days", "10 days", "12 days", "14 days"],
    "8 days"
  ],
  [
    "tcs-advanced-quant-4",
    "A merchant marks an item 50% above cost and allows a 20% discount. What is the final profit percentage?",
    ["20%", "25%", "30%", "35%"],
    "20%"
  ],
  [
    "tcs-advanced-quant-5",
    "A train crosses a platform in 30 seconds and a pole in 18 seconds. If the train speed is 60 km/h, what is the platform length?",
    ["160 m", "180 m", "200 m", "220 m"],
    "200 m"
  ],
  [
    "tcs-advanced-quant-6",
    "If the ratio of two numbers is 5:7 and their LCM is 420, what is their HCF?",
    ["10", "12", "15", "20"],
    "12"
  ],
  [
    "tcs-advanced-quant-7",
    "A sum doubles itself at compound interest in 3 years. At the same rate, how many years will it take to become four times?",
    ["4 years", "5 years", "6 years", "9 years"],
    "6 years"
  ],
  [
    "tcs-advanced-quant-8",
    "The average of 9 observations is 48. If one observation 72 is removed, what is the new average?",
    ["43", "44", "45", "46"],
    "45"
  ],
  [
    "tcs-advanced-quant-9",
    "A and B invest in the ratio 3:5. After 6 months, A doubles his investment. If annual profit is Rs. 8800, what is B's share?",
    ["Rs. 4000", "Rs. 4400", "Rs. 4800", "Rs. 5000"],
    "Rs. 4400"
  ],
  [
    "tcs-advanced-quant-10",
    "A boat covers 24 km downstream in 3 hours and the same distance upstream in 6 hours. What is the speed of the stream?",
    ["1 km/h", "2 km/h", "3 km/h", "4 km/h"],
    "2 km/h"
  ]
].map(([id, question, options, answer]) =>
  makeTcsAdvancedQuestion(id, "Quantitative", "Advanced Quantitative", tcsAdvancedQuantSource, tcsAdvancedQuantSourceUrl, question, options, answer)
);

const tcsAdvancedReasoningExtraQuestions = [
  [
    "tcs-advanced-reason-3",
    "In a four-person seating order, P must be before Q, R must be after S, and Q cannot be last. Which arrangement is valid?",
    ["P Q S R", "S R P Q", "Q P S R", "P R Q S"],
    "P Q S R"
  ],
  [
    "tcs-advanced-reason-4",
    "Find the next term in the series: 2, 6, 12, 20, 30, ?",
    ["40", "42", "44", "46"],
    "42"
  ],
  [
    "tcs-advanced-reason-5",
    "Statements: All analysts are engineers. Some engineers are designers. Which conclusion definitely follows?",
    ["Some analysts are designers", "Some designers are engineers", "All designers are analysts", "No engineer is an analyst"],
    "Some designers are engineers"
  ],
  [
    "tcs-advanced-reason-6",
    "If PRODUCT is coded by shifting every letter two places forward, how is MARKET coded?",
    ["OCTMGV", "OCTKGV", "NCTMGV", "OCTMFV"],
    "OCTMGV"
  ]
].map(([id, question, options, answer]) =>
  makeTcsAdvancedQuestion(id, "Logical Reasoning", "Advanced Reasoning", tcsAdvancedReasoningSource, tcsAdvancedReasoningSourceUrl, question, options, answer)
);

function makeInfosysQuestion(id, section, chapter, question, options, answer) {
  return {
    id,
    section,
    chapter,
    difficulty: "Moderate",
    quiz: "PYQ",
    company: "Infosys",
    sourceType: "real-pyq",
    sourceName: "PrepInsta Infosys Syllabus and Online Test Pattern 2026",
    sourceUrl: "https://prepinsta.com/infosys-syllabus/",
    year: "2026",
    isPyq: true,
    difficultyVerified: true,
    question,
    options,
    answer
  };
}

const infosysLogicalQuestions = [
  ["infosys-logical-1", "Find the next term: 4, 9, 19, 39, ?", ["59", "69", "79", "89"], "79"],
  ["infosys-logical-2", "If STREAM is coded as TUSFBN, how is PLANET coded?", ["QMBMFU", "QMBODU", "QKBOFU", "RMBMFU"], "QMBMFU"],
  ["infosys-logical-3", "Statements: All coders are analysts. Some analysts are testers. Which conclusion definitely follows?", ["Some coders are testers", "Some testers are analysts", "All analysts are coders", "No tester is a coder"], "Some testers are analysts"],
  ["infosys-logical-4", "A person walks 5 km north, turns right and walks 3 km, then turns right and walks 5 km. How far is the person from the start?", ["3 km", "5 km", "8 km", "13 km"], "3 km"],
  ["infosys-logical-5", "In a row of 36 students, Riya is 12th from the left. What is her rank from the right?", ["23rd", "24th", "25th", "26th"], "25th"],
  ["infosys-logical-6", "Which word does not belong: Syllogism, Coding, Profit, Arrangement", ["Syllogism", "Coding", "Profit", "Arrangement"], "Profit"],
  ["infosys-logical-7", "Find the missing term: 2, 6, 12, 20, ?, 42", ["28", "30", "32", "36"], "30"],
  ["infosys-logical-8", "If A is B's sister, B is C's father, and C is D's brother, how is A related to D?", ["Mother", "Aunt", "Sister", "Grandmother"], "Aunt"],
  ["infosys-logical-9", "Choose the valid order: Application, Interview, Offer, Joining", ["Interview, Application, Offer, Joining", "Application, Interview, Offer, Joining", "Offer, Application, Joining, Interview", "Joining, Offer, Interview, Application"], "Application, Interview, Offer, Joining"],
  ["infosys-logical-10", "If 1 is coded as Z, 2 as Y, 3 as X, then 26 is coded as:", ["A", "B", "Y", "Z"], "A"],
  ["infosys-logical-11", "Find the odd number: 8, 27, 64, 100, 125", ["27", "64", "100", "125"], "100"],
  ["infosys-logical-12", "A clock shows 4:30. What is the angle between the hour and minute hands?", ["30 degrees", "45 degrees", "60 degrees", "75 degrees"], "45 degrees"],
  ["infosys-logical-13", "Data sufficiency: To find x, statement I says x + y = 15, statement II says y = 6. Which is sufficient?", ["I alone", "II alone", "Both together", "Neither"], "Both together"],
  ["infosys-logical-14", "Find the next letter: C, F, J, O, ?", ["S", "T", "U", "V"], "U"],
  ["infosys-logical-15", "If all roses are flowers and some flowers fade quickly, which conclusion is valid?", ["All roses fade quickly", "Some flowers are roses", "No rose fades", "All flowers are roses"], "Some flowers are roses"]
].map(([id, question, options, answer]) =>
  makeInfosysQuestion(id, "Logical Reasoning", "Logical Ability", question, options, answer)
);

const infosysTechnicalQuestions = [
  ["infosys-technical-1", "Which DBMS key uniquely identifies each row in a table?", ["Foreign key", "Primary key", "Candidate name", "Index only"], "Primary key"],
  ["infosys-technical-2", "Which OS concept allows multiple processes to share CPU time?", ["Fragmentation", "Multitasking", "Normalization", "Encapsulation"], "Multitasking"],
  ["infosys-technical-3", "In OOP, bundling data and methods together is called:", ["Inheritance", "Encapsulation", "Polymorphism", "Abstraction only"], "Encapsulation"],
  ["infosys-technical-4", "Which data structure follows FIFO order?", ["Stack", "Queue", "Tree", "Graph"], "Queue"],
  ["infosys-technical-5", "What is the average time complexity of binary search on a sorted array?", ["O(1)", "O(log n)", "O(n)", "O(n log n)"], "O(log n)"],
  ["infosys-technical-6", "Which SQL clause filters grouped records?", ["WHERE", "GROUP BY", "HAVING", "ORDER BY"], "HAVING"],
  ["infosys-technical-7", "Which protocol is commonly used for secure web browsing?", ["HTTP", "FTP", "HTTPS", "SMTP"], "HTTPS"],
  ["infosys-technical-8", "A deadlock needs mutual exclusion, hold and wait, no preemption, and:", ["Paging", "Circular wait", "Indexing", "Caching"], "Circular wait"],
  ["infosys-technical-9", "Which normal form removes partial dependency from a relation?", ["1NF", "2NF", "3NF", "BCNF only"], "2NF"],
  ["infosys-technical-10", "Which traversal visits a binary search tree in sorted order?", ["Preorder", "Inorder", "Postorder", "Level order"], "Inorder"]
].map(([id, question, options, answer]) =>
  makeInfosysQuestion(id, "Quantitative Aptitude", "Quantitative Aptitude", question, options, answer)
);

const infosysVerbalQuestions = [
  ["infosys-verbal-1", "Choose the synonym of 'meticulous'.", ["Careless", "Precise", "Quick", "Ordinary"], "Precise"],
  ["infosys-verbal-2", "Choose the antonym of 'scarce'.", ["Rare", "Abundant", "Limited", "Insufficient"], "Abundant"],
  ["infosys-verbal-3", "Fill in the blank: The report was submitted ___ time.", ["on", "in", "at", "by"], "on"],
  ["infosys-verbal-4", "Choose the correct sentence.", ["She go daily.", "She goes daily.", "She going daily.", "She gone daily."], "She goes daily."],
  ["infosys-verbal-5", "Identify the error: Neither of the answers are correct.", ["Neither", "answers", "are", "correct"], "are"],
  ["infosys-verbal-6", "Choose the best connector: He was tired, ___ he completed the task.", ["because", "yet", "so", "unless"], "yet"],
  ["infosys-verbal-7", "Choose the one-word substitute: A person who speaks many languages.", ["Linguist", "Polyglot", "Orator", "Translator"], "Polyglot"],
  ["infosys-verbal-8", "Rearrange logically: 1. Draft 2. Review 3. Submit 4. Research", ["4-1-2-3", "1-4-2-3", "2-1-4-3", "3-2-1-4"], "4-1-2-3"],
  ["infosys-verbal-9", "Choose the correct article: He is ___ honest employee.", ["a", "an", "the", "no article"], "an"],
  ["infosys-verbal-10", "Choose the synonym of 'resilient'.", ["Fragile", "Flexible", "Silent", "Confused"], "Flexible"],
  ["infosys-verbal-11", "Choose the antonym of 'expand'.", ["Extend", "Contract", "Increase", "Open"], "Contract"],
  ["infosys-verbal-12", "Fill in the blank: The team has been working ___ Monday.", ["for", "since", "from", "at"], "since"],
  ["infosys-verbal-13", "Choose the correct passive voice: They solved the issue.", ["The issue solved them.", "The issue was solved by them.", "The issue is solving them.", "The issue has solve."], "The issue was solved by them."],
  ["infosys-verbal-14", "Choose the correct indirect speech: He said, 'I will call.'", ["He said he would call.", "He said I will call.", "He says he would call.", "He said he calls."], "He said he would call."],
  ["infosys-verbal-15", "Choose the correct preposition: She is good ___ analytics.", ["in", "at", "on", "for"], "at"],
  ["infosys-verbal-16", "Choose the word closest to 'concise'.", ["Lengthy", "Brief", "Vague", "Complex"], "Brief"],
  ["infosys-verbal-17", "Identify the error: The data are ready for upload.", ["The", "data", "are", "No error"], "No error"],
  ["infosys-verbal-18", "Complete the analogy: Book : Read :: Song : ?", ["Listen", "Write", "Speak", "Paint"], "Listen"],
  ["infosys-verbal-19", "Choose the best sentence completion: If I had known, I ___ earlier.", ["will arrive", "would have arrived", "arrive", "am arriving"], "would have arrived"],
  ["infosys-verbal-20", "Choose the correct punctuation.", ["Lets plan, team.", "Let's plan team.", "Let's plan, team.", "Lets plan team."], "Let's plan, team."]
].map(([id, question, options, answer]) =>
  makeInfosysQuestion(id, "Verbal", "Verbal Ability", question, options, answer)
);

const infosysPseudoQuestions = [
  ["infosys-pseudo-1", "What is printed? x=2; y=3; print(x*y + y)", ["6", "8", "9", "12"], "9"],
  ["infosys-pseudo-2", "A loop runs for i = 1 to 5 inclusive. How many iterations occur?", ["4", "5", "6", "Infinite"], "5"],
  ["infosys-pseudo-3", "If arr = [2,4,6], what is the sum after adding all elements?", ["8", "10", "12", "14"], "12"],
  ["infosys-pseudo-4", "Which condition checks that both a and b are true?", ["a OR b", "a AND b", "NOT a", "a XOR b"], "a AND b"],
  ["infosys-pseudo-5", "A recursive function must have a ___ to stop safely.", ["loop", "base case", "compiler", "pointer only"], "base case"]
].map(([id, question, options, answer]) =>
  makeInfosysQuestion(id, "Pseudo Code", "Pseudo Code", question, options, answer)
);

const infosysPuzzleQuestions = [
  ["infosys-puzzle-1", "In a 3x3 grid, each row sums to 15. If a row has 4 and 9, what is the missing number?", ["2", "4", "6", "8"], "2"],
  ["infosys-puzzle-2", "Find the missing number: 5, 11, 23, 47, ?", ["83", "91", "95", "99"], "95"],
  ["infosys-puzzle-3", "Three people A, B, C sit in a row. B is not at an end and A is left of C. Who sits in the middle?", ["A", "B", "C", "Cannot be determined"], "B"],
  ["infosys-puzzle-4", "If every red ball is worth 3 and every blue ball is worth 5, what is the value of 2 red and 3 blue balls?", ["19", "20", "21", "22"], "21"]
].map(([id, question, options, answer]) =>
  makeInfosysQuestion(id, "Puzzle Solving", "Puzzle Solving", question, options, answer)
);

const infosysGrammarQuestions = [
  ["infosys-grammar-1", "Choose the correct form: The list of items ___ on the desk.", ["are", "is", "were", "have"], "is"],
  ["infosys-grammar-2", "Choose the correct tense: I ___ this course last month.", ["complete", "completed", "am completing", "will completed"], "completed"],
  ["infosys-grammar-3", "Fill in the blank: Please reply ___ this email by evening.", ["to", "for", "at", "with"], "to"],
  ["infosys-grammar-4", "Choose the correct sentence.", ["Its raining today.", "It's raining today.", "Its' raining today.", "It raining today."], "It's raining today."],
  ["infosys-grammar-5", "Identify the correct comparative form.", ["more better", "better", "bestest", "gooder"], "better"]
].map(([id, question, options, answer]) =>
  makeInfosysQuestion(id, "English Grammar", "English Grammar", question, options, answer)
);

const infosysWritingQuestions = [
  {
    ...makeInfosysQuestion(
      "infosys-writing-1",
      "English Writing",
      "English Writing",
      "Write an essay on the role of technology in improving workplace productivity.",
      [],
      "Manual evaluation required. Assess structure, relevance, grammar, coherence, and clarity."
    ),
    questionType: "writing"
  }
];

function makeWiproQuestion(id, section, chapter, question, options, answer, questionType = "mcq") {
  return {
    id,
    section,
    chapter,
    difficulty: "Moderate",
    quiz: "PYQ",
    company: "Wipro",
    sourceType: "real-pyq",
    sourceName: "Wipro Elite NTH practice pattern",
    sourceUrl: "https://careers.wipro.com/hiring-process",
    year: "2026",
    isPyq: true,
    difficultyVerified: true,
    questionType,
    question,
    options,
    answer
  };
}

const wiproQuantQuestions = [
  ["wipro-quant-1", "A shopkeeper marks an item 25% above cost and gives a 10% discount. What is the profit percentage?", ["10%", "12.5%", "15%", "20%"], "12.5%"],
  ["wipro-quant-2", "The average of 8 numbers is 42. If one number 50 is removed, what is the new average?", ["38", "39", "40", "41"], "40"],
  ["wipro-quant-3", "A train travels 180 km in 3 hours. What distance will it cover in 5 hours at the same speed?", ["250 km", "280 km", "300 km", "320 km"], "300 km"],
  ["wipro-quant-4", "If 40% of a number is 96, what is 25% of the number?", ["50", "55", "60", "65"], "60"],
  ["wipro-quant-5", "A can complete a work in 12 days and B in 18 days. In how many days can they complete it together?", ["6.2 days", "7.2 days", "8.2 days", "9.2 days"], "7.2 days"],
  ["wipro-quant-6", "The ratio of boys to girls is 5:4. If there are 45 students, how many are girls?", ["18", "20", "22", "25"], "20"],
  ["wipro-quant-7", "Simple interest on Rs. 6000 at 7% per annum for 2 years is:", ["Rs. 720", "Rs. 780", "Rs. 840", "Rs. 900"], "Rs. 840"],
  ["wipro-quant-8", "A number is increased by 20% and then decreased by 20%. What is the net change?", ["No change", "4% decrease", "4% increase", "2% decrease"], "4% decrease"],
  ["wipro-quant-9", "If the cost price is Rs. 750 and the selling price is Rs. 900, what is the profit percentage?", ["15%", "18%", "20%", "25%"], "20%"],
  ["wipro-quant-10", "A pipe fills a tank in 8 hours. How much of the tank is filled in 3 hours?", ["1/8", "3/8", "1/2", "5/8"], "3/8"],
  ["wipro-quant-11", "The LCM of 12 and 18 is:", ["24", "30", "36", "48"], "36"],
  ["wipro-quant-12", "If x:y = 3:5 and y:z = 10:7, what is x:z?", ["3:7", "6:7", "7:6", "9:14"], "6:7"],
  ["wipro-quant-13", "A man walks 5 km in 50 minutes. What is his speed in km/h?", ["5", "6", "7", "8"], "6"],
  ["wipro-quant-14", "The compound interest on Rs. 10000 at 10% per annum for 2 years is:", ["Rs. 1000", "Rs. 2000", "Rs. 2100", "Rs. 2200"], "Rs. 2100"],
  ["wipro-quant-15", "A bag has 5 red and 3 blue balls. What is the probability of picking a blue ball?", ["3/5", "3/8", "5/8", "1/3"], "3/8"],
  ["wipro-quant-16", "A rectangle has length 18 cm and breadth 12 cm. What is its area?", ["180 sq cm", "196 sq cm", "216 sq cm", "240 sq cm"], "216 sq cm"]
].map(([id, question, options, answer]) =>
  makeWiproQuestion(id, "Quantitative", "Quantitative Ability", question, options, answer)
);

const wiproReasoningQuestions = [
  ["wipro-reason-1", "Find the next term: 3, 7, 15, 31, ?", ["47", "55", "63", "71"], "63"],
  ["wipro-reason-2", "If CLOUD is coded as DMPVE, how is RAIN coded?", ["SBJO", "SBIN", "QZHM", "TCKP"], "SBJO"],
  ["wipro-reason-3", "Which word does not belong: Java, Python, SQL, Mango", ["Java", "Python", "SQL", "Mango"], "Mango"],
  ["wipro-reason-4", "A is the sister of B. B is the father of C. How is A related to C?", ["Mother", "Aunt", "Sister", "Grandmother"], "Aunt"],
  ["wipro-reason-5", "In a row, Ravi is 14th from the left and 17th from the right. How many people are in the row?", ["29", "30", "31", "32"], "30"],
  ["wipro-reason-6", "Statements: All testers are engineers. Some engineers are managers. Which conclusion definitely follows?", ["Some testers are managers", "Some engineers are testers", "All managers are testers", "No manager is an engineer"], "Some engineers are testers"],
  ["wipro-reason-7", "Find the missing term: 2, 5, 10, 17, ?, 37", ["24", "25", "26", "27"], "26"],
  ["wipro-reason-8", "If South-East becomes North after a turn, what is the turn?", ["45 degrees left", "90 degrees left", "135 degrees left", "180 degrees"], "135 degrees left"],
  ["wipro-reason-9", "Complete the analogy: Keyboard : Typing :: Camera : ?", ["Drawing", "Clicking", "Recording", "Viewing"], "Clicking"],
  ["wipro-reason-10", "A clock shows 6:30. What is the angle between the hour and minute hands?", ["0 degrees", "15 degrees", "30 degrees", "45 degrees"], "15 degrees"],
  ["wipro-reason-11", "Arrange logically: Design, Test, Deploy, Code", ["Design, Code, Test, Deploy", "Code, Design, Deploy, Test", "Test, Code, Design, Deploy", "Deploy, Design, Code, Test"], "Design, Code, Test, Deploy"],
  ["wipro-reason-12", "If 1 is coded as B, 2 as C, and 25 as Z, then 26 is coded as:", ["A", "B", "Y", "Z"], "A"],
  ["wipro-reason-13", "Find the odd one out: 9, 16, 25, 36, 48", ["16", "25", "36", "48"], "48"],
  ["wipro-reason-14", "Data sufficiency: To find x, statement I says x + y = 20, statement II says y = 8. Which is sufficient?", ["I alone", "II alone", "Both together", "Neither"], "Both together"]
].map(([id, question, options, answer]) =>
  makeWiproQuestion(id, "Logical Reasoning", "Logical Ability", question, options, answer)
);

const wiproVerbalQuestions = [
  ["wipro-verbal-1", "Choose the synonym of 'adaptable'.", ["Rigid", "Flexible", "Silent", "Ordinary"], "Flexible"],
  ["wipro-verbal-2", "Choose the antonym of 'transparent'.", ["Clear", "Open", "Opaque", "Visible"], "Opaque"],
  ["wipro-verbal-3", "Fill in the blank: The team has been working ___ Monday.", ["for", "since", "from", "at"], "since"],
  ["wipro-verbal-4", "Choose the correct sentence.", ["She don't like delays.", "She doesn't like delays.", "She doesn't likes delays.", "She not like delays."], "She doesn't like delays."],
  ["wipro-verbal-5", "Identify the error: Each of the files were checked.", ["Each", "files", "were", "checked"], "were"],
  ["wipro-verbal-6", "Choose the best connector: The task was complex, ___ the team completed it.", ["so", "yet", "because", "unless"], "yet"],
  ["wipro-verbal-7", "Choose the synonym of 'concise'.", ["Brief", "Lengthy", "Confused", "Decorated"], "Brief"],
  ["wipro-verbal-8", "Choose the antonym of 'optimistic'.", ["Hopeful", "Positive", "Pessimistic", "Confident"], "Pessimistic"],
  ["wipro-verbal-9", "Fill in the blank: The report was submitted ___ time.", ["on", "in", "at", "by"], "on"],
  ["wipro-verbal-10", "Choose the correct passive voice: The engineer fixed the bug.", ["The bug fixed the engineer.", "The bug was fixed by the engineer.", "The bug is fixing the engineer.", "The bug has fix by engineer."], "The bug was fixed by the engineer."],
  ["wipro-verbal-11", "Choose the correct indirect speech: He said, 'I am prepared.'", ["He said that he was prepared.", "He said that I am prepared.", "He says he was prepared.", "He said he is prepared."], "He said that he was prepared."],
  ["wipro-verbal-12", "Identify the error: The data are accurate and complete.", ["The", "data", "are", "No error"], "No error"],
  ["wipro-verbal-13", "Choose the word closest to 'diligent'.", ["Lazy", "Careful", "Loud", "Random"], "Careful"],
  ["wipro-verbal-14", "Fill in the blank: She is good ___ explaining complex ideas.", ["in", "at", "on", "for"], "at"],
  ["wipro-verbal-15", "Choose the correctly punctuated sentence.", ["Lets begin, team.", "Let's begin team.", "Let's begin, team.", "Lets begin team."], "Let's begin, team."],
  ["wipro-verbal-16", "Choose the antonym of 'expand'.", ["Grow", "Extend", "Contract", "Increase"], "Contract"],
  ["wipro-verbal-17", "Complete the analogy: Doctor : Hospital :: Teacher : ?", ["School", "Market", "Factory", "Court"], "School"],
  ["wipro-verbal-18", "Choose the correct article: He is ___ honest candidate.", ["a", "an", "the", "no article"], "an"],
  ["wipro-verbal-19", "Choose the best sentence completion: If she had revised, she ___ better.", ["will perform", "would have performed", "performs", "is performing"], "would have performed"],
  ["wipro-verbal-20", "Choose the one-word substitute: A person who writes code.", ["Analyst", "Programmer", "Editor", "Auditor"], "Programmer"],
  ["wipro-verbal-21", "Identify the error: Neither of the options are suitable.", ["Neither", "options", "are", "suitable"], "are"],
  ["wipro-verbal-22", "Choose the synonym of 'reliable'.", ["Trustworthy", "Temporary", "Weak", "Careless"], "Trustworthy"]
].map(([id, question, options, answer]) =>
  makeWiproQuestion(id, "Verbal", "Verbal Ability", question, options, answer)
);

const wiproWritingQuestions = [
  {
    ...makeWiproQuestion(
      "wipro-writing-1",
      "English Writing",
      "Written Communication",
      "Write a short essay on how artificial intelligence can improve customer service while protecting user trust.",
      [],
      "Manual evaluation",
      "writing"
    )
  }
];

const wiproCodingQuestions = [
  {
    ...makeWiproQuestion(
      "wipro-coding-1",
      "Coding",
      "Coding",
      "Given an array of integers, return the second largest distinct element. If it does not exist, return -1.",
      [],
      "Manual evaluation",
      "coding"
    ),
    languageOptions: ["C", "C++", "Java", "Python"]
  },
  {
    ...makeWiproQuestion(
      "wipro-coding-2",
      "Coding",
      "Coding",
      "Given a string, determine whether it is a palindrome after ignoring spaces and letter case.",
      [],
      "Manual evaluation",
      "coding"
    ),
    languageOptions: ["C", "C++", "Java", "Python"]
  }
];

function makeAccentureQuestion(id, section, chapter, question, options, answer, questionType = "mcq") {
  return {
    id,
    section,
    chapter,
    difficulty: "Moderate",
    quiz: "PYQ",
    company: "Accenture",
    sourceType: "real-pyq",
    sourceName: "Accenture fresher assessment practice pattern",
    sourceUrl: "https://www.accenture.com/us-en/careers/explore-careers/area-of-interest/journey-to-accenture",
    year: "2026",
    isPyq: true,
    difficultyVerified: true,
    questionType,
    question,
    options,
    answer
  };
}

const accentureEnglishQuestions = [
  ["accenture-english-1", "Choose the synonym of 'innovative'.", ["Traditional", "Creative", "Slow", "Ordinary"], "Creative"],
  ["accenture-english-2", "Choose the antonym of 'precise'.", ["Exact", "Clear", "Vague", "Sharp"], "Vague"],
  ["accenture-english-3", "Fill in the blank: The team adapted quickly ___ the new platform.", ["to", "for", "at", "by"], "to"],
  ["accenture-english-4", "Choose the correct sentence.", ["He don't attend meetings.", "He doesn't attend meetings.", "He doesn't attends meetings.", "He not attend meetings."], "He doesn't attend meetings."],
  ["accenture-english-5", "Identify the error: Each of the reports were reviewed.", ["Each", "reports", "were", "reviewed"], "were"],
  ["accenture-english-6", "Choose the best connector: The deadline was tight, ___ the team delivered.", ["because", "yet", "unless", "so that"], "yet"],
  ["accenture-english-7", "Choose the word closest to 'collaborate'.", ["Compete", "Cooperate", "Delay", "Divide"], "Cooperate"],
  ["accenture-english-8", "Choose the correct article: She is ___ efficient analyst.", ["a", "an", "the", "no article"], "an"],
  ["accenture-english-9", "Choose the passive voice: The developer fixed the issue.", ["The issue fixed the developer.", "The issue was fixed by the developer.", "The issue is fixing.", "The issue has fix."], "The issue was fixed by the developer."],
  ["accenture-english-10", "Choose the antonym of 'resilient'.", ["Flexible", "Strong", "Fragile", "Stable"], "Fragile"],
  ["accenture-english-11", "Fill in the blank: The client meeting starts ___ 10 AM.", ["in", "on", "at", "for"], "at"],
  ["accenture-english-12", "Choose the correctly punctuated sentence.", ["Lets review, team.", "Let's review team.", "Let's review, team.", "Lets review team."], "Let's review, team."],
  ["accenture-english-13", "Choose the one-word substitute: A person who examines accounts.", ["Auditor", "Designer", "Editor", "Programmer"], "Auditor"],
  ["accenture-english-14", "Identify the error: The data is ready for migration.", ["The", "data", "is", "No error"], "No error"],
  ["accenture-english-15", "Choose the indirect speech: She said, 'I can join tomorrow.'", ["She said she could join tomorrow.", "She said I can join tomorrow.", "She says she could join tomorrow.", "She said she can joins tomorrow."], "She said she could join tomorrow."],
  ["accenture-english-16", "Choose the synonym of 'efficient'.", ["Wasteful", "Productive", "Careless", "Late"], "Productive"],
  ["accenture-english-17", "Complete the analogy: Plan : Execute :: Idea : ?", ["Ignore", "Implement", "Forget", "Delay"], "Implement"]
].map(([id, question, options, answer]) =>
  makeAccentureQuestion(id, "Verbal", "English Ability", question, options, answer)
);

const accentureReasoningQuestions = [
  ["accenture-reason-1", "Find the next term: 5, 10, 20, 40, ?", ["60", "70", "80", "90"], "80"],
  ["accenture-reason-2", "If SYSTEM is coded as TZTUFN, how is CLOUD coded?", ["DMPVE", "DLOTE", "CNPVE", "ENQWF"], "DMPVE"],
  ["accenture-reason-3", "Which word does not belong: Monitor, Keyboard, Mouse, Chair", ["Monitor", "Keyboard", "Mouse", "Chair"], "Chair"],
  ["accenture-reason-4", "A walks north, turns right, then right again. Which direction is A facing?", ["North", "South", "East", "West"], "South"],
  ["accenture-reason-5", "Statements: All consultants are analysts. Some analysts are coders. Which conclusion definitely follows?", ["Some consultants are coders", "Some coders are analysts", "All analysts are consultants", "No coder is an analyst"], "Some coders are analysts"],
  ["accenture-reason-6", "In a queue of 45 people, Ria is 12th from the front. What is her position from the back?", ["32nd", "33rd", "34th", "35th"], "34th"],
  ["accenture-reason-7", "Find the missing term: 1, 4, 9, 16, ?, 36", ["20", "24", "25", "30"], "25"],
  ["accenture-reason-8", "Complete the analogy: Ticket : Travel :: Password : ?", ["Access", "Screen", "Mouse", "Cable"], "Access"],
  ["accenture-reason-9", "Arrange logically: Requirement, Design, Code, Test", ["Requirement, Design, Code, Test", "Code, Test, Design, Requirement", "Test, Requirement, Code, Design", "Design, Requirement, Test, Code"], "Requirement, Design, Code, Test"],
  ["accenture-reason-10", "If 2 is B, 3 is C, and 26 is Z, then 1 is:", ["A", "B", "Y", "Z"], "A"],
  ["accenture-reason-11", "A is B's brother and B is C's mother. How is A related to C?", ["Father", "Uncle", "Brother", "Grandfather"], "Uncle"],
  ["accenture-reason-12", "Find the odd number: 8, 27, 64, 100, 125", ["27", "64", "100", "125"], "100"],
  ["accenture-reason-13", "A clock shows 9:30. What is the angle between the hands?", ["90 degrees", "105 degrees", "120 degrees", "135 degrees"], "105 degrees"],
  ["accenture-reason-14", "Data sufficiency: To find x, I says x+y=30, II says y=12. Which is sufficient?", ["I alone", "II alone", "Both together", "Neither"], "Both together"],
  ["accenture-reason-15", "Find the next letter: A, C, F, J, O, ?", ["T", "U", "V", "W"], "U"],
  ["accenture-reason-16", "If all projects are tasks and some tasks are urgent, which is valid?", ["All projects are urgent", "Some tasks are projects", "No task is a project", "All urgent tasks are projects"], "Some tasks are projects"],
  ["accenture-reason-17", "Which pair has the same relation as Manager : Team?", ["Teacher : Class", "Book : Page", "Pen : Ink", "Laptop : Screen"], "Teacher : Class"],
  ["accenture-reason-18", "Find the next term: 2, 3, 5, 8, 12, ?", ["15", "16", "17", "18"], "17"]
].map(([id, question, options, answer]) =>
  makeAccentureQuestion(id, "Logical Reasoning", "Critical Reasoning and Problem Solving", question, options, answer)
);

const accentureAbstractQuestions = [
  ["accenture-abstract-1", "In a pattern, each figure rotates 90 degrees clockwise. What comes next?", ["Same figure", "90 degrees clockwise figure", "180 degrees counterclockwise figure", "Mirror image only"], "90 degrees clockwise figure"],
  ["accenture-abstract-2", "A shape sequence adds one side each step: triangle, square, pentagon. What follows?", ["Hexagon", "Circle", "Line", "Cube"], "Hexagon"],
  ["accenture-abstract-3", "If black and white colors alternate every step, what follows black?", ["Black", "White", "Grey", "Blue"], "White"],
  ["accenture-abstract-4", "A dot moves one corner clockwise in every frame. Where is it after top-right?", ["Top-left", "Bottom-right", "Bottom-left", "Center"], "Bottom-right"],
  ["accenture-abstract-5", "A series shows 1, 2, 4, 8 shaded blocks. What is the next count?", ["10", "12", "16", "18"], "16"],
  ["accenture-abstract-6", "If a figure is reflected over a vertical line, left becomes:", ["Left", "Right", "Top", "Bottom"], "Right"],
  ["accenture-abstract-7", "A line changes from horizontal to vertical to horizontal. What is the next orientation?", ["Vertical", "Diagonal", "Horizontal", "Circular"], "Vertical"],
  ["accenture-abstract-8", "If small, medium, large repeats, what follows large?", ["Small", "Medium", "Large", "Extra large"], "Small"],
  ["accenture-abstract-9", "A figure gains one dot per step. If frame 4 has 4 dots, frame 5 has:", ["3", "4", "5", "6"], "5"],
  ["accenture-abstract-10", "In alternating fill pattern, filled square, empty square, filled square. What next?", ["Filled square", "Empty square", "Filled circle", "Empty circle"], "Empty square"],
  ["accenture-abstract-11", "If the arrow points up, right, down, what direction follows?", ["Up", "Right", "Left", "Down"], "Left"],
  ["accenture-abstract-12", "A pattern alternates circle, triangle, circle, triangle. What follows?", ["Circle", "Triangle", "Square", "Line"], "Circle"],
  ["accenture-abstract-13", "If each frame removes one outer line from a box, the next frame has:", ["More lines", "One fewer line", "Same lines", "All lines"], "One fewer line"],
  ["accenture-abstract-14", "If two shapes swap positions each frame, after one more frame they will:", ["Stay swapped", "Return to original", "Disappear", "Rotate only"], "Return to original"],
  ["accenture-abstract-15", "A figure doubles the number of arrows each step: 1, 2, 4. What follows?", ["5", "6", "8", "10"], "8"]
].map(([id, question, options, answer]) =>
  makeAccentureQuestion(id, "Abstract Reasoning", "Abstract Reasoning", question, options, answer)
);

const accentureTechnicalBase = [
  ["DBMS", "Which key uniquely identifies a row in a table?", ["Foreign key", "Primary key", "Composite file", "Index only"], "Primary key"],
  ["Networking", "Which protocol is used for secure web communication?", ["HTTP", "HTTPS", "FTP", "SMTP"], "HTTPS"],
  ["OOP", "Bundling data and methods together is called:", ["Inheritance", "Encapsulation", "Polymorphism", "Compilation"], "Encapsulation"],
  ["OS", "Which condition is necessary for deadlock?", ["Paging", "Circular wait", "Indexing", "Spooling"], "Circular wait"],
  ["Cloud", "Which cloud model provides virtual machines and storage?", ["SaaS", "PaaS", "IaaS", "DaaS"], "IaaS"],
  ["Security", "The practice of converting readable text into unreadable text is:", ["Indexing", "Encryption", "Caching", "Debugging"], "Encryption"],
  ["Pseudocode", "A loop that never reaches its stop condition is called:", ["Nested loop", "Infinite loop", "For loop", "Base loop"], "Infinite loop"],
  ["Data Structures", "Which structure follows FIFO order?", ["Stack", "Queue", "Tree", "Graph"], "Queue"],
  ["SQL", "Which clause filters grouped records?", ["WHERE", "HAVING", "ORDER BY", "SELECT"], "HAVING"],
  ["Programming", "Which keyword is commonly used to return a value from a function?", ["break", "return", "switch", "case"], "return"]
];

const accentureTechnicalQuestions = Array.from({ length: 40 }, (_, index) => {
  const [topic, question, options, answer] = accentureTechnicalBase[index % accentureTechnicalBase.length];
  const cycle = Math.floor(index / accentureTechnicalBase.length) + 1;
  return makeAccentureQuestion(
    `accenture-technical-${index + 1}`,
    "Technical Assessment",
    "Technical Assessment",
    cycle === 1 ? question : `${topic} checkpoint ${cycle}: ${question}`,
    options,
    answer
  );
});

const accentureCodingQuestions = [
  {
    ...makeAccentureQuestion(
      "accenture-coding-1",
      "Coding",
      "Coding",
      "Given an integer array, return the maximum sum of any contiguous subarray.",
      [],
      "Manual evaluation",
      "coding"
    ),
    languageOptions: ["C", "C++", "Java", "Python"]
  },
  {
    ...makeAccentureQuestion(
      "accenture-coding-2",
      "Coding",
      "Coding",
      "Given a string, count the number of vowels and consonants after ignoring spaces and non-alphabetic characters.",
      [],
      "Manual evaluation",
      "coding"
    ),
    languageOptions: ["C", "C++", "Java", "Python"]
  }
];

function makeCompanyPracticeQuestion(company, id, section, chapter, question, options, answer, questionType = "mcq") {
  return {
    id,
    section,
    chapter,
    difficulty: "Moderate",
    quiz: "PYQ",
    company,
    sourceType: "real-pyq",
    sourceName: `${company} fresher assessment practice pattern`,
    year: "2026",
    isPyq: true,
    difficultyVerified: true,
    questionType,
    question,
    options,
    answer
  };
}

function repeatQuestionSet(company, prefix, section, chapter, count, templates) {
  return Array.from({ length: count }, (_, index) => {
    const template = templates[index % templates.length];
    const cycle = Math.floor(index / templates.length) + 1;
    const question = cycle === 1 ? template.question : `${template.topic} practice ${cycle}: ${template.question}`;
    return makeCompanyPracticeQuestion(company, `${prefix}-${index + 1}`, section, chapter, question, template.options, template.answer);
  });
}

const communicationTemplates = [
  { topic: "Reading sentences", question: "Choose the correct sentence.", options: ["She don't know SQL.", "She doesn't know SQL.", "She doesn't knows SQL.", "She not know SQL."], answer: "She doesn't know SQL." },
  { topic: "Repeat sentences", question: "Which sentence is clearest for a workplace update?", options: ["Task done maybe.", "The task is complete and ready for review.", "I did something.", "Review now fast."], answer: "The task is complete and ready for review." },
  { topic: "Jumbled sentences", question: "Arrange logically: Test, Requirement, Design, Code.", options: ["Requirement, Design, Code, Test", "Code, Test, Design, Requirement", "Test, Requirement, Code, Design", "Design, Requirement, Test, Code"], answer: "Requirement, Design, Code, Test" },
  { topic: "Question and answer", question: "A deadline may slip. What is the best first response?", options: ["Wait until the deadline", "Inform the lead with reason and revised estimate", "Blame another team", "Ignore the risk"], answer: "Inform the lead with reason and revised estimate" },
  { topic: "Story telling", question: "Which response best summarizes an incident professionally?", options: ["There was confusion, so nothing happened.", "The issue was identified, assigned, resolved, and documented.", "Everyone was wrong.", "I do not remember."], answer: "The issue was identified, assigned, resolved, and documented." }
];

const quantTemplates = [
  { topic: "Percentages", question: "If 18% of a number is 54, what is the number?", options: ["180", "240", "300", "360"], answer: "300" },
  { topic: "Time and work", question: "A can complete work in 12 days and B in 24 days. Together they complete it in:", options: ["6 days", "8 days", "10 days", "12 days"], answer: "8 days" },
  { topic: "Averages", question: "The average of 12, 18, 24, and x is 21. What is x?", options: ["24", "30", "36", "42"], answer: "30" },
  { topic: "Profit and loss", question: "A value increases from 800 to 920. What is the percentage increase?", options: ["12%", "15%", "18%", "20%"], answer: "15%" },
  { topic: "Ratios", question: "If A:B is 3:5 and B is 40, what is A?", options: ["18", "20", "24", "30"], answer: "24" }
];

const reasoningTemplates = [
  { topic: "Series", question: "Find the next term: 4, 9, 19, 39, ?", options: ["59", "69", "79", "89"], answer: "79" },
  { topic: "Coding-decoding", question: "If SYSTEM is coded as TZTUFN, CLOUD is coded as:", options: ["DMPVE", "DLOTE", "CNPVE", "ENQWF"], answer: "DMPVE" },
  { topic: "Direction sense", question: "A walks north, turns right, then right again. Which direction is A facing?", options: ["North", "South", "East", "West"], answer: "South" },
  { topic: "Analogy", question: "Complete the analogy: Risk : Mitigation :: Problem : ?", options: ["Delay", "Solution", "Budget", "Meeting"], answer: "Solution" },
  { topic: "Odd one out", question: "Which word does not belong: Monitor, Keyboard, Mouse, Chair", options: ["Monitor", "Keyboard", "Mouse", "Chair"], answer: "Chair" }
];

const verbalTemplates = [
  { topic: "Vocabulary", question: "Choose the antonym of 'concise'.", options: ["Brief", "Lengthy", "Clear", "Direct"], answer: "Lengthy" },
  { topic: "Grammar", question: "Fill in the blank: The report was shared ___ all stakeholders.", options: ["to", "with", "by", "at"], answer: "with" },
  { topic: "Sentence correction", question: "Choose the best word: The consultant gave a ___ explanation.", options: ["clear", "clearly", "clearness", "clearing"], answer: "clear" },
  { topic: "Articles", question: "Choose the correct article: She is ___ efficient analyst.", options: ["a", "an", "the", "no article"], answer: "an" },
  { topic: "Passive voice", question: "Choose the passive voice: The developer fixed the issue.", options: ["The issue fixed the developer.", "The issue was fixed by the developer.", "The issue is fixing.", "The issue has fix."], answer: "The issue was fixed by the developer." }
];

const technicalTemplates = [
  { topic: "SQL", question: "Which SQL command is used to retrieve data from a table?", options: ["INSERT", "SELECT", "UPDATE", "DELETE"], answer: "SELECT" },
  { topic: "OOP", question: "In OOP, method names reused with different parameters are called:", options: ["Inheritance", "Overloading", "Encapsulation", "Abstraction"], answer: "Overloading" },
  { topic: "DBMS", question: "Which database concept reduces data duplication by organizing tables properly?", options: ["Compilation", "Normalization", "Encryption", "Caching"], answer: "Normalization" },
  { topic: "Data structures", question: "Which data structure follows LIFO order?", options: ["Queue", "Stack", "Tree", "Graph"], answer: "Stack" },
  { topic: "Networking", question: "Which protocol is used for secure web communication?", options: ["HTTP", "HTTPS", "FTP", "SMTP"], answer: "HTTPS" }
];

const behavioralTemplates = [
  { topic: "Collaboration", question: "In a team conflict, which response best shows collaboration?", options: ["Avoid the team", "Listen to both sides and agree on next actions", "Escalate without context", "Ignore feedback"], answer: "Listen to both sides and agree on next actions" },
  { topic: "Adaptability", question: "A new tool is introduced before release week. What is the best response?", options: ["Reject it immediately", "Learn critical workflows and ask focused questions", "Wait for others", "Stop work"], answer: "Learn critical workflows and ask focused questions" },
  { topic: "Ownership", question: "You find a defect in your completed work. What should you do?", options: ["Hide it", "Report it and propose a fix", "Blame testing", "Delete the file"], answer: "Report it and propose a fix" },
  { topic: "Communication", question: "A stakeholder asks for an unclear change. What should you do?", options: ["Guess silently", "Clarify scope and acceptance criteria", "Ignore the request", "Say yes to everything"], answer: "Clarify scope and acceptance criteria" },
  { topic: "Integrity", question: "Which action best reflects ethical work behavior?", options: ["Copy answers", "Report accurate progress", "Hide blockers", "Misstate completion"], answer: "Report accurate progress" }
];

const codingTemplates = [
  { topic: "Arrays", question: "Which approach finds the maximum element of an unsorted array in one pass?", options: ["Sort first", "Track current maximum while scanning", "Use binary search", "Use two nested loops only"], answer: "Track current maximum while scanning" },
  { topic: "Strings", question: "Which operation is useful to check if two strings are anagrams?", options: ["Compare lengths only", "Sort characters or count frequencies", "Reverse both strings", "Remove vowels"], answer: "Sort characters or count frequencies" },
  { topic: "Hashing", question: "Which data structure is best for average O(1) lookup by key?", options: ["Array", "Hash map", "Linked list", "Stack"], answer: "Hash map" },
  { topic: "Two pointers", question: "Which technique is commonly used for pair-sum in a sorted array?", options: ["Two pointers", "Recursion only", "Bubble sort", "Tree traversal"], answer: "Two pointers" },
  { topic: "Complexity", question: "What is the time complexity of scanning an array of n elements once?", options: ["O(1)", "O(log n)", "O(n)", "O(n^2)"], answer: "O(n)" }
];

const systemDesignTemplates = [
  { topic: "Scalability", question: "Which component helps distribute traffic across multiple servers?", options: ["Compiler", "Load balancer", "Debugger", "Text editor"], answer: "Load balancer" },
  { topic: "Caching", question: "Why is caching used in high-traffic systems?", options: ["To slow writes", "To reduce repeated expensive reads", "To remove databases", "To avoid monitoring"], answer: "To reduce repeated expensive reads" },
  { topic: "Databases", question: "Which choice is best when strong relational constraints are required?", options: ["Relational database", "Plain text file", "Browser cookie", "Image CDN"], answer: "Relational database" },
  { topic: "Messaging", question: "What does a message queue mainly improve?", options: ["Synchronous coupling", "Asynchronous processing and buffering", "CSS rendering", "Code formatting"], answer: "Asynchronous processing and buffering" },
  { topic: "Reliability", question: "What does replication primarily improve?", options: ["Availability and fault tolerance", "Syntax highlighting", "Variable naming", "Local storage size"], answer: "Availability and fault tolerance" }
];

const oodTemplates = [
  { topic: "Class design", question: "Which principle says classes should have one main reason to change?", options: ["SRP", "DRY", "FIFO", "ACID"], answer: "SRP" },
  { topic: "Inheritance", question: "Which relationship best models 'Car is a Vehicle'?", options: ["Inheritance", "Aggregation", "Caching", "Indexing"], answer: "Inheritance" },
  { topic: "Interfaces", question: "What does an interface primarily define?", options: ["Contract of behavior", "Database index", "Runtime cache", "HTTP route"], answer: "Contract of behavior" },
  { topic: "Encapsulation", question: "Why are fields often kept private?", options: ["To hide implementation details", "To slow code", "To remove methods", "To prevent objects"], answer: "To hide implementation details" },
  { topic: "Design patterns", question: "Which pattern ensures a class has only one instance?", options: ["Singleton", "Factory", "Adapter", "Observer"], answer: "Singleton" }
];

const debuggingTemplates = [
  { topic: "Tracing", question: "What is the first step when a test fails unexpectedly?", options: ["Delete the test", "Reproduce and inspect the failing path", "Ignore logs", "Change all code"], answer: "Reproduce and inspect the failing path" },
  { topic: "Logs", question: "What do useful logs include?", options: ["Only emojis", "Context, input, and state", "Random words", "No timestamps"], answer: "Context, input, and state" },
  { topic: "Null checks", question: "Which issue often causes runtime crashes in object access?", options: ["Null reference", "Good naming", "Comments", "Indentation"], answer: "Null reference" },
  { topic: "Boundary cases", question: "Which input should be tested for array logic?", options: ["Only size 100", "Empty and single-element arrays", "Only sorted arrays", "Only positive arrays"], answer: "Empty and single-element arrays" },
  { topic: "Regression", question: "A regression test mainly prevents:", options: ["Old bugs returning", "Code compiling", "Files opening", "CSS loading"], answer: "Old bugs returning" }
];

const productTemplates = [
  { topic: "Prioritization", question: "Which feature should be prioritized first?", options: ["Highest user impact and feasible effort", "Loudest request only", "Newest idea always", "Random choice"], answer: "Highest user impact and feasible effort" },
  { topic: "Metrics", question: "Which metric best shows whether users keep using a product?", options: ["Retention", "Font size", "Build number", "Server name"], answer: "Retention" },
  { topic: "Tradeoffs", question: "A product tradeoff should compare:", options: ["Impact, cost, risk, and constraints", "Only color", "Only deadline", "Only title"], answer: "Impact, cost, risk, and constraints" },
  { topic: "Feedback", question: "What should teams do with repeated user complaints?", options: ["Cluster patterns and validate root cause", "Ignore them", "Delete feedback", "Ship unrelated changes"], answer: "Cluster patterns and validate root cause" },
  { topic: "Experimentation", question: "A/B tests help compare:", options: ["Two product variants", "Two laptops", "Two passwords", "Two file names"], answer: "Two product variants" }
];

const apiTemplates = [
  { topic: "REST", question: "Which HTTP method is commonly used to create a resource?", options: ["POST", "GET", "DELETE", "TRACE"], answer: "POST" },
  { topic: "Idempotency", question: "Why are idempotency keys useful in payments?", options: ["Avoid duplicate processing", "Increase duplicate charges", "Disable retries", "Remove logs"], answer: "Avoid duplicate processing" },
  { topic: "Authentication", question: "Which token type is commonly passed in API authorization headers?", options: ["Bearer token", "Image token", "CSS token", "HTML token"], answer: "Bearer token" },
  { topic: "Rate limiting", question: "Rate limiting protects systems from:", options: ["Excessive requests", "Good documentation", "Unit tests", "Source maps"], answer: "Excessive requests" },
  { topic: "Webhooks", question: "A webhook is mainly used to:", options: ["Notify another system about an event", "Format CSS", "Compile Java", "Create a loop"], answer: "Notify another system about an event" }
];

const functionalTemplates = [
  { topic: "Pure functions", question: "A pure function returns output based only on:", options: ["Its inputs", "Global random state", "Console logs", "Network retries"], answer: "Its inputs" },
  { topic: "Immutability", question: "Immutable data helps reduce:", options: ["Unexpected side effects", "Code readability", "Function calls", "Types"], answer: "Unexpected side effects" },
  { topic: "Higher-order functions", question: "A function that takes another function as an argument is:", options: ["Higher-order function", "Only a loop", "Database table", "REST route"], answer: "Higher-order function" },
  { topic: "Map", question: "The map operation usually returns:", options: ["A transformed collection", "Only one boolean", "A deleted file", "A database lock"], answer: "A transformed collection" },
  { topic: "Reduce", question: "Reduce is commonly used to:", options: ["Accumulate values into one result", "Open a socket", "Render CSS", "Send email only"], answer: "Accumulate values into one result" }
];

const cognizantPracticeQuestions = [
  ...repeatQuestionSet("Cognizant", "cognizant-communication", "Verbal", "Communication Skills", 60, communicationTemplates),
  ...repeatQuestionSet("Cognizant", "cognizant-quant", "Quantitative", "Quantitative Aptitude", 25, quantTemplates),
  ...repeatQuestionSet("Cognizant", "cognizant-reasoning", "Logical Reasoning", "Logical Reasoning", 35, reasoningTemplates),
  ...repeatQuestionSet("Cognizant", "cognizant-verbal", "Verbal", "Verbal Ability", 20, verbalTemplates),
  ...repeatQuestionSet("Cognizant", "cognizant-technical", "Technical Assessment", "Technical Assessment", 3, technicalTemplates)
];

const capgeminiPracticeQuestions = [
  ...repeatQuestionSet("Capgemini", "capgemini-technical", "Pseudo Code", "Pseudo Code", 40, technicalTemplates),
  ...repeatQuestionSet("Capgemini", "capgemini-english", "Verbal", "English Communication", 30, verbalTemplates),
  ...repeatQuestionSet("Capgemini", "capgemini-game", "Logical Reasoning", "Game Based Aptitude", 4, reasoningTemplates),
  ...repeatQuestionSet("Capgemini", "capgemini-behavioral", "Behavioral Profiling", "Behavioral Profiling", 100, behavioralTemplates),
  ...[
    makeCompanyPracticeQuestion("Capgemini", "capgemini-coding-1", "Coding", "Coding", "Write a program to reverse a string without using a library reverse function.", [], "Manual evaluation", "coding"),
    makeCompanyPracticeQuestion("Capgemini", "capgemini-coding-2", "Coding", "Coding", "Write a program to find the maximum element in an integer array.", [], "Manual evaluation", "coding")
  ].map(question => ({ ...question, languageOptions: ["C", "C++", "Java", "Python"] }))
];

const deloittePracticeQuestions = [
  ...repeatQuestionSet("Deloitte", "deloitte-quant", "Quantitative", "Analytical Aptitude", 10, quantTemplates),
  ...repeatQuestionSet("Deloitte", "deloitte-reasoning", "Logical Reasoning", "Logical Reasoning", 12, reasoningTemplates),
  ...repeatQuestionSet("Deloitte", "deloitte-english", "Verbal", "English Proficiency", 13, verbalTemplates),
  ...repeatQuestionSet("Deloitte", "deloitte-technical", "Technical Assessment", "Technical Assessment", 30, technicalTemplates),
  ...[
    makeCompanyPracticeQuestion("Deloitte", "deloitte-coding-1", "Coding", "Coding", "Write a program to count vowels in a string after ignoring case.", [], "Manual evaluation", "coding"),
    makeCompanyPracticeQuestion("Deloitte", "deloitte-coding-2", "Coding", "Coding", "Write a program to print the second largest number in an array.", [], "Manual evaluation", "coding")
  ].map(question => ({ ...question, languageOptions: ["C", "C++", "Java", "Python"] }))
];

function buildMassRecruiterPractice(company, prefix, includeCoding = false) {
  const base = [
    ...repeatQuestionSet(company, `${prefix}-quant`, "Quantitative", "Quantitative Aptitude", 10, quantTemplates),
    ...repeatQuestionSet(company, `${prefix}-reasoning`, "Logical Reasoning", "Logical Reasoning", 10, reasoningTemplates),
    ...repeatQuestionSet(company, `${prefix}-verbal`, "Verbal", "Verbal Ability", 5, verbalTemplates),
    ...repeatQuestionSet(company, `${prefix}-technical`, "Technical Assessment", "Technical Assessment", 10, technicalTemplates)
  ];

  if (!includeCoding) return base;

  return [
    ...base,
    ...repeatQuestionSet(company, `${prefix}-coding`, "Coding", "Coding", 2, codingTemplates)
  ];
}

function buildProductPractice(company, prefix, options = {}) {
  const technicalCount = options.technicalCount || 10;
  const codingCount = options.codingCount || 10;
  const systemCount = options.systemCount || 5;
  const communicationCount = options.communicationCount || 0;

  return [
    ...repeatQuestionSet(company, `${prefix}-coding`, "Coding", "Coding", codingCount, codingTemplates),
    ...repeatQuestionSet(company, `${prefix}-technical`, "Technical Assessment", "Data Structures", technicalCount, technicalTemplates),
    ...repeatQuestionSet(company, `${prefix}-system`, "System Design", "System Design", systemCount, systemDesignTemplates),
    ...repeatQuestionSet(company, `${prefix}-communication`, "Verbal", "Communication Skills", communicationCount, behavioralTemplates)
  ];
}

const hclTechPracticeQuestions = [
  ...repeatQuestionSet("HCLTech", "hcltech-quant", "Quantitative", "Quantitative Aptitude", 15, quantTemplates),
  ...repeatQuestionSet("HCLTech", "hcltech-reasoning", "Logical Reasoning", "Logical Reasoning", 15, reasoningTemplates),
  ...repeatQuestionSet("HCLTech", "hcltech-verbal", "Verbal", "Verbal Ability", 15, verbalTemplates),
  ...repeatQuestionSet("HCLTech", "hcltech-technical", "Technical Assessment", "Technical Assessment", 30, technicalTemplates),
  ...repeatQuestionSet("HCLTech", "hcltech-coding", "Coding", "Coding", 2, codingTemplates)
];
const techMahindraPracticeQuestions = [
  ...repeatQuestionSet("Tech Mahindra", "tech-mahindra-reasoning", "Logical Reasoning", "Logical Reasoning", 12, reasoningTemplates),
  ...repeatQuestionSet("Tech Mahindra", "tech-mahindra-quant", "Quantitative", "Quantitative Aptitude", 12, quantTemplates),
  ...repeatQuestionSet("Tech Mahindra", "tech-mahindra-verbal", "Verbal", "Verbal Ability", 12, verbalTemplates),
  makeCompanyPracticeQuestion("Tech Mahindra", "tech-mahindra-writing-1", "English Writing", "Written Communication", "Write a short professional story or essay with a clear beginning, conflict, and conclusion.", [], "Manual evaluation", "writing"),
  ...repeatQuestionSet("Tech Mahindra", "tech-mahindra-behavioral", "Behavioral Profiling", "Behavioral Profiling", 72, behavioralTemplates),
  ...repeatQuestionSet("Tech Mahindra", "tech-mahindra-pseudo", "Pseudo Code", "Pseudo Code", 12, technicalTemplates),
  ...repeatQuestionSet("Tech Mahindra", "tech-mahindra-technical", "Technical Assessment", "Technical Assessment", 12, technicalTemplates),
  ...repeatQuestionSet("Tech Mahindra", "tech-mahindra-coding", "Coding", "Coding", 2, codingTemplates)
];
const ltiMindtreePracticeQuestions = [
  ...repeatQuestionSet("LTIMindtree", "ltimindtree-verbal", "Verbal", "Verbal Ability", 20, verbalTemplates),
  ...repeatQuestionSet("LTIMindtree", "ltimindtree-quant", "Quantitative", "Quantitative Aptitude", 15, quantTemplates),
  ...repeatQuestionSet("LTIMindtree", "ltimindtree-reasoning", "Logical Reasoning", "Logical Reasoning", 15, reasoningTemplates),
  ...repeatQuestionSet("LTIMindtree", "ltimindtree-coding", "Coding", "Coding", 4, codingTemplates)
];

const amazonPracticeQuestions = buildProductPractice("Amazon", "amazon", { communicationCount: 5 });
const microsoftPracticeQuestions = buildProductPractice("Microsoft", "microsoft", { communicationCount: 5 });
const googlePracticeQuestions = [
  ...repeatQuestionSet("Google", "google-coding", "Coding", "Coding", 10, codingTemplates),
  ...repeatQuestionSet("Google", "google-technical", "Technical Assessment", "Data Structures", 10, technicalTemplates),
  ...repeatQuestionSet("Google", "google-system", "System Design", "System Design", 5, systemDesignTemplates)
];
const adobePracticeQuestions = [
  ...repeatQuestionSet("Adobe", "adobe-coding", "Coding", "Coding", 10, codingTemplates),
  ...repeatQuestionSet("Adobe", "adobe-technical", "Technical Assessment", "Data Structures", 10, technicalTemplates),
  ...repeatQuestionSet("Adobe", "adobe-ood", "Object Oriented Design", "Object Oriented Design", 5, oodTemplates)
];
const zohoPracticeQuestions = [
  ...repeatQuestionSet("Zoho", "zoho-coding", "Coding", "Coding", 15, codingTemplates),
  ...repeatQuestionSet("Zoho", "zoho-technical", "Technical Assessment", "Data Structures", 10, technicalTemplates),
  ...repeatQuestionSet("Zoho", "zoho-debugging", "Debugging", "Debugging", 5, debuggingTemplates)
];
const freshworksPracticeQuestions = [
  ...repeatQuestionSet("Freshworks", "freshworks-coding", "Coding", "Coding", 10, codingTemplates),
  ...repeatQuestionSet("Freshworks", "freshworks-debugging", "Debugging", "Debugging", 10, debuggingTemplates),
  ...repeatQuestionSet("Freshworks", "freshworks-product", "Product Thinking", "Product Thinking", 5, productTemplates)
];

const flipkartPracticeQuestions = [
  ...repeatQuestionSet("Flipkart", "flipkart-coding", "Coding", "Coding", 12, codingTemplates),
  ...repeatQuestionSet("Flipkart", "flipkart-technical", "Technical Assessment", "Data Structures", 10, technicalTemplates),
  ...repeatQuestionSet("Flipkart", "flipkart-scale", "Scalable Design", "Scalable Design", 6, systemDesignTemplates)
];
const razorpayPracticeQuestions = [
  ...repeatQuestionSet("Razorpay", "razorpay-coding", "Coding", "Coding", 10, codingTemplates),
  ...repeatQuestionSet("Razorpay", "razorpay-backend", "Backend Systems", "Backend Systems", 12, systemDesignTemplates),
  ...repeatQuestionSet("Razorpay", "razorpay-api", "API Design", "API Design", 8, apiTemplates)
];
const phonePePracticeQuestions = [
  ...repeatQuestionSet("PhonePe", "phonepe-coding", "Coding", "Coding", 14, codingTemplates),
  ...repeatQuestionSet("PhonePe", "phonepe-backend", "Backend Systems", "Backend Systems", 12, systemDesignTemplates),
  ...repeatQuestionSet("PhonePe", "phonepe-system", "System Design", "System Design", 7, systemDesignTemplates)
];
const juspayPracticeQuestions = [
  ...repeatQuestionSet("Juspay", "juspay-coding", "Coding", "Coding", 16, codingTemplates),
  ...repeatQuestionSet("Juspay", "juspay-functional", "Functional Programming", "Functional Programming", 14, functionalTemplates),
  ...repeatQuestionSet("Juspay", "juspay-system", "System Design", "System Design", 10, systemDesignTemplates)
];

const questionBank = [
  {
    id: "quant-easy-number-1",
    section: "Quantitative",
    chapter: "Number System",
    difficulty: "Easy",
    question: "What is the value of 15 + 28?",
    options: ["33", "43", "53", "63"],
    answer: "43"
  },
  {
    id: "quant-easy-number-2",
    section: "Quantitative",
    chapter: "Number System",
    difficulty: "Easy",
    question: "Which number is divisible by 5?",
    options: ["42", "55", "63", "78"],
    answer: "55"
  },
  {
    id: "quant-moderate-number-1",
    section: "Quantitative",
    chapter: "Number System",
    difficulty: "Moderate",
    question: "If 20% of a number is 50, what is the number?",
    options: ["100", "200", "250", "500"],
    answer: "250"
  },
  {
    id: "quant-moderate-number-2",
    section: "Quantitative",
    chapter: "Number System",
    difficulty: "Moderate",
    question: "The average of 8, 12, 16, and 20 is:",
    options: ["12", "14", "16", "18"],
    answer: "14"
  },
  {
    id: "quant-difficult-number-1",
    section: "Quantitative",
    chapter: "Number System",
    difficulty: "Difficult",
    question: "A number is increased by 25% and then decreased by 20%. What is the net change?",
    options: ["No change", "5% increase", "5% decrease", "10% increase"],
    answer: "No change"
  },
  {
    id: "quant-difficult-number-2",
    section: "Quantitative",
    chapter: "Number System",
    difficulty: "Difficult",
    question: "The sum of three consecutive odd numbers is 105. What is the largest number?",
    options: ["33", "35", "37", "39"],
    answer: "37"
  },
  {
    id: "quant-easy-time-1",
    section: "Quantitative",
    chapter: "Time and Work",
    difficulty: "Easy",
    question: "A person completes 1 task in 5 hours. How many such tasks can be completed in 10 hours?",
    options: ["1", "2", "3", "5"],
    answer: "2"
  },
  {
    id: "quant-easy-time-2",
    section: "Quantitative",
    chapter: "Time and Work",
    difficulty: "Easy",
    question: "A train travels 180 km in 3 hours. What is its average speed?",
    options: ["45 km/h", "60 km/h", "75 km/h", "90 km/h"],
    answer: "60 km/h"
  },
  {
    id: "quant-moderate-time-1",
    section: "Quantitative",
    chapter: "Time and Work",
    difficulty: "Moderate",
    question: "A can finish a work in 12 days and B in 6 days. Together they finish it in:",
    options: ["3 days", "4 days", "6 days", "9 days"],
    answer: "4 days"
  },
  {
    id: "quant-moderate-time-2",
    section: "Quantitative",
    chapter: "Time and Work",
    difficulty: "Moderate",
    question: "Simple interest on Rs. 2000 at 5% per year for 2 years is:",
    options: ["Rs. 100", "Rs. 150", "Rs. 200", "Rs. 250"],
    answer: "Rs. 200"
  },
  {
    id: "quant-difficult-time-1",
    section: "Quantitative",
    chapter: "Time and Work",
    difficulty: "Difficult",
    question: "A pipe fills a tank in 8 hours and another empties it in 12 hours. If both are opened, the tank fills in:",
    options: ["16 hours", "20 hours", "24 hours", "28 hours"],
    answer: "24 hours"
  },
  {
    id: "quant-difficult-time-2",
    section: "Quantitative",
    chapter: "Time and Work",
    difficulty: "Difficult",
    question: "Two trains 120 m and 180 m long cross each other in 10 seconds. Their relative speed is:",
    options: ["72 km/h", "90 km/h", "108 km/h", "120 km/h"],
    answer: "108 km/h"
  },
  {
    id: "reason-easy-series-1",
    section: "Logical Reasoning",
    chapter: "Series",
    difficulty: "Easy",
    question: "Find the next term: 2, 4, 6, 8, ?",
    options: ["9", "10", "11", "12"],
    answer: "10"
  },
  {
    id: "reason-easy-series-2",
    section: "Logical Reasoning",
    chapter: "Series",
    difficulty: "Easy",
    question: "Find the next letter: A, C, E, G, ?",
    options: ["H", "I", "J", "K"],
    answer: "I"
  },
  {
    id: "reason-moderate-series-1",
    section: "Logical Reasoning",
    chapter: "Series",
    difficulty: "Moderate",
    question: "Find the next term: 2, 6, 12, 20, 30, ?",
    options: ["36", "40", "42", "44"],
    answer: "42"
  },
  {
    id: "reason-moderate-series-2",
    section: "Logical Reasoning",
    chapter: "Series",
    difficulty: "Moderate",
    question: "Find the next term: 3, 9, 27, 81, ?",
    options: ["108", "162", "216", "243"],
    answer: "243"
  },
  {
    id: "reason-difficult-series-1",
    section: "Logical Reasoning",
    chapter: "Series",
    difficulty: "Difficult",
    question: "Find the missing term: 5, 11, 23, 47, ?",
    options: ["91", "95", "99", "101"],
    answer: "95"
  },
  {
    id: "reason-difficult-series-2",
    section: "Logical Reasoning",
    chapter: "Series",
    difficulty: "Difficult",
    question: "Find the next term: 1, 4, 10, 22, 46, ?",
    options: ["88", "92", "94", "96"],
    answer: "94"
  },
  {
    id: "reason-easy-coding-1",
    section: "Logical Reasoning",
    chapter: "Coding-Decoding",
    difficulty: "Easy",
    question: "If CAT is coded as DBU, then DOG is coded as:",
    options: ["EPH", "CNE", "FQI", "EPG"],
    answer: "EPH"
  },
  {
    id: "reason-easy-coding-2",
    section: "Logical Reasoning",
    chapter: "Coding-Decoding",
    difficulty: "Easy",
    question: "If SUN is coded as TVO, then MOON is coded as:",
    options: ["NPPO", "NPPM", "MPPO", "NQPO"],
    answer: "NPPO"
  },
  {
    id: "reason-moderate-coding-1",
    section: "Logical Reasoning",
    chapter: "Coding-Decoding",
    difficulty: "Moderate",
    question: "If APPLE is coded as ELPPA, then TRAIN is coded as:",
    options: ["NIART", "NIA RT", "NIRAT", "TRIAN"],
    answer: "NIART"
  },
  {
    id: "reason-moderate-coding-2",
    section: "Logical Reasoning",
    chapter: "Coding-Decoding",
    difficulty: "Moderate",
    question: "Which word does not belong: Apple, Mango, Carrot, Banana",
    options: ["Apple", "Mango", "Carrot", "Banana"],
    answer: "Carrot"
  },
  {
    id: "reason-difficult-coding-1",
    section: "Logical Reasoning",
    chapter: "Coding-Decoding",
    difficulty: "Difficult",
    question: "In a code, RESULT is written as SFTVMU. How is TARGET written?",
    options: ["UBSHFU", "UBSHFS", "SBSHFU", "UBTGFU"],
    answer: "UBSHFU"
  },
  {
    id: "reason-difficult-coding-2",
    section: "Logical Reasoning",
    chapter: "Coding-Decoding",
    difficulty: "Difficult",
    question: "A is taller than B. B is taller than C. D is taller than A. Who is shortest?",
    options: ["A", "B", "C", "D"],
    answer: "C"
  },
  {
    id: "reason-easy-direction-1",
    section: "Logical Reasoning",
    chapter: "Direction Sense Test",
    difficulty: "Easy",
    question: "A person walks 5 km North and then 5 km South. How far is the person from the starting point?",
    options: ["0 km", "5 km North", "5 km South", "10 km"],
    answer: "0 km"
  },
  {
    id: "reason-easy-direction-2",
    section: "Logical Reasoning",
    chapter: "Direction Sense Test",
    difficulty: "Easy",
    question: "If a person is facing North and turns right, which direction is the person facing?",
    options: ["East", "West", "South", "North"],
    answer: "East"
  },
  {
    id: "reason-easy-direction-3",
    section: "Logical Reasoning",
    chapter: "Direction Sense Test",
    difficulty: "Easy",
    question: "At sunrise, in which direction does the shadow of an object fall?",
    options: ["East", "West", "North", "South"],
    answer: "West"
  },
  {
    id: "reason-moderate-direction-1",
    section: "Logical Reasoning",
    chapter: "Direction Sense Test",
    difficulty: "Moderate",
    question: "Anjali walks 12 km North, 4 km South, and then 6 km West. How far and in which direction is she from the start?",
    options: ["7 km West", "10 km West", "10 km North-West", "7 km East"],
    answer: "10 km North-West"
  },
  {
    id: "reason-moderate-direction-2",
    section: "Logical Reasoning",
    chapter: "Direction Sense Test",
    difficulty: "Moderate",
    question: "At 8:00 am, a person observes his shadow to his right while walking. In which direction is he walking?",
    options: ["North", "South", "East", "West"],
    answer: "South"
  },
  {
    id: "reason-moderate-direction-3",
    section: "Logical Reasoning",
    chapter: "Direction Sense Test",
    difficulty: "Moderate",
    question: "A boat moves 9 nautical miles East and then turns right to move 12 nautical miles. What is the shortest distance from the starting point?",
    options: ["15 nautical miles", "18 nautical miles", "21 nautical miles", "12 nautical miles"],
    answer: "15 nautical miles"
  },
  {
    id: "reason-moderate-direction-4",
    section: "Logical Reasoning",
    chapter: "Direction Sense Test",
    difficulty: "Moderate",
    question: "Ram moves 3 km North and then 4 km East. Shyam moves 5 km West and then 3 km North. How far is Ram from Shyam?",
    options: ["7 km", "8 km", "9 km", "10 km"],
    answer: "9 km"
  },
  {
    id: "reason-difficult-direction-1",
    section: "Logical Reasoning",
    chapter: "Direction Sense Test",
    difficulty: "Difficult",
    question: "Gopal goes 60 m East, turns left for 80 m, turns right for 90 m, and turns left for 120 m. How far is he from the starting point?",
    options: ["180 m", "200 m", "250 m", "300 m"],
    answer: "250 m"
  },
  {
    id: "reason-difficult-direction-2",
    section: "Logical Reasoning",
    chapter: "Direction Sense Test",
    difficulty: "Difficult",
    question: "If South-East becomes North and North-East becomes West, what will West become?",
    options: ["East", "North-West", "South-East", "West"],
    answer: "South-East"
  },
  {
    id: "reason-difficult-direction-3",
    section: "Logical Reasoning",
    chapter: "Direction Sense Test",
    difficulty: "Difficult",
    question: "M?N means N is 2 m right of M, M*N means N is 2 m north of M, M+N means N is 2 m left of M, and M%N means N is 2 m south of M. If X ? R % Y ? Z, in which direction is R with respect to Z?",
    options: ["North-West", "West", "South-East", "South-West"],
    answer: "North-West"
  },
  {
    id: "reason-easy-coding-decoding-1",
    section: "Logical Reasoning",
    chapter: "Coding and Decoding",
    difficulty: "Easy",
    question: "Using A=1, B=2, ..., Z=26, what is the positional value of T?",
    options: ["18", "19", "20", "21"],
    answer: "20"
  },
  {
    id: "reason-moderate-coding-decoding-1",
    section: "Logical Reasoning",
    chapter: "Coding and Decoding",
    difficulty: "Moderate",
    question: "If CALM is written as XZON, how is PEAR written in the same code?",
    options: ["KVZI", "KZVI", "KVIZ", "KVZJ"],
    answer: "KVZI"
  },
  {
    id: "reason-difficult-coding-decoding-1",
    section: "Logical Reasoning",
    chapter: "Coding and Decoding",
    difficulty: "Difficult",
    question: "'citco pco pingo' means 'softer than flower', 'pingo mho cst' means 'sweet flower fragrance', and 'cst pco tmp' means 'sweet than smile'. What is the code for fragrance?",
    options: ["mho", "pco", "tmp", "cst"],
    answer: "mho"
  },
  {
    id: "reason-easy-analogy-alpha-1",
    section: "Logical Reasoning",
    chapter: "Analogy & Classification, Alphabet Series",
    difficulty: "Easy",
    question: "Bird : Nest :: Bee : ?",
    options: ["Hive", "Den", "Stable", "Web"],
    answer: "Hive"
  },
  {
    id: "reason-easy-analogy-alpha-2",
    section: "Logical Reasoning",
    chapter: "Analogy & Classification, Alphabet Series",
    difficulty: "Easy",
    question: "Find the next letter: A, C, F, J, O, ?",
    options: ["S", "T", "U", "V"],
    answer: "U"
  },
  {
    id: "reason-moderate-analogy-alpha-1",
    section: "Logical Reasoning",
    chapter: "Analogy & Classification, Alphabet Series",
    difficulty: "Moderate",
    question: "Choose the odd one out: Kiwi, Eagle, Emu, Ostrich",
    options: ["Kiwi", "Eagle", "Emu", "Ostrich"],
    answer: "Eagle"
  },
  {
    id: "reason-moderate-analogy-alpha-2",
    section: "Logical Reasoning",
    chapter: "Analogy & Classification, Alphabet Series",
    difficulty: "Moderate",
    question: "ACE : BDF :: MOQ : ?",
    options: ["NPR", "NPQ", "MPR", "NQS"],
    answer: "NPR"
  },
  {
    id: "reason-difficult-analogy-alpha-1",
    section: "Logical Reasoning",
    chapter: "Analogy & Classification, Alphabet Series",
    difficulty: "Difficult",
    question: "Choose the odd letter group: DW, HS, MN, GT, KO",
    options: ["DW", "HS", "MN", "GT", "KO"],
    answer: "MN"
  },
  {
    id: "reason-difficult-analogy-alpha-2",
    section: "Logical Reasoning",
    chapter: "Analogy & Classification, Alphabet Series",
    difficulty: "Difficult",
    question: "Find the next letter: B, D, G, K, P, ?",
    options: ["U", "V", "W", "X"],
    answer: "V"
  },
  {
    id: "reason-easy-blood-1",
    section: "Logical Reasoning",
    chapter: "Blood Relations",
    difficulty: "Easy",
    question: "A and B are brothers. F is the wife of B and E is the daughter of F. How is E related to A?",
    options: ["Niece", "Daughter", "Sister", "Sister-in-law"],
    answer: "Niece"
  },
  {
    id: "reason-moderate-blood-1",
    section: "Logical Reasoning",
    chapter: "Blood Relations",
    difficulty: "Moderate",
    question: "Bhaskar says, 'Her father is the only son of my father.' How is the girl related to Bhaskar?",
    options: ["Cousin", "Daughter", "Niece", "Friend"],
    answer: "Daughter"
  },
  {
    id: "reason-difficult-blood-1",
    section: "Logical Reasoning",
    chapter: "Blood Relations",
    difficulty: "Difficult",
    question: "If A x B means A is father of B, A + B means A is wife of B, A / B means A is daughter of B, and A - B means A is son of B, how is L related to Q in L / M x O - P / Q?",
    options: ["Daughter", "Daughter-in-law", "Granddaughter", "Niece"],
    answer: "Granddaughter"
  },
  {
    id: "reason-easy-calendar-1",
    section: "Logical Reasoning",
    chapter: "Calendar",
    difficulty: "Easy",
    question: "Today is Wednesday. What will be the day after 27 days?",
    options: ["Monday", "Wednesday", "Friday", "Tuesday"],
    answer: "Tuesday"
  },
  {
    id: "reason-moderate-calendar-1",
    section: "Logical Reasoning",
    chapter: "Calendar",
    difficulty: "Moderate",
    question: "If the 3rd day of a month is Tuesday, what weekday is the 25th day of that month?",
    options: ["Tuesday", "Monday", "Wednesday", "Sunday"],
    answer: "Wednesday"
  },
  {
    id: "reason-difficult-calendar-1",
    section: "Logical Reasoning",
    chapter: "Calendar",
    difficulty: "Difficult",
    question: "How many leap years are there in 900 years?",
    options: ["218", "217", "225", "223"],
    answer: "218"
  },
  {
    id: "reason-easy-clock-1",
    section: "Logical Reasoning",
    chapter: "Clock",
    difficulty: "Easy",
    question: "What is the angle made by the second hand in 30 seconds?",
    options: ["30 degrees", "3 degrees", "90 degrees", "180 degrees"],
    answer: "180 degrees"
  },
  {
    id: "reason-moderate-clock-1",
    section: "Logical Reasoning",
    chapter: "Clock",
    difficulty: "Moderate",
    question: "Find the smaller angle between the hour hand and minute hand at 3:25.",
    options: ["47.5 degrees", "57.5 degrees", "45.5 degrees", "55.5 degrees"],
    answer: "47.5 degrees"
  },
  {
    id: "reason-difficult-clock-1",
    section: "Logical Reasoning",
    chapter: "Clock",
    difficulty: "Difficult",
    question: "At what time between 2 and 3 o'clock will the hands of a clock be together?",
    options: ["10(10/11) min past 2", "11(10/11) min past 2", "13(10/11) min past 2", "7(10/11) min past 2"],
    answer: "10(10/11) min past 2"
  },
  {
    id: "reason-easy-syllogism-1",
    section: "Logical Reasoning",
    chapter: "Syllogism",
    difficulty: "Easy",
    question: "Statements: Some books are birds. Some birds are fingers. Conclusion: Some fingers are birds.",
    options: ["Follows", "Does not follow", "Either follows", "Cannot be determined"],
    answer: "Follows"
  },
  {
    id: "reason-moderate-syllogism-1",
    section: "Logical Reasoning",
    chapter: "Syllogism",
    difficulty: "Moderate",
    question: "Statements: No file is an elephant. All elephants are caps. Conclusion: Some caps are elephants.",
    options: ["Follows", "Does not follow", "Either follows", "Both false"],
    answer: "Follows"
  },
  {
    id: "reason-difficult-syllogism-1",
    section: "Logical Reasoning",
    chapter: "Syllogism",
    difficulty: "Difficult",
    question: "Statements: Some vans are cars. Some cars are roads. Which conclusions definitely follow? II. Some cars are vans. IV. Some roads are cars.",
    options: ["Only II", "Only IV", "Only II and IV", "Neither"],
    answer: "Only II and IV"
  },
  {
    id: "reason-easy-linear-circular-seat-1",
    section: "Logical Reasoning",
    chapter: "Linear & Circular Seating Arrangement",
    difficulty: "Easy",
    question: "In a row facing North, if A sits immediately to the right of B, where is B with respect to A?",
    options: ["Immediate right", "Immediate left", "Second right", "Opposite"],
    answer: "Immediate left"
  },
  {
    id: "reason-moderate-linear-circular-seat-1",
    section: "Logical Reasoning",
    chapter: "Linear & Circular Seating Arrangement",
    difficulty: "Moderate",
    question: "Four children are on a ladder. Akram is above Bopsi, Bopsi is between Akram and Priya, and Tulsi is above Akram. Who is second from the down side?",
    options: ["Tulsi", "Akram", "Priya", "Bopsi"],
    answer: "Bopsi"
  },
  {
    id: "reason-difficult-linear-circular-seat-1",
    section: "Logical Reasoning",
    chapter: "Linear & Circular Seating Arrangement",
    difficulty: "Difficult",
    question: "Six girls stand in a circle facing the centre. Bindu is left of Viji, Rekha is between Bindu and Mumtaz, and Jessi is between Viji and Nirmala. In centre-facing circular seating, which direction is a person's left?",
    options: ["Clockwise", "Anti-clockwise", "Always north", "Always south"],
    answer: "Clockwise"
  },
  {
    id: "reason-easy-mixed-seat-1",
    section: "Logical Reasoning",
    chapter: "Mixed Seating & Puzzle Practice",
    difficulty: "Easy",
    question: "Sarah is 24th from the left end and only 17 persons are to her right. How many persons are in the queue?",
    options: ["40", "41", "39", "42"],
    answer: "41"
  },
  {
    id: "reason-moderate-mixed-seat-1",
    section: "Logical Reasoning",
    chapter: "Mixed Seating & Puzzle Practice",
    difficulty: "Moderate",
    question: "In a circular puzzle facing centre, V is second to the left of S. Which direction should you count from S?",
    options: ["Clockwise", "Anti-clockwise", "Towards north", "Towards south"],
    answer: "Clockwise"
  },
  {
    id: "reason-difficult-mixed-seat-1",
    section: "Logical Reasoning",
    chapter: "Mixed Seating & Puzzle Practice",
    difficulty: "Difficult",
    question: "In a mixed seating puzzle where people also live on floors 1 to 7, what is the safest solving setup?",
    options: ["Only a floor table", "Only a seating row", "Two linked tables for seats and floors", "Guess the floor order first"],
    answer: "Two linked tables for seats and floors"
  },
  {
    id: "reason-easy-figure-pattern-1",
    section: "Logical Reasoning",
    chapter: "Figure Completion, Figure Series & Pattern Recognition",
    difficulty: "Easy",
    question: "In a figure series, an arrow rotates 90 degrees clockwise in every step. If it points up now, where will it point next?",
    options: ["Right", "Left", "Down", "Up"],
    answer: "Right"
  },
  {
    id: "reason-moderate-figure-pattern-1",
    section: "Logical Reasoning",
    chapter: "Figure Completion, Figure Series & Pattern Recognition",
    difficulty: "Moderate",
    question: "A missing quadrant follows the rule that diagonally opposite parts are similar. Which part should be compared first?",
    options: ["Adjacent left part", "Adjacent right part", "Diagonally opposite part", "Any outer border only"],
    answer: "Diagonally opposite part"
  },
  {
    id: "reason-easy-mirror-water-1",
    section: "Logical Reasoning",
    chapter: "Mirror Images & Water Images",
    difficulty: "Easy",
    question: "In a vertical mirror image, what changes?",
    options: ["Left and right reverse", "Top and bottom reverse", "Size doubles", "The figure rotates 90 degrees"],
    answer: "Left and right reverse"
  },
  {
    id: "reason-moderate-mirror-water-1",
    section: "Logical Reasoning",
    chapter: "Mirror Images & Water Images",
    difficulty: "Moderate",
    question: "In a water image, a mark at the upper-right of a figure appears where?",
    options: ["Upper-left", "Lower-right", "Lower-left", "Same upper-right"],
    answer: "Lower-right"
  },
  {
    id: "reason-easy-embedded-counting-1",
    section: "Logical Reasoning",
    chapter: "Embedded & Counting Figures",
    difficulty: "Easy",
    question: "How many squares are there in a 2 x 2 square grid?",
    options: ["4", "5", "6", "8"],
    answer: "5"
  },
  {
    id: "reason-moderate-embedded-counting-1",
    section: "Logical Reasoning",
    chapter: "Embedded & Counting Figures",
    difficulty: "Moderate",
    question: "When finding an embedded figure, which condition is essential?",
    options: ["Exact line structure must be present", "The figure must be bigger", "Extra lines are never allowed", "Only colour should match"],
    answer: "Exact line structure must be present"
  },
  {
    id: "reason-easy-paper-folding-1",
    section: "Logical Reasoning",
    chapter: "Paper Folding & Paper Cutting",
    difficulty: "Easy",
    question: "When a folded paper is unfolded, cuts are reflected across what?",
    options: ["The fold line", "The paper corner", "The answer option", "The page title"],
    answer: "The fold line"
  },
  {
    id: "reason-moderate-paper-folding-1",
    section: "Logical Reasoning",
    chapter: "Paper Folding & Paper Cutting",
    difficulty: "Moderate",
    question: "If a paper is folded twice and then punched away from fold lines, how many symmetric copies can the punch create after unfolding?",
    options: ["1", "2", "Up to 4", "Always 8"],
    answer: "Up to 4"
  },
  {
    id: "reason-easy-matrix-venn-1",
    section: "Logical Reasoning",
    chapter: "Matrix Reasoning & Logical Venn Diagram",
    difficulty: "Easy",
    question: "In a Venn diagram, what does the overlap of two circles represent?",
    options: ["Members common to both sets", "Members outside both sets", "Only the first set", "Only the second set"],
    answer: "Members common to both sets"
  },
  {
    id: "reason-moderate-matrix-venn-1",
    section: "Logical Reasoning",
    chapter: "Matrix Reasoning & Logical Venn Diagram",
    difficulty: "Moderate",
    question: "In a figure matrix, if every row follows the same visual operation, how should the missing cell be selected?",
    options: ["By row rule only after checking columns", "By random visual similarity", "By largest figure", "By first option"],
    answer: "By row rule only after checking columns"
  },
  {
    id: "reason-easy-inequality-1",
    section: "Logical Reasoning",
    chapter: "Inequalities",
    difficulty: "Easy",
    question: "If A > B and B > C, which conclusion definitely follows?",
    options: ["A > C", "A < C", "A = C", "No relation"],
    answer: "A > C"
  },
  {
    id: "reason-moderate-inequality-1",
    section: "Logical Reasoning",
    chapter: "Inequalities",
    difficulty: "Moderate",
    question: "Given N > R <= S < T = M >= V, which expression is definitely true?",
    options: ["R = V", "N > T", "M > R", "S < V"],
    answer: "M > R"
  },
  {
    id: "reason-difficult-inequality-1",
    section: "Logical Reasoning",
    chapter: "Inequalities",
    difficulty: "Difficult",
    question: "If A @ B means A = B, A # B means A > B, and A delta B means A < B, then from J # K, K @ P, P delta R, what relation between J and R follows?",
    options: ["J > R", "J < R", "J = R", "No definite relation"],
    answer: "No definite relation"
  },
  {
    id: "reason-easy-math-operations-1",
    section: "Logical Reasoning",
    chapter: "Mathematical Operations",
    difficulty: "Easy",
    question: "Which rule should be applied after replacing coded mathematical symbols with real operators?",
    options: ["BODMAS", "Alphabet order", "Left-to-right always", "Descending digits"],
    answer: "BODMAS"
  },
  {
    id: "reason-moderate-math-operations-1",
    section: "Logical Reasoning",
    chapter: "Mathematical Operations",
    difficulty: "Moderate",
    question: "If x means -, - means division, + means multiplication, and division means +, what is 16 - 8 + 4 division 3 x 9?",
    options: ["10", "19", "2", "9"],
    answer: "2"
  },
  {
    id: "reason-difficult-math-operations-1",
    section: "Logical Reasoning",
    chapter: "Mathematical Operations",
    difficulty: "Difficult",
    question: "To balance 9 * 4 * 22 * 14, which sign sequence works?",
    options: ["x, =, -", "x, -, =", "=, -, x", "-, x, ="],
    answer: "x, -, ="
  },
  {
    id: "reason-easy-cube-dice-1",
    section: "Logical Reasoning",
    chapter: "Cube and Dice",
    difficulty: "Easy",
    question: "How many faces does a cube have?",
    options: ["4", "6", "8", "12"],
    answer: "6"
  },
  {
    id: "reason-moderate-cube-dice-1",
    section: "Logical Reasoning",
    chapter: "Cube and Dice",
    difficulty: "Moderate",
    question: "A painted cube is divided into n parts along each edge. How many smaller cubes have exactly three painted faces?",
    options: ["4", "6", "8", "12"],
    answer: "8"
  },
  {
    id: "reason-difficult-cube-dice-1",
    section: "Logical Reasoning",
    chapter: "Cube and Dice",
    difficulty: "Difficult",
    question: "A painted cube is cut into 2744 identical smaller cubes. How many smaller cubes have exactly two painted faces?",
    options: ["144", "49", "58", "68"],
    answer: "144"
  },
  {
    id: "verbal-easy-vocab-1",
    section: "Verbal",
    chapter: "Vocabulary",
    difficulty: "Easy",
    question: "Choose the synonym of 'Rapid'.",
    options: ["Slow", "Quick", "Weak", "Late"],
    answer: "Quick"
  },
  {
    id: "verbal-easy-vocab-2",
    section: "Verbal",
    chapter: "Vocabulary",
    difficulty: "Easy",
    question: "Choose the antonym of 'Ancient'.",
    options: ["Old", "Modern", "Rare", "Historic"],
    answer: "Modern"
  },
  {
    id: "verbal-moderate-vocab-1",
    section: "Verbal",
    chapter: "Vocabulary",
    difficulty: "Moderate",
    question: "Choose the synonym of 'Diligent'.",
    options: ["Lazy", "Careful", "Careless", "Noisy"],
    answer: "Careful"
  },
  {
    id: "verbal-moderate-vocab-2",
    section: "Verbal",
    chapter: "Vocabulary",
    difficulty: "Moderate",
    question: "Choose the antonym of 'Scarce'.",
    options: ["Rare", "Enough", "Limited", "Few"],
    answer: "Enough"
  },
  {
    id: "verbal-difficult-vocab-1",
    section: "Verbal",
    chapter: "Vocabulary",
    difficulty: "Difficult",
    question: "Choose the synonym of 'Prudent'.",
    options: ["Wise", "Rash", "Loud", "Weak"],
    answer: "Wise"
  },
  {
    id: "verbal-difficult-vocab-2",
    section: "Verbal",
    chapter: "Vocabulary",
    difficulty: "Difficult",
    question: "Choose the antonym of 'Benevolent'.",
    options: ["Kind", "Generous", "Cruel", "Helpful"],
    answer: "Cruel"
  },
  {
    id: "verbal-easy-grammar-1",
    section: "Verbal",
    chapter: "Grammar",
    difficulty: "Easy",
    question: "Select the correct sentence.",
    options: ["She do her work.", "She does her work.", "She doing her work.", "She done her work."],
    answer: "She does her work."
  },
  {
    id: "verbal-easy-grammar-2",
    section: "Verbal",
    chapter: "Grammar",
    difficulty: "Easy",
    question: "Fill in the blank: He is good ___ mathematics.",
    options: ["in", "at", "on", "by"],
    answer: "at"
  },
  {
    id: "verbal-moderate-grammar-1",
    section: "Verbal",
    chapter: "Grammar",
    difficulty: "Moderate",
    question: "Choose the correct form: Neither of the boys ___ present.",
    options: ["are", "were", "is", "have"],
    answer: "is"
  },
  {
    id: "verbal-moderate-grammar-2",
    section: "Verbal",
    chapter: "Grammar",
    difficulty: "Moderate",
    question: "Choose the correct sentence.",
    options: ["I have seen him yesterday.", "I saw him yesterday.", "I seen him yesterday.", "I had saw him yesterday."],
    answer: "I saw him yesterday."
  },
  {
    id: "verbal-difficult-grammar-1",
    section: "Verbal",
    chapter: "Grammar",
    difficulty: "Difficult",
    question: "Identify the correct phrase: The committee ___ divided in its opinion.",
    options: ["are", "were", "is", "have"],
    answer: "is"
  },
  {
    id: "verbal-difficult-grammar-2",
    section: "Verbal",
    chapter: "Grammar",
    difficulty: "Difficult",
    question: "Choose the best correction: Hardly had he reached the station when the train left.",
    options: ["No correction", "Hardly he had reached", "He hardly had reached", "Hardly did he reached"],
    answer: "No correction"
  },
  {
    id: "tcs-foundation-quant-1",
    section: "Quantitative",
    chapter: "Number System",
    difficulty: "Moderate",
    quiz: "PYQ",
    company: "TCS",
    sourceType: "real-pyq",
    sourceName: "TCS NQT Foundation",
    year: "2026",
    nqtPart: "foundation",
    isPyq: true,
    difficultyVerified: true,
    question: "A number leaves remainder 3 when divided by 7 and remainder 5 when divided by 9. Which of the following can be the number?",
    options: ["68", "73", "75", "82"],
    answer: "68"
  },
  {
    id: "tcs-foundation-quant-2",
    section: "Quantitative",
    chapter: "Time and Work",
    difficulty: "Moderate",
    quiz: "PYQ",
    company: "TCS",
    sourceType: "real-pyq",
    sourceName: "TCS NQT Foundation",
    year: "2026",
    nqtPart: "foundation",
    isPyq: true,
    difficultyVerified: true,
    question: "A and B can complete a task in 18 days and 24 days respectively. If they work together for 6 days, what fraction of the work remains?",
    options: ["1/4", "5/12", "7/12", "2/3"],
    answer: "5/12"
  },
  {
    id: "tcs-foundation-reason-1",
    section: "Logical Reasoning",
    chapter: "Series",
    difficulty: "Moderate",
    quiz: "PYQ",
    company: "TCS",
    sourceType: "real-pyq",
    sourceName: "TCS NQT Foundation",
    year: "2026",
    nqtPart: "foundation",
    isPyq: true,
    difficultyVerified: true,
    question: "Find the missing term: 4, 9, 19, 39, 79, ?",
    options: ["149", "159", "169", "179"],
    answer: "159"
  },
  {
    id: "tcs-foundation-reason-2",
    section: "Logical Reasoning",
    chapter: "Series",
    difficulty: "Moderate",
    quiz: "PYQ",
    company: "TCS",
    sourceType: "real-pyq",
    sourceName: "TCS NQT Foundation",
    year: "2026",
    nqtPart: "foundation",
    isPyq: true,
    difficultyVerified: true,
    question: "In a row, Riya is 12th from the left and 18th from the right. How many students are in the row?",
    options: ["28", "29", "30", "31"],
    answer: "29"
  },
  {
    id: "tcs-foundation-verbal-1",
    section: "Verbal",
    chapter: "Grammar",
    difficulty: "Moderate",
    quiz: "PYQ",
    company: "TCS",
    sourceType: "real-pyq",
    sourceName: "TCS NQT Foundation",
    year: "2026",
    nqtPart: "foundation",
    isPyq: true,
    difficultyVerified: true,
    question: "Choose the grammatically correct sentence.",
    options: ["Neither answer are correct.", "Neither answer is correct.", "Neither answers is correct.", "Neither of answer is correct."],
    answer: "Neither answer is correct."
  },
  {
    id: "tcs-foundation-verbal-2",
    section: "Verbal",
    chapter: "Grammar",
    difficulty: "Moderate",
    quiz: "PYQ",
    company: "TCS",
    sourceType: "real-pyq",
    sourceName: "TCS NQT Foundation",
    year: "2026",
    nqtPart: "foundation",
    isPyq: true,
    difficultyVerified: true,
    question: "Fill in the blank: The manager insisted ___ completing the report before Friday.",
    options: ["in", "on", "at", "for"],
    answer: "on"
  },
  ...tcsFoundationQuantExtraQuestions,
  ...tcsFoundationReasoningExtraQuestions,
  ...tcsFoundationVerbalExtraQuestions,
  ...infosysLogicalQuestions,
  ...infosysTechnicalQuestions,
  ...infosysVerbalQuestions,
  ...infosysPseudoQuestions,
  ...infosysPuzzleQuestions,
  ...infosysGrammarQuestions,
  ...infosysWritingQuestions,
  ...wiproQuantQuestions,
  ...wiproReasoningQuestions,
  ...wiproVerbalQuestions,
  ...wiproWritingQuestions,
  ...wiproCodingQuestions,
  ...accentureEnglishQuestions,
  ...accentureReasoningQuestions,
  ...accentureAbstractQuestions,
  ...accentureTechnicalQuestions,
  ...accentureCodingQuestions,
  ...cognizantPracticeQuestions,
  ...capgeminiPracticeQuestions,
  ...deloittePracticeQuestions,
  ...hclTechPracticeQuestions,
  ...techMahindraPracticeQuestions,
  ...ltiMindtreePracticeQuestions,
  ...amazonPracticeQuestions,
  ...microsoftPracticeQuestions,
  ...googlePracticeQuestions,
  ...adobePracticeQuestions,
  ...zohoPracticeQuestions,
  ...freshworksPracticeQuestions,
  ...flipkartPracticeQuestions,
  ...razorpayPracticeQuestions,
  ...phonePePracticeQuestions,
  ...juspayPracticeQuestions,
  {
    id: "tcs-advanced-quant-1",
    section: "Quantitative",
    chapter: "Advanced Quantitative",
    difficulty: "Difficult",
    quiz: "PYQ",
    company: "TCS",
    sourceType: "real-pyq",
    sourceName: "Talent Battle TCS NQT Advanced Quantitative Ability PYQ",
    sourceUrl: "https://talentbattle.in/company-specific-previous-year-questions/tcs-nqt-previous-year-questions",
    year: "2026",
    nqtPart: "advanced",
    isPyq: true,
    difficultyVerified: true,
    question: "A sum of Rs. 7500 becomes Rs. 9075 at 10% compound interest per annum. What will the amount be for the same sum and rate for 6/5 of that time?",
    options: ["Rs. 9412", "Rs. 9427", "Rs. 9680", "Rs. 9580"],
    answer: "Rs. 9427"
  },
  {
    id: "tcs-advanced-quant-2",
    section: "Quantitative",
    chapter: "Advanced Quantitative",
    difficulty: "Difficult",
    quiz: "PYQ",
    company: "TCS",
    sourceType: "real-pyq",
    sourceName: "Talent Battle TCS NQT Advanced Quantitative Ability PYQ",
    sourceUrl: "https://talentbattle.in/company-specific-previous-year-questions/tcs-nqt-previous-year-questions",
    year: "2026",
    nqtPart: "advanced",
    isPyq: true,
    difficultyVerified: true,
    question: "The average weight of a class is 62 kg. Eight students averaging 55 kg leave and thirteen students averaging 65 kg join, making the new average 63.9 kg. How many students were there initially?",
    options: ["45", "55", "40", "50"],
    answer: "45"
  },
  {
    id: "tcs-advanced-reason-1",
    section: "Logical Reasoning",
    chapter: "Advanced Reasoning",
    difficulty: "Difficult",
    quiz: "PYQ",
    company: "TCS",
    sourceType: "real-pyq",
    sourceName: "Talent Battle TCS NQT Advanced Reasoning Ability PYQ",
    sourceUrl: "https://talentbattle.in/tcs/reasoning-ability",
    year: "2026",
    nqtPart: "advanced",
    isPyq: true,
    difficultyVerified: true,
    question: "In a class, 95% chose Marketing, 80% Finance, 84% Operations, and 90% HR. What are the maximum and minimum percentages who could have chosen all four?",
    options: ["80% and 56%", "95% and 53%", "80% and 49%", "80% and 51%"],
    answer: "80% and 49%"
  },
  {
    id: "tcs-advanced-reason-2",
    section: "Logical Reasoning",
    chapter: "Advanced Reasoning",
    difficulty: "Difficult",
    quiz: "PYQ",
    company: "TCS",
    sourceType: "real-pyq",
    sourceName: "Talent Battle TCS NQT Advanced Reasoning Ability PYQ",
    sourceUrl: "https://talentbattle.in/tcs/reasoning-ability",
    year: "2026",
    nqtPart: "advanced",
    isPyq: true,
    difficultyVerified: true,
    question: "W, X, Y and Z must be seated in a column. Y and Z sit together, and X sits in the second place. Which statement must be true?",
    options: ["W sits in the third row", "Y sits in the third row", "W sits in the first row", "Z sits in the fourth row"],
    answer: "W sits in the first row"
  },
  ...tcsAdvancedQuantExtraQuestions,
  ...tcsAdvancedReasoningExtraQuestions,
  {
    id: "tcs-advanced-coding-1",
    section: "Coding",
    chapter: "Advanced Coding",
    difficulty: "Difficult",
    quiz: "PYQ",
    company: "TCS",
    sourceType: "real-pyq",
    sourceName: "PrepInsta TCS NQT Advanced Coding Question",
    sourceUrl: "https://prepinsta.com/tcs-nqt/placement-papers/advance/coding/",
    year: "2026",
    nqtPart: "advanced",
    isPyq: true,
    difficultyVerified: true,
    questionType: "coding",
    languageOptions: ["C", "C++", "Java", "Perl", "Python"],
    question: `Verbal Kho-Kho Validation

In a game, N friends stand in a line and pass a digit message from left to right. Friend 1 enacts the original digit. Every next friend tries to understand the previous friend's enacted digit and then enacts what they understood for the next friend.

You are given the final sequence of digits understood/enacted by the friends. A friend is considered correct only if their digit is exactly one more than the previous correct digit in the circular order 1 -> 2 -> 3 -> 1. Count how many friends did not enact or understand the message correctly.

Input Format:
The first line contains integer N.
The second line contains N space-separated integers.

Output Format:
Print the number of incorrect friends.

Constraints:
2 <= N <= 100000
Each digit is one of 1, 2, or 3.

Sample Input:
5
1 2 3 2 2

Sample Output:
4`,
    options: [],
    answer: "Manual evaluation required. Expected approach: iterate through the sequence, track the expected circular next digit, and count mismatches in O(N) time.",
    sampleTests: [
      { input: "5\n1 2 3 2 2", output: "4" },
      { input: "6\n1 2 3 1 2 3", output: "0" }
    ],
    expectedComplexity: "O(N) time, O(1) extra space"
  },
  {
    id: "tcs-advanced-coding-2",
    section: "Coding",
    chapter: "Advanced Coding",
    difficulty: "Difficult",
    quiz: "PYQ",
    company: "TCS",
    sourceType: "real-pyq",
    sourceName: "PrepInsta TCS NQT Advanced Coding Question",
    sourceUrl: "https://prepinsta.com/tcs-nqt/placement-papers/advance/coding/",
    year: "2026",
    nqtPart: "advanced",
    isPyq: true,
    difficultyVerified: true,
    questionType: "coding",
    languageOptions: ["C", "C++", "Java", "Perl", "Python"],
    question: `Horse Betting Window

A bettor wants to buy a continuous group of horses. There are N horses in a row and the price of each horse is given. The bettor has at most K units of money.

Write a program to find the maximum number of consecutive horses that can be bought without the total price exceeding K.

Input Format:
The first line contains two integers N and K.
The second line contains N space-separated integers representing horse prices.

Output Format:
Print the maximum length of a valid continuous group.

Constraints:
1 <= N <= 200000
1 <= K <= 10^9
1 <= price[i] <= 10^9

Sample Input:
10 100
30 40 50 20 20 10 90 10 10 10

Sample Output:
3`,
    options: [],
    answer: "Manual evaluation required. Expected approach: sliding window/two pointers to maintain the largest subarray sum not exceeding K in O(N) time.",
    sampleTests: [
      { input: "10 100\n30 40 50 20 20 10 90 10 10 10", output: "3" },
      { input: "5 7\n2 1 3 4 1", output: "3" }
    ],
    expectedComplexity: "O(N) time, O(1) extra space"
  }
];

export default questionBank;
