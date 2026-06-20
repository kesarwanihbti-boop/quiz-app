export const highWeightageTopics = [
  "Percentages",
  "Ratio and Proportion",
  "Profit and Loss",
  "Time and Work",
  "Time, Speed and Distance",
  "Data Interpretation",
  "Probability"
];

export const topicMeta = {
  Percentages: "High Weightage",
  "Ratio and Proportion": "High Weightage",
  "Profit and Loss": "High Weightage",
  "Time and Work": "High Weightage",
  "Time, Speed and Distance": "High Weightage",
  "Data Interpretation": "High Weightage",
  Probability: "High Weightage",
  "Number System": "Frequently Asked",
  Average: "Frequently Asked",
  "Simple Interest & Compound Interest": "Frequently Asked",
  "Permutation and Combination": "Medium Weightage",
  "Number Series": "Frequently Asked",
  "Mixture and Allegation": "Medium Weightage",
  Partnership: "Medium Weightage",
  "Problems on Ages": "Frequently Asked",
  "Direction Sense Test": "Frequently Asked",
  "Coding and Decoding": "High Weightage",
  "Analogy & Classification, Alphabet Series": "Medium Weightage",
  "Blood Relations": "High Weightage",
  Calendar: "Frequently Asked",
  Clock: "Frequently Asked",
  Syllogism: "High Weightage",
  Inequalities: "Medium Weightage",
  "Mathematical Operations": "Medium Weightage",
  "Order and Ranking": "Medium Weightage",
  "Linear & Circular Seating Arrangement": "High Weightage",
  "Mixed Seating & Puzzle Practice": "High Weightage",
  "Data Sufficiency": "Medium Weightage",
  "Figure Completion, Figure Series & Pattern Recognition": "Frequently Asked",
  "Mirror Images & Water Images": "Frequently Asked",
  "Embedded & Counting Figures": "Frequently Asked",
  "Paper Folding & Paper Cutting": "Frequently Asked",
  "Matrix Reasoning & Logical Venn Diagram": "Medium Weightage",
  "Cube and Dice": "Medium Weightage",
  "Logical Reasoning Full Mocks": "High Weightage",
  "TCS/Infosys/Wipro Mock Tests": "High Weightage",
  "Speed & Accuracy Analysis": "Medium Weightage",
  "Basic Grammar (Nouns, Pronouns, Verbs, Adjectives, Adverbs, Modifiers, Conjunctions, Articles, Prepositions, Tenses, Subject Verb Agreement)": "High Weightage",
  "Active and Passive Voice": "Medium Weightage",
  "Direct and Indirect Speech": "Medium Weightage",
  "Error Detection and Sentence Correction": "High Weightage",
  "Vocabulary (Synonyms, Antonyms, Word Usage, Contextual Vocabulary, Spelling Correction)": "High Weightage",
  "One Word Substitution": "Frequently Asked",
  "Idioms and Phrases": "Frequently Asked",
  "Fill in the Blanks and Sentence Completion": "Medium Weightage",
  "Sentence Improvement": "Medium Weightage",
  "Sentence Arrangement and Para Jumbles": "High Weightage",
  "Para Completion and Passage Completion": "Medium Weightage",
  "Reading Comprehension and Reading Speed Accuracy": "High Weightage",
  "Critical Reasoning (Statement and Conclusion, Statement and Assumption, Theme Detection, Verbal Analogies, Odd One Out)": "High Weightage",
  "Verbal Ability Full Mocks": "High Weightage",
  "TCS/Infosys/Wipro Verbal Mocks": "High Weightage",
  "Speed Reading & Accuracy Analysis": "Medium Weightage"
};

export const accuracyGoals = {
  Easy: { target: "75%+", recommendedTime: "1.5 min/question" },
  Moderate: { target: "70%+", recommendedTime: "2 min/question" },
  Difficult: { target: "65%+", recommendedTime: "2.5 min/question" }
};

export const topicLearningContent = {
  "Quantitative Aptitude": {
    "Number System": {
      definition: "Number System is the foundation chapter for quantitative aptitude. It teaches how numbers behave in fractions, divisibility, factors, remainders, unit digits, digit repetition, zeroes, LCM, and HCF based questions.",
      focusAreas: [
        "Conversion from decimal to fraction",
        "Divisibility test",
        "Unit digit",
        "Concept of factors",
        "Concept of number of zeroes",
        "Repetitions and occurrence of digits",
        "LCM and HCF"
      ],
      patterns: [
        "Convert terminating and recurring decimals into fractions",
        "Check divisibility and find missing digits",
        "Find unit digit of large powers",
        "Count total, odd, even, and prime factors",
        "Find trailing zeroes in factorials and products",
        "Count how many times a digit appears in a range",
        "Solve common interval, bell, grouping, and distribution problems using LCM/HCF"
      ],
      formulaBox: [
        "Terminating decimal = remove decimal and divide by 10, 100, 1000, ...",
        "Recurring decimal 0.abcabc... = abc / 999",
        "If N = p^a x q^b x r^c, total factors = (a+1)(b+1)(c+1)",
        "Trailing zeroes in n! = floor(n/5) + floor(n/25) + floor(n/125) + ...",
        "HCF x LCM = product of two numbers"
      ],
      detailedConcepts: [
        {
          title: "1. Conversion from Decimal to Fraction",
          explanation: "Decimal to fraction conversion is used when options are in fractional form, when simplifying ratios, or when converting recurring decimals. First identify whether the decimal is terminating or recurring.",
          rules: [
            "For a terminating decimal, remove the decimal point and divide by 10, 100, 1000, etc. according to the number of decimal places.",
            "After writing the fraction, always reduce it to lowest terms.",
            "For a purely recurring decimal, write the repeated block as numerator and write as many 9s in denominator as digits in the repeated block.",
            "For a mixed recurring decimal, subtract the non-recurring part from the full number formed by non-recurring plus recurring digits, then divide by as many 9s as recurring digits followed by as many 0s as non-recurring digits."
          ],
          examples: [
            {
              question: "Convert 0.75 into a fraction.",
              solution: "There are two digits after the decimal. So 0.75 = 75/100. Reduce by dividing numerator and denominator by 25.",
              answer: "3/4"
            },
            {
              question: "Convert 0.666... into a fraction.",
              solution: "The repeating block is 6. One digit repeats, so denominator is 9. Therefore 0.666... = 6/9 = 2/3.",
              answer: "2/3"
            },
            {
              question: "Convert 0.2 recurring 3, i.e. 0.2333..., into a fraction.",
              solution: "Non-recurring part is 2 and recurring part is 3. Form 23 and 2. Subtract: 23 - 2 = 21. Denominator has one 9 for recurring digit and one 0 for non-recurring digit, so denominator = 90. Fraction = 21/90 = 7/30.",
              answer: "7/30"
            }
          ],
          examTip: "For recurring decimals, count the repeating digits carefully. A wrong denominator changes the whole answer."
        },
        {
          title: "2. Divisibility Test",
          explanation: "Divisibility tests help decide whether a number is exactly divisible by another number without performing full division. These rules are very useful in missing digit, number property, and factor questions.",
          rules: [
            "Divisible by 2: last digit is even.",
            "Divisible by 3: sum of digits is divisible by 3.",
            "Divisible by 4: last two digits are divisible by 4.",
            "Divisible by 5: last digit is 0 or 5.",
            "Divisible by 6: number is divisible by both 2 and 3.",
            "Divisible by 8: last three digits are divisible by 8.",
            "Divisible by 9: sum of digits is divisible by 9.",
            "Divisible by 11: difference between sums of alternate digits is 0 or a multiple of 11."
          ],
          examples: [
            {
              question: "Find the value of x if 45x2 is divisible by 3.",
              solution: "Sum of digits = 4 + 5 + x + 2 = 11 + x. For divisibility by 3, 11 + x must be divisible by 3. Possible digit values are x = 1, 4, 7.",
              answer: "x = 1, 4, or 7"
            },
            {
              question: "Check whether 7326 is divisible by 6.",
              solution: "For divisibility by 6, the number must be divisible by 2 and 3. Last digit is 6, so it is divisible by 2. Sum of digits = 7 + 3 + 2 + 6 = 18, divisible by 3.",
              answer: "Yes, 7326 is divisible by 6."
            },
            {
              question: "Find whether 918082 is divisible by 11.",
              solution: "Sum of alternate digits = 9 + 8 + 8 = 25 and other alternate digits = 1 + 0 + 2 = 3. Difference = 22, which is divisible by 11.",
              answer: "Yes, it is divisible by 11."
            }
          ],
          examTip: "For composite divisors like 6, 12, 15, 18, split the test into smaller divisibility rules."
        },
        {
          title: "3. Unit Digit",
          explanation: "Unit digit questions ask for the last digit of a number or expression. The unit digit of powers follows a cycle, so we never calculate the full power.",
          rules: [
            "Digits 0, 1, 5, and 6 have cycle length 1.",
            "Digits 4 and 9 have cycle length 2.",
            "Digits 2, 3, 7, and 8 have cycle length 4.",
            "Divide the power by the cycle length.",
            "If remainder is 0, choose the last digit in the cycle.",
            "If remainder is not 0, choose the digit at the remainder position."
          ],
          examples: [
            {
              question: "Find the unit digit of 7^53.",
              solution: "Cycle of 7 is 7, 9, 3, 1. Cycle length = 4. 53 divided by 4 leaves remainder 1. Choose the 1st digit in the cycle.",
              answer: "7"
            },
            {
              question: "Find the unit digit of 8^36.",
              solution: "Cycle of 8 is 8, 4, 2, 6. Cycle length = 4. 36 is exactly divisible by 4, so choose the 4th digit in the cycle.",
              answer: "6"
            },
            {
              question: "Find the unit digit of 13^27.",
              solution: "Only the unit digit matters. Unit digit of 13 is 3. Cycle of 3 is 3, 9, 7, 1. 27 divided by 4 leaves remainder 3. Choose 3rd digit in cycle.",
              answer: "7"
            }
          ],
          examTip: "Always reduce the base to its unit digit first. For example, 29^41 behaves like 9^41 for unit digit."
        },
        {
          title: "4. Concept of Factors",
          explanation: "A factor of a number divides it exactly. Factor questions usually ask for total factors, odd factors, even factors, prime factors, or whether a number is a perfect square.",
          rules: [
            "First prime-factorize the number.",
            "If N = p^a x q^b x r^c, total factors = (a+1)(b+1)(c+1).",
            "Odd factors are found by ignoring the power of 2.",
            "Even factors = total factors - odd factors.",
            "A number is a perfect square when all powers in prime factorization are even.",
            "A perfect square has an odd number of total factors."
          ],
          examples: [
            {
              question: "Find the number of factors of 180.",
              solution: "180 = 18 x 10 = 2^2 x 3^2 x 5^1. Total factors = (2+1)(2+1)(1+1) = 3 x 3 x 2.",
              answer: "18 factors"
            },
            {
              question: "Find the number of odd factors of 360.",
              solution: "360 = 2^3 x 3^2 x 5^1. For odd factors, ignore 2^3. Odd factors = (2+1)(1+1) = 3 x 2.",
              answer: "6 odd factors"
            },
            {
              question: "How many even factors does 72 have?",
              solution: "72 = 2^3 x 3^2. Total factors = (3+1)(2+1) = 12. Odd factors ignore 2^3, so odd factors = (2+1) = 3. Even factors = 12 - 3.",
              answer: "9 even factors"
            }
          ],
          examTip: "For factor counting, do not list factors manually unless the number is very small. Prime factorization is faster and safer."
        },
        {
          title: "5. Concept of Number of Zeroes",
          explanation: "Number of zeroes usually means trailing zeroes at the end of a product or factorial. A trailing zero is formed by 10, and 10 = 2 x 5. Since factors of 2 are usually more, count factors of 5.",
          rules: [
            "Trailing zeroes in n! = floor(n/5) + floor(n/25) + floor(n/125) + ...",
            "For products, count the number of pairs of 2 and 5.",
            "For highest power of a prime p in n!, use floor(n/p) + floor(n/p^2) + floor(n/p^3) + ...",
            "For highest power of a composite number, factorize the composite first.",
            "The limiting prime factor decides the number of times the composite divides the factorial."
          ],
          examples: [
            {
              question: "Find the number of trailing zeroes in 100!.",
              solution: "Trailing zeroes = floor(100/5) + floor(100/25) = 20 + 4.",
              answer: "24"
            },
            {
              question: "Find the number of trailing zeroes in 125!.",
              solution: "Trailing zeroes = floor(125/5) + floor(125/25) + floor(125/125) = 25 + 5 + 1.",
              answer: "31"
            },
            {
              question: "Find the highest power of 12 that divides 50!.",
              solution: "12 = 2^2 x 3. Power of 2 in 50! = 25 + 12 + 6 + 3 + 1 = 47. Power of 3 in 50! = 16 + 5 + 1 = 22. For each 12, we need two 2s and one 3. So possible power = min(floor(47/2), 22).",
              answer: "22"
            }
          ],
          examTip: "For trailing zeroes, count 5s. For highest power of a composite divisor, factorize and compare each required prime power."
        },
        {
          title: "6. Repetitions and Occurrence of Digits",
          explanation: "Digit occurrence questions ask how many times a digit appears in a range. These questions are common in counting, page numbering, and digit repetition problems.",
          rules: [
            "From 1 to 9, each digit appears once.",
            "From 00 to 99, each digit appears 20 times if leading zeroes are allowed.",
            "From 000 to 999, each digit appears 300 times if leading zeroes are allowed.",
            "For natural ranges like 1 to 100, handle zero carefully because leading zeroes are not written.",
            "Break the range into equal blocks such as 1-99, 100-199, etc.",
            "For repeated digit numbers, count by number of places and allowed digits."
          ],
          examples: [
            {
              question: "How many times does digit 5 appear from 1 to 100?",
              solution: "In units place, 5 appears in 5, 15, 25, ..., 95 = 10 times. In tens place, 5 appears from 50 to 59 = 10 times.",
              answer: "20 times"
            },
            {
              question: "How many two-digit numbers have repeated digits?",
              solution: "Repeated two-digit numbers are 11, 22, 33, ..., 99. There are 9 such numbers.",
              answer: "9"
            },
            {
              question: "How many times does digit 1 appear from 1 to 99?",
              solution: "In units place, 1 appears in 1, 11, 21, ..., 91 = 10 times. In tens place, 1 appears from 10 to 19 = 10 times.",
              answer: "20 times"
            }
          ],
          examTip: "Separate place values. Count occurrence in units, tens, hundreds, etc. independently."
        },
        {
          title: "7. LCM and HCF",
          explanation: "LCM and HCF are used in questions involving repeated events, bells, traffic lights, minimum divisible number, maximum equal grouping, and distribution into equal parts.",
          rules: [
            "HCF is the greatest number that divides all given numbers exactly.",
            "LCM is the smallest number divisible by all given numbers.",
            "HCF uses common prime factors with the smallest powers.",
            "LCM uses all prime factors with the highest powers.",
            "For two numbers: HCF x LCM = product of the numbers.",
            "Use HCF for maximum equal size; use LCM for first common time or minimum common multiple."
          ],
          examples: [
            {
              question: "Find the HCF and LCM of 24 and 36.",
              solution: "24 = 2^3 x 3 and 36 = 2^2 x 3^2. HCF = common lowest powers = 2^2 x 3 = 12. LCM = highest powers = 2^3 x 3^2 = 72.",
              answer: "HCF = 12, LCM = 72"
            },
            {
              question: "Three bells ring at intervals of 12, 18, and 30 seconds. When will they ring together again?",
              solution: "This is a repeated event, so use LCM. 12 = 2^2 x 3, 18 = 2 x 3^2, 30 = 2 x 3 x 5. LCM = 2^2 x 3^2 x 5.",
              answer: "180 seconds"
            },
            {
              question: "Find the greatest length of tape that can measure 48 cm, 72 cm, and 120 cm exactly.",
              solution: "Greatest length that divides all values exactly means HCF. 48 = 2^4 x 3, 72 = 2^3 x 3^2, 120 = 2^3 x 3 x 5. HCF = 2^3 x 3.",
              answer: "24 cm"
            }
          ],
          examTip: "If the question says greatest or maximum equal, think HCF. If it says least, minimum, together again, or first common, think LCM."
        }
      ],
      solvedExamples: [
        {
          question: "Convert 0.875 into a fraction.",
          solution: "There are three decimal places, so 0.875 = 875/1000. Divide numerator and denominator by 125.",
          answer: "7/8"
        },
        {
          question: "Find x if 62x4 is divisible by 9.",
          solution: "Sum of digits = 6 + 2 + x + 4 = 12 + x. For divisibility by 9, 12 + x should be 18. Hence x = 6.",
          answer: "6"
        },
        {
          question: "Find the unit digit of 6^83.",
          solution: "Any positive power of a number ending in 6 has unit digit 6.",
          answer: "6"
        },
        {
          question: "How many factors does 240 have?",
          solution: "240 = 24 x 10 = 2^4 x 3^1 x 5^1. Total factors = (4+1)(1+1)(1+1) = 5 x 2 x 2.",
          answer: "20"
        },
        {
          question: "How many trailing zeroes are there in 80!?",
          solution: "Trailing zeroes = floor(80/5) + floor(80/25) = 16 + 3.",
          answer: "19"
        },
        {
          question: "How many times does digit 2 appear from 1 to 99?",
          solution: "In units place, 2 appears 10 times. In tens place, 2 appears from 20 to 29, which is 10 times. Total = 20.",
          answer: "20"
        },
        {
          question: "Find the LCM of 16, 24, and 36.",
          solution: "16 = 2^4, 24 = 2^3 x 3, 36 = 2^2 x 3^2. LCM takes highest powers: 2^4 x 3^2 = 16 x 9.",
          answer: "144"
        }
      ],
      practiceExamples: [
        {
          question: "Convert 0.125 into a fraction.",
          answer: "1/8"
        },
        {
          question: "Find the smallest digit x such that 71x2 is divisible by 3.",
          answer: "2"
        },
        {
          question: "Find the unit digit of 2^47.",
          answer: "8"
        },
        {
          question: "Find the number of factors of 96.",
          answer: "12"
        },
        {
          question: "How many trailing zeroes are there in 150!?",
          answer: "37"
        },
        {
          question: "How many two-digit numbers have both digits same?",
          answer: "9"
        },
        {
          question: "Find the HCF of 84, 126, and 210.",
          answer: "42"
        }
      ],
      practiceSets: [
        {
          title: "Conversion from Decimal to Fraction",
          simpleConceptSteps: [
            "Pure recurring: repeat block goes over 9s. Example: 0.777... = 7/9.",
            "Two-digit repeat: use two 9s. Example: 0.575757... = 57/99 = 19/33.",
            "Mixed recurring: subtract fixed part. Example: 1.0313131... = 1 + (031 - 0)/990 = 1021/990."
          ],
          conceptSteps: [
            "Pure recurring: write the repeating block over 9s. Example: 0.575757... = 57/99 = 19/33.",
            "With integer part: convert decimal part, then add. Example: 1.232323... = 1 + 23/99 = 122/99.",
            "Mixed recurring: subtract non-recurring digits from full digits. Example: 1.0313131... = 1 + (031 - 0)/990 = 1021/990."
          ],
          typeGuide: [
            "Type 1: Terminating decimals. Remove the decimal point and divide by 10, 100, 1000, etc.",
            "Type 2: Pure recurring decimals. Put the repeating block over the same number of 9s.",
            "Type 3: Mixed recurring decimals. Subtract non-recurring part from full formed number, then divide by 9s followed by 0s."
          ],
          questions: [
            "Convert 0.777... into a fraction.",
            "Convert 0.575757... into a fraction.",
            "Convert 1.232323... into a fraction.",
            "Convert 1.0313131... into a fraction.",
            "Convert 2.05212121... into a fraction."
          ],
          solved: [
            {
              question: "Convert 0.777... into a fraction.",
              solution: "Let x = 0.777... Then 10x = 7.777... Subtract: 10x - x = 7. So 9x = 7.",
              answer: "7/9"
            },
            {
              question: "Convert 0.575757... into a fraction.",
              solution: "The recurring block is 57. Therefore 0.575757... = 57/99. Reduce by 3.",
              answer: "19/33"
            },
            {
              question: "Convert 1.232323... into a fraction.",
              solution: "1.232323... = 1 + 0.232323... Recurring block 23 gives 23/99. So total = 1 + 23/99.",
              answer: "122/99"
            },
            {
              question: "Convert 1.0313131... into a fraction.",
              solution: "The non-recurring digit after decimal is 0 and the recurring block is 31. Fractional part = (031 - 0) / 990 = 31/990. Add the integer part 1.",
              answer: "1021/990"
            },
            {
              question: "Convert 2.05212121... into a fraction.",
              solution: "The non-recurring part is 05 and the recurring block is 21. Fractional part = (0521 - 05) / 9900 = 516/9900 = 43/825. Add the integer part 2.",
              answer: "1693/825"
            }
          ]
        },
        {
          title: "Divisibility Test",
          simpleConceptSteps: [
            "For 3 or 9: add digits. Example: 123X457 has sum 22+X, so X = 2, 5, or 8 for divisibility by 3.",
            "For 4: check last two digits. Example: 38c needs 8c divisible by 4, so c = 0, 4, 8.",
            "For 11: subtract alternate digit sums. Example: 4832X18 gives difference X+4, so X = 7.",
            "For 12, 18, 44: satisfy all parts. Example: divisible by 12 means divisible by 3 and 4."
          ],
          conceptSteps: [
            "Digit sum: for 3 or 9, add digits. Example: 123X457 gives 22 + X; for divisibility by 3, X = 2, 5, or 8.",
            "Ending rule: for 2, 4, 5, 10 check the last digit or last two digits. Example: 38c divisible by 4 means 8c = 80, 84, or 88, so c = 0, 4, 8.",
            "Composite divisor: satisfy all parts. Example: divisible by 12 means divisible by 3 and 4.",
            "Counting: total minus unwanted multiples. Example: even numbers 100 to 200 = 51; unwanted = 7+6-1 = 12; answer = 39."
          ],
          typeGuide: [
            "Type 1: Direct divisibility check using last digit, digit sum, last two digits, or alternate digit sum.",
            "Type 2: Missing digit problems where one digit must satisfy a divisibility rule.",
            "Type 3: Multiple-condition divisibility such as 12, 18, 44, or 99.",
            "Type 4: Counting numbers in a range using inclusion-exclusion."
          ],
          questions: [
            "What digits should be put in place of c in 38c to make it divisible by: 2, 3, 4, 5, 6, 9, and 10?",
            "If 123X457 is divisible by 3, find X.",
            "If 1452663X is divisible by 9, find X.",
            "If 4832X18 is divisible by 11, find X.",
            "If Y7543X is divisible by 44, how many possible values of X and Y can be there?",
            "If 78765XY is divisible by 12, where X and Y are single digit numbers, how many different values of the two-digit number XY are possible?",
            "How many even integers n, where 100 <= n <= 200, are divisible by neither 7 nor 9? Options: 37, 38, 39, 40.",
            "215643XY is divisible by 18. What can be the unit digit of X*Y, if both are single digit numbers? Options: 6, 5, 1, 3, None of these.",
            "306306 is always divisible by: 7, 9, 11, 13, All of these.",
            "555555 is always divisible by: 37, 5, 11, 1001, All of these."
          ],
          solved: [
            {
              question: "If 123X457 is divisible by 3, find X.",
              solution: "Sum of known digits = 1 + 2 + 3 + 4 + 5 + 7 = 22. For divisibility by 3, 22 + X must be divisible by 3. Possible digit values are 2, 5, and 8.",
              answer: "X = 2, 5, or 8"
            },
            {
              question: "If 1452663X is divisible by 9, find X.",
              solution: "Sum of known digits = 1 + 4 + 5 + 2 + 6 + 6 + 3 = 27. For divisibility by 9, 27 + X must be divisible by 9. X can be 0 or 9.",
              answer: "X = 0 or 9"
            },
            {
              question: "If 4832X18 is divisible by 11, find X.",
              solution: "Alternate position sums are 4 + 3 + X + 8 = 15 + X and 8 + 2 + 1 = 11. Difference = X + 4. This must be 0 or 11. Only digit value possible is X = 7.",
              answer: "7"
            },
            {
              question: "What digits should replace c in 38c for divisibility by 2, 3, 4, 5, 6, 9, and 10?",
              solution: "Use individual rules: by 2 c is even; by 3, 11+c is divisible by 3; by 4, 8c is divisible by 4; by 5 c is 0 or 5; by 6 both 2 and 3 rules; by 9, 11+c is divisible by 9; by 10 c is 0.",
              answer: "2: 0,2,4,6,8 | 3: 1,4,7 | 4: 0,4,8 | 5: 0,5 | 6: 4 | 9: 7 | 10: 0"
            },
            {
              question: "If Y7543X is divisible by 44, how many possible values of X and Y are there?",
              solution: "44 = 4 x 11. Divisibility by 4 requires 3X to be 32 or 36, so X = 2 or 6. For divisibility by 11, (Y+5+3) - (7+4+X) must be 0 or a multiple of 11. This gives (X,Y) = (2,5) or (6,9).",
              answer: "2 possible pairs"
            },
            {
              question: "If 78765XY is divisible by 12, how many different two-digit values of XY are possible?",
              solution: "12 requires divisibility by 3 and 4. Last two digits XY must be divisible by 4 and digit sum 33+X+Y must be divisible by 3. Valid two-digit values are 12, 24, 36, 48, 60, 72, 84, and 96.",
              answer: "8"
            },
            {
              question: "How many even integers n, 100 <= n <= 200, are divisible by neither 7 nor 9?",
              solution: "There are 51 even integers from 100 to 200. Multiples of 14 are 7, multiples of 18 are 6, and common multiples of 126 are 1. By inclusion-exclusion, divisible by 7 or 9 among evens = 7+6-1 = 12. So neither = 51-12.",
              answer: "39"
            },
            {
              question: "215643XY is divisible by 18. What can be the unit digit of X*Y?",
              solution: "18 requires divisibility by 2 and 9. Y must be even and 21+X+Y must be divisible by 9, so X+Y is 6 or 15. Possible product unit digits include 0, 4, 6, and 8; among the given options, 6 is possible.",
              answer: "6"
            },
            {
              question: "306306 is always divisible by which options?",
              solution: "306306 is divisible by 7, 9, 11, and 13. Therefore it satisfies every listed condition.",
              answer: "All of these"
            },
            {
              question: "555555 is always divisible by which options?",
              solution: "555555 is divisible by 37, 5, 11, and 1001. Therefore it satisfies every listed condition.",
              answer: "All of these"
            }
          ]
        },
        {
          title: "Unit Digit",
          simpleConceptSteps: [
            "Use only the last digit. Example: 422^423 behaves like 2^423.",
            "Use cycles. Example: 2 cycles as 2,4,8,6; 423 divided by 4 leaves remainder 3, so answer is 8.",
            "For products, solve last digits only. Example: 545^3 ends in 5 and 393^2 ends in 9, so product ends in 5.",
            "For factorial terms, 5! or higher ends in 0. Example: 5! = 120."
          ],
          conceptSteps: [
            "Step 1: Reduce the base to its unit digit. Example: 422^423 behaves like 2^423 because only the last digit 2 matters.",
            "Step 2: Use the power cycle. Example: cycle of 2 is 2, 4, 8, 6. Since 423 ÷ 4 leaves remainder 3, 2^423 ends in the 3rd cycle digit, 8.",
            "Step 3: If the exponent is exactly divisible by the cycle length, take the last cycle value. Example: 98^96 behaves like 8^96. Cycle of 8 is 8, 4, 2, 6; 96 ÷ 4 leaves remainder 0, so unit digit is 6.",
            "Step 4: For products and sums, calculate each unit digit separately. Example: 545^3 ends in 5 and 393^2 behaves like 3^2 = 9, so product unit digit = 5 x 9 = 45, answer 5.",
            "Step 5: For tower powers, determine only the exponent pattern. Example: 19^(19^...) behaves like 9^odd. Odd powers of 9 end in 9.",
            "Step 6: For factorial expressions, terms containing 5! create unit digit 0. Example: (5!)16! has 5! = 120, so the term ends in 0; if every term ends in 0, the sum also ends in 0."
          ],
          typeGuide: [
            "Type 1: Unit digit of a single large power using cycles.",
            "Type 2: Unit digit of product or sum using only last digits.",
            "Type 3: Tower powers where only parity or cycle position matters.",
            "Type 4: Factorial expressions where terms after 5! usually end in zero."
          ],
          questions: [
            "Find the unit digit: 422^423.",
            "Find the unit digit: 4177^753.",
            "Find the unit digit: 545^3 x 393^2.",
            "Find the unit digit: 98^96.",
            "Find the unit digit of 222^333 + 333^222.",
            "Find the unit digit of 19^(19^(19^19...)).",
            "Find the unit digit of 17^(18^(19^20...)).",
            "Find the unit digit of 8^n + 2^n if the unit digit of 4^n is not 6. Options: 0, 2, 4, 6, 8.",
            "How many distinct values can the unit digit of 1^n + 2^n + 3^n + ... + 9^n assume, where n is natural? Options: 1, 2, 3, 4, 5.",
            "What is the unit digit of (1!)20! + (2!)19! + (3!)(18!) + ... + (19!)2! + (20!)1!?",
            "What is the unit digit of 28^29 * 32^32 + 33^33 - 34^34 * 37^37?",
            "The unit digit of 28^29 * 32^32 is divided by the unit digit of 34^34 * 37^37. If the result is x and x is raised to power 372, find the unit digit of x^372."
          ],
          solved: [
            {
              question: "Find the unit digit of 422^423.",
              solution: "Only unit digit matters. 422 behaves like 2. Cycle of 2 is 2, 4, 8, 6. 423 divided by 4 leaves remainder 3, so choose the 3rd digit.",
              answer: "8"
            },
            {
              question: "Find the unit digit of 545^3 x 393^2.",
              solution: "545^3 has unit digit 5. 393 behaves like 3; 3^2 has unit digit 9. Product unit digit = 5 x 9 = 45.",
              answer: "5"
            },
            {
              question: "Find the unit digit of 222^333 + 333^222.",
              solution: "222 behaves like 2. 333 mod cycle 4 gives remainder 1, so 2^333 ends in 2. 333 behaves like 3. 222 mod 4 gives remainder 2, so 3^222 ends in 9. Sum unit digit = 2 + 9 = 11.",
              answer: "1"
            },
            {
              question: "Find the unit digit of 4177^753.",
              solution: "Only unit digit 7 matters. Cycle of 7 is 7, 9, 3, 1. Since 753 leaves remainder 1 when divided by 4, choose the 1st digit.",
              answer: "7"
            },
            {
              question: "Find the unit digit of 98^96.",
              solution: "Only unit digit 8 matters. Cycle of 8 is 8, 4, 2, 6. Since 96 is divisible by 4, choose the 4th digit.",
              answer: "6"
            },
            {
              question: "Find the unit digit of 19^(19^(19^19...)).",
              solution: "Only unit digit 9 matters. The exponent is odd because it is a power of 19. Odd powers of 9 end in 9.",
              answer: "9"
            },
            {
              question: "Find the unit digit of 17^(18^(19^20...)).",
              solution: "Only unit digit 7 matters. Cycle length of 7 is 4. The exponent 18^(large positive integer) is divisible by 4, so choose the 4th digit in cycle 7,9,3,1.",
              answer: "1"
            },
            {
              question: "Find the unit digit of 8^n + 2^n if the unit digit of 4^n is not 6.",
              solution: "The unit digit of 4^n is not 6 only when n is odd. For odd n, 8^n and 2^n have complementary unit digits adding to 10.",
              answer: "0"
            },
            {
              question: "How many distinct unit digit values can 1^n + 2^n + ... + 9^n assume?",
              solution: "Check n modulo 4. For n odd and n = 2 mod 4, the sum has unit digit 5. For n divisible by 4, the sum has unit digit 3. Hence there are two possible unit digits.",
              answer: "2"
            },
            {
              question: "Find the unit digit of (1!)20! + (2!)19! + ... + (20!)1!.",
              solution: "Every term contains at least one factorial of 5 or more, so every term ends in 0. The sum also ends in 0.",
              answer: "0"
            },
            {
              question: "Find the unit digit of 28^29 * 32^32 + 33^33 - 34^34 * 37^37.",
              solution: "28^29 ends in 8 and 32^32 ends in 6, product ends in 8. 33^33 ends in 3. 34^34 ends in 6 and 37^37 ends in 7, product ends in 2. Final unit digit = 8 + 3 - 2 = 9.",
              answer: "9"
            },
            {
              question: "If x is the unit digit of (28^29 * 32^32) divided by the unit digit of (34^34 * 37^37), find the unit digit of x^372.",
              solution: "Numerator unit digit is 8. Denominator unit digit is 2. So x = 4. Since 372 is even, 4^372 ends in 6.",
              answer: "6"
            }
          ]
        },
        {
          title: "Concept of Factors",
          simpleConceptSteps: [
            "Prime-factorize first. Example: 1280 = 2^8 x 5.",
            "Total factors: add 1 to powers and multiply. Example: (8+1)(1+1) = 18.",
            "Odd factors ignore 2. Example: odd factors = (1+1) = 2, so even factors = 18 - 2 = 16.",
            "Sum of factors: multiply prime-power sums. Example: (1+2+...+256)(1+5) = 511 x 6 = 3066."
          ],
          conceptSteps: [
            "Prime-factorize first. Example: 1280 = 2^8 x 5.",
            "Total factors: add 1 to each power. Example: (8+1)(1+1) = 18.",
            "Odd factors ignore 2; even factors = total - odd. Example: odd = 2, even = 18 - 2 = 16.",
            "Sum of factors: multiply prime-power sums. Example: (1+2+...+256)(1+5) = 511 x 6 = 3066.",
            "Conditional factors: force required powers. Example: divisible by 10 needs 2^1 and 5^1, so choices = 8 x 1 = 8."
          ],
          typeGuide: [
            "Type 1: Total number of factors using prime factorization.",
            "Type 2: Sum and product of factors.",
            "Type 3: Odd, even, square, and cube factors.",
            "Type 4: Factors with conditions such as divisible by 10 or multiples of 120.",
            "Type 5: Co-prime factor pair formation."
          ],
          questions: [
            "Given N = 1280, find the number of factors.",
            "Given N = 1280, find the sum of factors.",
            "Given N = 1280, find the number of even factors.",
            "Given N = 1280, find the number of odd factors.",
            "Given N = 1280, find the number of perfect square factors.",
            "Given N = 1280, find the number of perfect cube factors.",
            "Given N = 1280, find the number of factors divisible by 10.",
            "Given N = 1280, find the sum of perfect square factors.",
            "Given N = 1280, find the sum of perfect cube factors.",
            "Given N = 1280, find the sum of factors divisible by 10.",
            "Given N = 1280, find the sum of even factors.",
            "Given N = 1280, find the sum of odd factors.",
            "Given N = 1280, find the product of all factors.",
            "Given N = 1280, find the number of ways it can be written as a product of 2 co-prime numbers.",
            "How many factors of 2^8 * 3^6 * 5^4 * 10^5 are multiples of 120? Options: 540, 660, 594, 792.",
            "Number N = 2^6 * 5^5 * 7^6 * 10^7. How many factors of N are even? Options: 1183, 1200, 1050, 840."
          ],
          solved: [
            {
              question: "Given N = 1280, find the number of factors.",
              solution: "1280 = 128 x 10 = 2^7 x 2 x 5 = 2^8 x 5^1. Total factors = (8+1)(1+1).",
              answer: "18"
            },
            {
              question: "Given N = 1280, find the number of odd factors.",
              solution: "Odd factors do not contain 2. Since 1280 = 2^8 x 5^1, ignore 2^8. Odd factors = (1+1).",
              answer: "2"
            },
            {
              question: "Given N = 1280, find the number of factors divisible by 10.",
              solution: "1280 = 2^8 x 5^1. A factor divisible by 10 must contain at least one 2 and one 5. Power of 2 can be 1 to 8: 8 choices. Power of 5 must be 1: 1 choice.",
              answer: "8"
            },
            {
              question: "Given N = 1280, find the sum of factors.",
              solution: "1280 = 2^8 x 5. Sum of factors = (1+2+...+2^8)(1+5) = (2^9-1)(6) = 511 x 6.",
              answer: "3066"
            },
            {
              question: "Given N = 1280, find the number of even factors.",
              solution: "Total factors = 18 and odd factors = 2. Even factors = total factors - odd factors.",
              answer: "16"
            },
            {
              question: "Given N = 1280, find the number of perfect square factors.",
              solution: "1280 = 2^8 x 5^1. For square factors, exponents must be even. Power of 2 can be 0,2,4,6,8 and power of 5 can only be 0.",
              answer: "5"
            },
            {
              question: "Given N = 1280, find the number of perfect cube factors.",
              solution: "Cube factor exponents must be multiples of 3. Power of 2 can be 0,3,6 and power of 5 can only be 0.",
              answer: "3"
            },
            {
              question: "Given N = 1280, find the sum of perfect square factors.",
              solution: "Square factors are 2^0, 2^2, 2^4, 2^6, and 2^8. Sum = 1 + 4 + 16 + 64 + 256.",
              answer: "341"
            },
            {
              question: "Given N = 1280, find the sum of perfect cube factors.",
              solution: "Cube factors are 2^0, 2^3, and 2^6. Sum = 1 + 8 + 64.",
              answer: "73"
            },
            {
              question: "Given N = 1280, find the sum of factors divisible by 10.",
              solution: "Factors divisible by 10 are 5 x 2^a where a = 1 to 8. Sum = 5(2+4+8+16+32+64+128+256).",
              answer: "2550"
            },
            {
              question: "Given N = 1280, find the sum of even factors.",
              solution: "Sum of all factors = 3066. Odd factors are 1 and 5, sum = 6. Sum of even factors = 3066 - 6.",
              answer: "3060"
            },
            {
              question: "Given N = 1280, find the sum of odd factors.",
              solution: "Odd factors do not contain 2. Since 1280 = 2^8 x 5, odd factors are 1 and 5.",
              answer: "6"
            },
            {
              question: "Given N = 1280, find the product of all factors.",
              solution: "Product of all factors of N is N^(number of factors/2). Here number of factors is 18.",
              answer: "1280^9"
            },
            {
              question: "Given N = 1280, find the number of ways it can be written as product of 2 co-prime numbers.",
              solution: "1280 has two distinct prime factors: 2 and 5. Number of unordered co-prime factor-pair ways = 2^(2-1).",
              answer: "2"
            },
            {
              question: "How many factors of 2^8 * 3^6 * 5^4 * 10^5 are multiples of 120?",
              solution: "Number = 2^13 * 3^6 * 5^9. A multiple of 120 = 2^3 * 3 * 5. Choices: power of 2 from 3 to 13 = 11, power of 3 from 1 to 6 = 6, power of 5 from 1 to 9 = 9. Total = 11 x 6 x 9.",
              answer: "594"
            },
            {
              question: "N = 2^6 * 5^5 * 7^6 * 10^7. How many factors of N are even?",
              solution: "N = 2^13 * 5^12 * 7^6. Even factors need power of 2 at least 1. Choices = 13 x 13 x 7.",
              answer: "1183"
            }
          ]
        },
        {
          title: "Concept of Number of Zeroes",
          simpleConceptSteps: [
            "Trailing zero means factor 10 = 2 x 5, so count 5s in factorials.",
            "For n!, divide by 5, 25, 125, and add. Example: 137! gives 27+5+1 = 33 zeroes.",
            "For composite powers, factorize first. Example: 14 = 2 x 7, so 153!/14^n depends on 7s: 21+3 = 24.",
            "For products, add zero counts. Example: 5! x 10! x 15! gives 1+2+3 = 6 zeroes."
          ],
          conceptSteps: [
            "Step 1: A zero is formed by 10 = 2 x 5. In factorials, 2s are more common, so count 5s. Example: 25! has floor(25/5)+floor(25/25)=5+1=6 zeroes.",
            "Step 2: For n!, keep dividing by powers of 5. Example: 137! has floor(137/5)+floor(137/25)+floor(137/125)=27+5+1=33 zeroes.",
            "Step 3: For n!/5^k, maximum k equals the power of 5 in n!. Example: in 128!, power of 5 = 25+5+1 = 31, so maximum k = 31.",
            "Step 4: For composite divisors, factorize and compare limiting primes. Example: 153!/14^n, 14 = 2 x 7. Power of 7 = floor(153/7)+floor(153/49)=21+3=24, so n = 24.",
            "Step 5: For products of factorials, add zeroes. Example: 5! x 10! x 15! has zeroes 1 + 2 + 3 = 6.",
            "Step 6: For sums of factorials, check the non-zero-ending small terms. Example: 4! + 8! + 12! + ... ends like 24 + multiples of 10, so it has 0 trailing zeroes."
          ],
          typeGuide: [
            "Type 1: Trailing zeroes in n! by counting factors of 5.",
            "Type 2: Highest power of a prime or composite number in n!.",
            "Type 3: Trailing zeroes in product of factorials by adding zero counts.",
            "Type 4: Trailing zeroes in sums of factorials by identifying the smallest effective term.",
            "Type 5: Factorial power expressions such as 30!30!."
          ],
          questions: [
            "Find the number of trailing zeroes in 137!.",
            "Find the difference between the number of zeroes in 111! and 145!.",
            "A number X = 128! / 5^n is given. Find the maximum value of n such that X is an integer.",
            "Find the largest value of n such that 153! / 14^n is an integer.",
            "Find the largest value of n such that 163! / 20^n is an integer.",
            "How many zeroes are there at the end of 5! x 10! x 15! x 20! x 25!?",
            "How many zeroes are there at the end of 4! + 8! + 12! + 16! + 20!?",
            "How many trailing zeroes are there in 1!1! + 2!2! + 3!3! + 4!4! + ... + 30!30!?"
          ],
          solved: [
            {
              question: "Find the number of trailing zeroes in 137!.",
              solution: "Trailing zeroes = floor(137/5) + floor(137/25) + floor(137/125) = 27 + 5 + 1.",
              answer: "33"
            },
            {
              question: "Find the difference between the number of zeroes in 111! and 145!.",
              solution: "Zeroes in 111! = 22 + 4 = 26. Zeroes in 145! = 29 + 5 + 1 = 35. Difference = 35 - 26.",
              answer: "9"
            },
            {
              question: "Find the maximum n such that 128! / 5^n is an integer.",
              solution: "Maximum n equals the power of 5 in 128!. floor(128/5) + floor(128/25) + floor(128/125) = 25 + 5 + 1.",
              answer: "31"
            },
            {
              question: "Find the largest n such that 153! / 14^n is an integer.",
              solution: "14 = 2 x 7. Power of 7 in 153! is floor(153/7) + floor(153/49) = 21 + 3. Since 2 is more abundant, 7 limits the answer.",
              answer: "24"
            },
            {
              question: "Find the largest n such that 163! / 20^n is an integer.",
              solution: "20 = 2^2 x 5. Power of 5 in 163! is 32 + 6 + 1 = 39. Power of 2 is abundant enough, so 5 limits the answer.",
              answer: "39"
            },
            {
              question: "How many zeroes are at the end of 5! x 10! x 15! x 20! x 25!?",
              solution: "Trailing zeroes add in multiplication: 5! has 1, 10! has 2, 15! has 3, 20! has 4, 25! has 6. Total = 1+2+3+4+6.",
              answer: "16"
            },
            {
              question: "How many zeroes are at the end of 4! + 8! + 12! + 16! + 20!?",
              solution: "All terms except 4! are divisible by 10. Since 4! = 24, the sum ends like 24 plus multiples of 10, so it does not end in zero.",
              answer: "0"
            },
            {
              question: "How many trailing zeroes are in 1!1! + 2!2! + 3!3! + 4!4! + ... + 30!30!?",
              solution: "For terms from 5!5! onward, each term ends in zero. The first four terms contribute 1 + 4 + 36 + 576 = 617, which ends in 7. Adding multiples of 10 keeps unit digit 7.",
              answer: "0"
            }
          ]
        },
        {
          title: "Repetitions and Occurrence of Digits",
          simpleConceptSteps: [
            "Split by digit length. Example: 1-9 gives 9 digits; 10-99 gives 90 x 2 = 180 digits.",
            "For nth digit, subtract completed blocks. Example: 373 - 189 = 184 digits into three-digit numbers.",
            "Divide by current digit length. Example: 184 divided by 3 = 61 remainder 1, so answer is 1st digit of 161 = 1.",
            "For a sequence starting at 501, count directly. Example: 205th digit gives 204/3 = 68 full numbers, next is 569."
          ],
          conceptSteps: [
            "Step 1: Split by digit length. Example: in 123456789101112..., digits from 1 to 9 = 9, digits from 10 to 99 = 90 x 2 = 180, so up to 99 there are 189 digits.",
            "Step 2: To find an nth digit, subtract completed blocks. Example: for the 373rd digit, remaining after 1-99 is 373 - 189 = 184 digits in three-digit numbers.",
            "Step 3: Divide by current digit length. Example: 184 ÷ 3 = 61 remainder 1. After 61 full numbers from 100 to 160, the next number is 161, and the 1st digit is 1.",
            "Step 4: For a sequence starting at another number, count from that number. Example: 501502503..., the 205th digit gives 204 completed digits = 68 full numbers, so next number is 569 and answer is 5.",
            "Step 5: For digit occurrence, combine complete blocks and leftovers. Example: first 532 digits cover 1-99 plus 343 digits. Digit 9 appears 20 times in 1-99, 20 times from 100-199, and once in 209, total 41."
          ],
          typeGuide: [
            "Type 1: Find the nth digit in a long side-by-side number string.",
            "Type 2: Count occurrence of a digit in the first k written digits.",
            "Type 3: Start from a non-1 number and locate the nth digit.",
            "Type 4: Count repeated digit numbers or digit frequency by place value."
          ],
          questions: [
            "A person writes natural numbers from 1 to 1000 sidewise as 12345...9989991000. Find the 373rd digit. Given answer: 1st digit of 161 = 1.",
            "In the same sequence, find the 476th digit. Given answer: 2nd digit of 195 = 9.",
            "How many times is digit 9 written in the first 532 digits? Given answer: 41.",
            "A person writes natural numbers from 501502503504...898899900 sidewise. What is the 205th digit? Given answer: 1st digit of 569 = 5."
          ],
          solved: [
            {
              question: "Find the 373rd digit in 123456789101112... .",
              solution: "Digits from 1 to 9 = 9. Remaining position = 373 - 9 = 364. Two-digit numbers contribute 90 x 2 = 180 digits. Remaining = 364 - 180 = 184. Now in three-digit numbers, 184th digit means 61 full numbers use 183 digits, so next digit is 1st digit of 161.",
              answer: "1"
            },
            {
              question: "Find the 476th digit in 123456789101112... .",
              solution: "After 1-digit and 2-digit numbers, used digits = 9 + 180 = 189. Remaining = 476 - 189 = 287. In 3-digit numbers, 95 full numbers use 285 digits, so next number is 195 and required digit is its 2nd digit.",
              answer: "9"
            },
            {
              question: "How many times is digit 9 written in the first 532 digits of 123456789101112...?",
              solution: "First 189 digits cover 1 to 99. Digit 9 appears 20 times there. Remaining 343 digits cover 114 full three-digit numbers from 100 to 213 plus the first digit of 214. In 100 to 199, digit 9 appears 20 times in the last two places. In 200 to 213, digit 9 appears once in 209. Total = 20 + 20 + 1.",
              answer: "41"
            },
            {
              question: "From 501502503...900, find the 205th digit.",
              solution: "All numbers are three-digit. 204 digits complete 68 numbers from 501 to 568. The next number is 569, and the 205th digit is its first digit.",
              answer: "5"
            }
          ]
        },
        {
          title: "LCM and HCF",
          simpleConceptSteps: [
            "Use LCM for common time or common multiple. Example: bells at 2,4,6,8,10,12 meet every 120 seconds.",
            "Use HCF for maximum equal grouping. Example: HCF(48,72,108) = 12 plants per row.",
            "Same remainder: take HCF of differences. Example: 127-55=72, 175-127=48, 175-55=120, HCF = 24.",
            "Different remainders: subtract remainders first. Example: 150-6=144, 194-2=192, 245-5=240, HCF = 48."
          ],
          conceptSteps: [
            "Step 1: Choose LCM or HCF by meaning. Example: bells tolling together means common time, so use LCM; equal rows or equal boxes means maximum group size, so use HCF.",
            "Step 2: Ratio with LCM: write numbers as ratio parts times x. Example: numbers in ratio 2:3 are 2x and 3x. LCM = 6x. If LCM = 54, then x = 9, numbers are 18 and 27, sum = 45.",
            "Step 3: Repeated events use LCM and include starting time if asked. Example: intervals 2,4,6,8,10,12 have LCM 120 seconds. In 1800 seconds, together count = 1800/120 + 1 = 16.",
            "Step 4: Same remainder uses HCF of differences. Example: 55,127,175 leave same remainder, so take HCF(127-55, 175-127, 175-55) = HCF(72,48,120) = 24.",
            "Step 5: Different remainders: subtract remainders first. Example: 150,194,245 leave 6,2,5, so adjusted numbers are 144,192,240; HCF = 48.",
            "Step 6: Least number with related remainders can use LCM. Example: remainders 2,19,26 for divisors 18,35,42 give divisor - remainder = 16 each. So N+16 is multiple of LCM(18,35,42)=630, hence N=614.",
            "Step 7: Minimum rows, boxes, or square pieces use largest common size. Example: cloth 54 x 90 has largest square side HCF(54,90)=18, so pieces = (54/18)(90/18)=3 x 5 = 15."
          ],
          typeGuide: [
            "Type 1: Ratio and LCM/HCF relation.",
            "Type 2: Bell or event repetition using LCM.",
            "Type 3: Same remainder and different remainder problems.",
            "Type 4: Greatest divisor after subtracting remainders.",
            "Type 5: Minimum rows, boxes, or square pieces using HCF."
          ],
          questions: [
            "If the ratio of two numbers is 2:3 and their LCM is 54, find the sum of the two numbers.",
            "Six bells toll together at intervals of 2, 4, 6, 8, 10, and 12 seconds. In 30 minutes, how many times do they toll together?",
            "Find the third smallest number greater than divisors which when divided by 8, 10, and 12 leaves remainder 5 in each case.",
            "Find the least possible number which when divided by 18, 35, or 42 leaves remainders 2, 19, and 26 respectively.",
            "Find the smallest number greater than its divisors which when divided by 9 and 11 leaves remainders 5 and 2 respectively.",
            "The LCM of two numbers is 48. The numbers are in ratio 2:3. Find their sum.",
            "Let N be the greatest number that divides 1305, 4665, and 6905 leaving the same remainder in each case. Find the sum of digits of N.",
            "Find the greatest number which on dividing 1657 and 2037 leaves remainders 6 and 5 respectively.",
            "Find the least multiple of 13 which when divided by 5 and 7 gives remainders 3 and 5 respectively.",
            "Find the least number which when divided by 5 and 7 gives remainders 3 and 2 respectively.",
            "Find the greatest number that divides 150, 194, and 245 leaving remainders 6, 2, and 5 respectively.",
            "Find the greatest number that divides 55, 127, and 175 leaving the same remainder in each case.",
            "48 rose plants, 72 marigold plants, and 108 lotus plants are planted in rows such that each row has equal number of plants and each row has one variety only. Find the least number of rows.",
            "A rectangular cloth of 54 x 90 units is cut into equal squares. Find the minimum number of square pieces with no wastage.",
            "Sweet varieties with counts 32, 216, 136, 88, 184, and 120 are packed so each box has the same variety and same number of sweets. Find the minimum number of boxes."
          ],
          solved: [
            {
              question: "If the ratio of two numbers is 2:3 and their LCM is 54, find their sum.",
              solution: "Let numbers be 2x and 3x. Since 2 and 3 are co-prime, LCM = 6x. So 6x = 54, x = 9. Numbers are 18 and 27.",
              answer: "45"
            },
            {
              question: "Six bells toll at intervals of 2, 4, 6, 8, 10, and 12 seconds. In 30 minutes, how many times do they toll together?",
              solution: "They toll together every LCM(2,4,6,8,10,12) seconds. LCM = 120 seconds. 30 minutes = 1800 seconds. Together tolls = 1800/120 + 1 including the starting toll.",
              answer: "16"
            },
            {
              question: "48, 72, and 108 plants are arranged in rows with equal number in each row and one variety per row. Find least number of rows.",
              solution: "To minimize rows, maximize plants per row. Use HCF(48,72,108) = 12. Rows = 48/12 + 72/12 + 108/12 = 4 + 6 + 9.",
              answer: "19"
            },
            {
              question: "Find the third smallest number greater than divisors which leaves remainder 5 when divided by 8, 10, and 12.",
              solution: "Numbers are LCM(8,10,12)k + 5 = 120k + 5. Greater than divisors starts at k=1: 125, 245, 365.",
              answer: "365"
            },
            {
              question: "Find the least number which when divided by 18, 35, and 42 leaves remainders 2, 19, and 26.",
              solution: "Each divisor minus remainder is 16. So N + 16 is divisible by 18, 35, and 42. LCM = 630, so N = 630 - 16.",
              answer: "614"
            },
            {
              question: "Find the smallest number greater than its divisors which when divided by 9 and 11 leaves remainders 5 and 2.",
              solution: "Solve N = 9a + 5 and N = 11b + 2. Checking numbers 5,14,23,32,41,50,59,68 gives 68 as the first number that leaves remainder 2 on division by 11.",
              answer: "68"
            },
            {
              question: "The LCM of two numbers is 48 and the numbers are in ratio 2:3. Find their sum.",
              solution: "Let numbers be 2x and 3x. Since 2 and 3 are co-prime, LCM = 6x = 48. Hence x = 8 and numbers are 16 and 24.",
              answer: "40"
            },
            {
              question: "N is the greatest number dividing 1305, 4665, and 6905 leaving the same remainder. Find sum of digits of N.",
              solution: "For same remainder, take HCF of differences: 4665-1305=3360, 6905-4665=2240, 6905-1305=5600. HCF = 1120. Sum of digits = 1+1+2+0.",
              answer: "4"
            },
            {
              question: "Find the greatest number which divides 1657 and 2037 leaving remainders 6 and 5.",
              solution: "Subtract remainders: 1657-6=1651 and 2037-5=2032. Required number = HCF(1651,2032) = 127.",
              answer: "127"
            },
            {
              question: "Find the least multiple of 13 which when divided by 5 and 7 leaves remainders 3 and 5.",
              solution: "Check multiples of 13 that are 3 mod 5: 13, 78, 143, 208. Among these, 208 leaves remainder 5 when divided by 7.",
              answer: "208"
            },
            {
              question: "Find the least number which when divided by 5 and 7 leaves remainders 3 and 2.",
              solution: "Numbers that are 3 mod 5 are 3, 8, 13, 18, 23. The first that leaves remainder 2 on division by 7 is 23.",
              answer: "23"
            },
            {
              question: "Find the greatest number dividing 150, 194, and 245 leaving remainders 6, 2, and 5.",
              solution: "Subtract remainders: 144, 192, 240. HCF(144,192,240) = 48.",
              answer: "48"
            },
            {
              question: "Find the greatest number dividing 55, 127, and 175 leaving the same remainder.",
              solution: "For same remainder, take HCF of differences: 127-55=72, 175-127=48, 175-55=120. HCF = 24.",
              answer: "24"
            },
            {
              question: "A 54 x 90 cloth is cut into equal squares. Find the minimum number of square pieces with no wastage.",
              solution: "Use the largest square side = HCF(54,90) = 18. Number of squares = (54/18)(90/18) = 3 x 5.",
              answer: "15"
            },
            {
              question: "Sweet counts 32, 216, 136, 88, 184, and 120 are packed with same variety and same count per box. Find minimum boxes.",
              solution: "To minimize boxes, maximize sweets per box. HCF of all counts is 8. Total sweets = 776. Boxes = 776/8.",
              answer: "97"
            }
          ]
        }
      ],
      practicePlan: "Study the seven subtopics in order. Start with decimal conversion and divisibility, then move to unit digit, factors, zeroes, digit occurrence, and finally LCM-HCF word problems. After every subtopic, solve 10-15 questions before moving ahead."
    },
    "Surds and Indices": {
      definition: "Surds and Indices deal with powers, roots, laws of exponents, and simplification of radical expressions. This topic is small but useful for quick simplification questions.",
      practiceSets: [
        {
          title: "Square and Square Roots",
          simpleConceptSteps: [
            "Square means multiplying a number by itself. Example: 25^2 = 25 x 25 = 625.",
            "Square root means finding the number whose square is given. Example: sqrt(625) = 25.",
            "If two numbers have sum S and product P, then sum of squares = S^2 - 2P.",
            "If two numbers have product P and difference D, then sum of squares = D^2 + 2P."
          ],
          questions: [
            "The product of two numbers is 45 and their difference is 4. Find the sum of their squares.",
            "The sum of two numbers is 24 and their product is 143. Find the sum of their squares.",
            "How many perfect squares lie between 120 and 300?",
            "The sum of a positive integer and its square is 2450. Find the integer.",
            "Find the largest five-digit perfect square."
          ],
          solved: [
            {
              question: "The product of two numbers is 45 and their difference is 4. Find the sum of their squares.",
              solution: "Let the numbers be a and b. We know (a-b)^2 = a^2 + b^2 - 2ab. So a^2 + b^2 = (a-b)^2 + 2ab = 4^2 + 2x45 = 16 + 90.",
              answer: "106"
            },
            {
              question: "The sum of two numbers is 24 and their product is 143. Find the sum of their squares.",
              solution: "Use (a+b)^2 = a^2 + b^2 + 2ab. Therefore a^2 + b^2 = (a+b)^2 - 2ab = 24^2 - 2x143 = 576 - 286.",
              answer: "290"
            },
            {
              question: "How many perfect squares lie between 120 and 300?",
              solution: "Find first and last square in the range. 11^2 = 121 and 17^2 = 289. So squares are 11^2, 12^2, 13^2, 14^2, 15^2, 16^2, 17^2. Count = 17 - 11 + 1.",
              answer: "7"
            },
            {
              question: "The sum of a positive integer and its square is 2450. Find the integer.",
              solution: "Let the integer be n. Then n^2 + n = 2450. Check nearby squares: 49^2 = 2401 and 2401 + 49 = 2450.",
              answer: "49"
            },
            {
              question: "Find the largest five-digit perfect square.",
              solution: "The largest five-digit number is 99999. sqrt(99999) is just below 317 because 317^2 = 100489. So try 316^2 = 99856.",
              answer: "99856"
            }
          ]
        },
        {
          title: "Perfect Square Conditions",
          simpleConceptSteps: [
            "In a perfect square, every prime factor has an even power.",
            "To make a number a perfect square by multiplication, multiply by the primes with odd powers.",
            "To make a number a perfect square by division, divide by the extra primes with odd powers.",
            "For nearest perfect square questions, compare with the squares just below and just above the number."
          ],
          questions: [
            "Find the smallest positive integer which must be multiplied by 392 to make a perfect square.",
            "Find the smallest number to be added to 8958 to make it a perfect square.",
            "Find the least number to be subtracted from 0.000326 to make it a perfect square.",
            "Check whether 63592 is a perfect square."
          ],
          solved: [
            {
              question: "Find the smallest positive integer which must be multiplied by 392 to make a perfect square.",
              solution: "Prime factorize 392 = 49 x 8 = 7^2 x 2^3. For a perfect square, powers must be even. 2^3 has odd power, so multiply by 2 to make 2^4.",
              answer: "2"
            },
            {
              question: "Find the smallest number to be added to 8958 to make it a perfect square.",
              solution: "Find nearby squares. 94^2 = 8836 and 95^2 = 9025. Since 8958 lies between them, the next perfect square is 9025. Required addition = 9025 - 8958.",
              answer: "67"
            },
            {
              question: "Find the least number to be subtracted from 0.000326 to make it a perfect square.",
              solution: "Write 0.000326 near square decimals. 0.018^2 = 0.000324. Therefore subtract 0.000326 - 0.000324.",
              answer: "0.000002"
            },
            {
              question: "Check whether 63592 is a perfect square.",
              solution: "A perfect square ending in 2 is impossible because square unit digits can only be 0, 1, 4, 5, 6, or 9. Since 63592 ends in 2, it is not a perfect square.",
              answer: "Not a perfect square"
            }
          ]
        },
        {
          title: "Cube and Cube Roots",
          simpleConceptSteps: [
            "Cube means multiplying a number three times. Example: 5^3 = 5x5x5 = 125.",
            "Cube root means finding the number whose cube is given. Example: cube root of 125 = 5.",
            "Use identities for cube expressions. Example: a^3 - b^3 = (a-b)(a^2+ab+b^2).",
            "For perfect cube factorization, prime powers must be multiples of 3."
          ],
          questions: [
            "Find the cube root of 0.000008.",
            "Find (5.5)^3 - (4.5)^3.",
            "The sum of cubes of 22, -15 and -7 is equal to what?",
            "If square root of x is cube root of y, find the relation between x and y."
          ],
          solved: [
            {
              question: "Find the cube root of 0.000008.",
              solution: "0.000008 = 8/1000000 = 8/10^6. Cube root of 8 is 2 and cube root of 10^6 is 10^2 = 100.",
              answer: "0.02"
            },
            {
              question: "Find (5.5)^3 - (4.5)^3.",
              solution: "Use a^3 - b^3 = (a-b)(a^2+ab+b^2). Here a-b = 1. a^2 = 30.25, ab = 24.75, b^2 = 20.25. Sum = 75.25.",
              answer: "75.25"
            },
            {
              question: "The sum of cubes of 22, -15 and -7 is equal to what?",
              solution: "Compute separately: 22^3 = 10648, (-15)^3 = -3375, and (-7)^3 = -343. Sum = 10648 - 3375 - 343 = 6930.",
              answer: "6930"
            },
            {
              question: "If square root of x is cube root of y, find the relation between x and y.",
              solution: "Given x^(1/2) = y^(1/3). Raise both sides to power 6. Left becomes x^3 and right becomes y^2.",
              answer: "x^3 = y^2"
            }
          ]
        },
        {
          title: "Perfect Cube Conditions",
          simpleConceptSteps: [
            "In a perfect cube, every prime factor power must be divisible by 3.",
            "To make a perfect cube by multiplication, add missing prime powers to reach the next multiple of 3.",
            "To make a perfect cube by division, remove extra prime powers so remaining powers are multiples of 3.",
            "A number that is both a perfect square and a perfect cube must be a sixth power."
          ],
          questions: [
            "What is the smallest number by which 625 must be divided so that the quotient is a perfect cube?",
            "By what least number should 675 be multiplied to obtain a perfect cube?",
            "By what least number should 4320 be multiplied to obtain a perfect cube?",
            "The smallest natural number by which 3000 must be divided to make the quotient a perfect cube is what?",
            "Which number is both a perfect square and a perfect cube: 343, 125, 81, 64?",
            "The square of a natural number subtracted from its cube is 48. Find the number."
          ],
          solved: [
            {
              question: "What is the smallest number by which 625 must be divided so that the quotient is a perfect cube?",
              solution: "Prime factorize 625 = 5^4. For a perfect cube, power should be 3 or 6. Divide by 5 so remaining quotient is 5^3 = 125, a perfect cube.",
              answer: "5"
            },
            {
              question: "By what least number should 675 be multiplied to obtain a perfect cube?",
              solution: "675 = 27 x 25 = 3^3 x 5^2. Power of 5 is 2, so multiply by one more 5 to make 5^3.",
              answer: "5"
            },
            {
              question: "By what least number should 4320 be multiplied to obtain a perfect cube?",
              solution: "4320 = 432 x 10 = (2^4 x 3^3) x (2 x 5) = 2^5 x 3^3 x 5. Need 2^6 and 5^3, so multiply by 2 x 5^2 = 50.",
              answer: "50"
            },
            {
              question: "The smallest natural number by which 3000 must be divided to make the quotient a perfect cube is what?",
              solution: "3000 = 3 x 1000 = 3 x 10^3 = 2^3 x 3^1 x 5^3. Divide by 3 so quotient becomes 2^3 x 5^3 = 1000, a perfect cube.",
              answer: "3"
            },
            {
              question: "Which number is both a perfect square and a perfect cube: 343, 125, 81, 64?",
              solution: "A number that is both square and cube is a sixth power. 64 = 2^6, so it is both 8^2 and 4^3.",
              answer: "64"
            },
            {
              question: "The square of a natural number subtracted from its cube is 48. Find the number.",
              solution: "Let the number be n. Then n^3 - n^2 = 48, so n^2(n-1)=48. Try n=4: 4^2 x 3 = 16 x 3 = 48.",
              answer: "4"
            }
          ]
        },
        {
          title: "Laws of Indices",
          simpleConceptSteps: [
            "Same base multiplication: add powers. Example: 2^3 x 2^4 = 2^(3+4) = 2^7 = 128.",
            "Same base division: subtract powers. Example: 5^6 / 5^2 = 5^(6-2) = 5^4 = 625.",
            "Power of a power: multiply powers. Example: (3^2)^4 = 3^(2x4) = 3^8.",
            "Power of a product: distribute the power. Example: (2x3)^3 = 2^3 x 3^3."
          ],
          questions: [
            "Simplify 2^5 x 2^3.",
            "Simplify 7^8 / 7^5.",
            "Simplify (5^2)^3.",
            "Simplify (2^3 x 3^2)^2."
          ],
          solved: [
            {
              question: "Simplify 2^5 x 2^3.",
              solution: "The base is same, so add the powers: 2^5 x 2^3 = 2^(5+3) = 2^8. Now 2^8 = 256.",
              answer: "256"
            },
            {
              question: "Simplify 7^8 / 7^5.",
              solution: "The base is same, so subtract powers: 7^8 / 7^5 = 7^(8-5) = 7^3. Now 7^3 = 343.",
              answer: "343"
            },
            {
              question: "Simplify (5^2)^3.",
              solution: "When a power is raised to another power, multiply powers: (5^2)^3 = 5^(2x3) = 5^6. Now 5^6 = 15625.",
              answer: "15625"
            },
            {
              question: "Simplify (2^3 x 3^2)^2.",
              solution: "Distribute the outside power to each factor: (2^3)^2 x (3^2)^2 = 2^6 x 3^4. Now 2^6 = 64 and 3^4 = 81, so product = 64 x 81.",
              answer: "5184"
            }
          ]
        },
        {
          title: "Zero, Negative and Fractional Indices",
          simpleConceptSteps: [
            "Zero power: any non-zero number raised to 0 is 1. Example: 12^0 = 1.",
            "Negative power means reciprocal. Example: 2^-3 = 1/2^3 = 1/8.",
            "Fractional power means root. Example: 16^(1/2) = square root of 16 = 4.",
            "m/n power means nth root first, then power m. Example: 27^(2/3) = (cube root of 27)^2 = 3^2 = 9."
          ],
          questions: [
            "Find the value of 8^0.",
            "Simplify 3^-2.",
            "Find 81^(1/2).",
            "Find 64^(2/3)."
          ],
          solved: [
            {
              question: "Find the value of 8^0.",
              solution: "Any non-zero number raised to the power 0 is 1. Since 8 is non-zero, 8^0 = 1.",
              answer: "1"
            },
            {
              question: "Simplify 3^-2.",
              solution: "Negative index means reciprocal. So 3^-2 = 1/3^2 = 1/9.",
              answer: "1/9"
            },
            {
              question: "Find 81^(1/2).",
              solution: "Power 1/2 means square root. Therefore 81^(1/2) = square root of 81 = 9.",
              answer: "9"
            },
            {
              question: "Find 64^(2/3).",
              solution: "Power 2/3 means take cube root, then square. Cube root of 64 is 4. Now 4^2 = 16.",
              answer: "16"
            }
          ]
        },
        {
          title: "Simplification of Surds",
          simpleConceptSteps: [
            "A surd is an irrational root left in root form. Example: sqrt(2), sqrt(3), sqrt(5).",
            "Break the number into a perfect square and remaining factor. Example: sqrt(72) = sqrt(36x2) = 6sqrt(2).",
            "Like surds can be added or subtracted. Example: 3sqrt(2) + 5sqrt(2) = 8sqrt(2).",
            "Unlike surds cannot be directly added. Example: sqrt(2) + sqrt(3) stays as it is."
          ],
          questions: [
            "Simplify sqrt(50).",
            "Simplify sqrt(108).",
            "Simplify 3sqrt(5) + 7sqrt(5).",
            "Simplify 5sqrt(3) - 2sqrt(3) + sqrt(3)."
          ],
          solved: [
            {
              question: "Simplify sqrt(50).",
              solution: "Write 50 as 25 x 2. Then sqrt(50) = sqrt(25x2) = sqrt(25) x sqrt(2) = 5sqrt(2).",
              answer: "5sqrt(2)"
            },
            {
              question: "Simplify sqrt(108).",
              solution: "Write 108 as 36 x 3. Then sqrt(108) = sqrt(36x3) = 6sqrt(3).",
              answer: "6sqrt(3)"
            },
            {
              question: "Simplify 3sqrt(5) + 7sqrt(5).",
              solution: "Both are like surds because both contain sqrt(5). Add the coefficients: 3 + 7 = 10.",
              answer: "10sqrt(5)"
            },
            {
              question: "Simplify 5sqrt(3) - 2sqrt(3) + sqrt(3).",
              solution: "All terms are like surds. Combine coefficients: 5 - 2 + 1 = 4.",
              answer: "4sqrt(3)"
            }
          ]
        },
        {
          title: "Multiplication and Division of Surds",
          simpleConceptSteps: [
            "Multiply coefficients together and root parts together. Example: 2sqrt(3) x 4sqrt(5) = 8sqrt(15).",
            "If the root product becomes a perfect square, simplify it. Example: sqrt(8) x sqrt(2) = sqrt(16) = 4.",
            "For division, divide coefficients and root parts. Example: sqrt(18)/sqrt(2) = sqrt(9) = 3.",
            "Always simplify the final surd by removing perfect square factors."
          ],
          questions: [
            "Simplify sqrt(6) x sqrt(24).",
            "Simplify 3sqrt(2) x 5sqrt(8).",
            "Simplify sqrt(75) / sqrt(3).",
            "Simplify 6sqrt(5) / 2sqrt(5)."
          ],
          solved: [
            {
              question: "Simplify sqrt(6) x sqrt(24).",
              solution: "Multiply inside roots: sqrt(6) x sqrt(24) = sqrt(144). Since sqrt(144) = 12.",
              answer: "12"
            },
            {
              question: "Simplify 3sqrt(2) x 5sqrt(8).",
              solution: "Multiply coefficients and roots: 3x5 x sqrt(2x8) = 15sqrt(16). Since sqrt(16)=4, value = 15x4.",
              answer: "60"
            },
            {
              question: "Simplify sqrt(75) / sqrt(3).",
              solution: "Divide under one root: sqrt(75)/sqrt(3) = sqrt(75/3) = sqrt(25) = 5.",
              answer: "5"
            },
            {
              question: "Simplify 6sqrt(5) / 2sqrt(5).",
              solution: "Divide coefficients and surds separately: (6/2) x (sqrt(5)/sqrt(5)) = 3 x 1.",
              answer: "3"
            }
          ]
        },
        {
          title: "Rationalization",
          simpleConceptSteps: [
            "Rationalization removes root from the denominator.",
            "For one surd denominator, multiply numerator and denominator by the same surd. Example: 1/sqrt(3) = sqrt(3)/3.",
            "For binomial denominator, multiply by the conjugate. Example: 1/(sqrt(5)+2) multiply by sqrt(5)-2.",
            "Use identity (a+b)(a-b)=a^2-b^2 to remove roots."
          ],
          questions: [
            "Rationalize 1/sqrt(2).",
            "Rationalize 3/sqrt(5).",
            "Rationalize 1/(sqrt(3)+1).",
            "Rationalize 2/(sqrt(5)-sqrt(3))."
          ],
          solved: [
            {
              question: "Rationalize 1/sqrt(2).",
              solution: "Multiply numerator and denominator by sqrt(2): 1/sqrt(2) x sqrt(2)/sqrt(2) = sqrt(2)/2.",
              answer: "sqrt(2)/2"
            },
            {
              question: "Rationalize 3/sqrt(5).",
              solution: "Multiply numerator and denominator by sqrt(5): 3sqrt(5)/(sqrt(5)x sqrt(5)) = 3sqrt(5)/5.",
              answer: "3sqrt(5)/5"
            },
            {
              question: "Rationalize 1/(sqrt(3)+1).",
              solution: "Multiply by conjugate sqrt(3)-1. Denominator becomes (sqrt(3))^2 - 1^2 = 3 - 1 = 2.",
              answer: "(sqrt(3)-1)/2"
            },
            {
              question: "Rationalize 2/(sqrt(5)-sqrt(3)).",
              solution: "Multiply by conjugate sqrt(5)+sqrt(3). Denominator becomes 5 - 3 = 2. Numerator becomes 2(sqrt(5)+sqrt(3)). Divide by 2.",
              answer: "sqrt(5)+sqrt(3)"
            }
          ]
        },
        {
          title: "Comparison of Powers and Surds",
          simpleConceptSteps: [
            "For same base, compare powers directly. Example: 2^8 > 2^6.",
            "For same exponent, compare bases directly. Example: 5^4 > 3^4.",
            "For different bases and powers, convert to common power if possible. Example: 4^5 = (2^2)^5 = 2^10.",
            "For surds, square both positive sides to compare. Example: sqrt(7) and 2.5; compare 7 and 6.25."
          ],
          questions: [
            "Compare 2^10 and 4^5.",
            "Compare 3^8 and 9^4.",
            "Which is greater: sqrt(50) or 7?",
            "Which is greater: 5sqrt(2) or 7?"
          ],
          solved: [
            {
              question: "Compare 2^10 and 4^5.",
              solution: "Convert 4^5 into base 2. Since 4 = 2^2, 4^5 = (2^2)^5 = 2^10. Both are equal.",
              answer: "Equal"
            },
            {
              question: "Compare 3^8 and 9^4.",
              solution: "Convert 9^4 into base 3. Since 9 = 3^2, 9^4 = (3^2)^4 = 3^8. Both are equal.",
              answer: "Equal"
            },
            {
              question: "Which is greater: sqrt(50) or 7?",
              solution: "Both are positive, so square both. sqrt(50)^2 = 50 and 7^2 = 49. Since 50 > 49, sqrt(50) is greater.",
              answer: "sqrt(50)"
            },
            {
              question: "Which is greater: 5sqrt(2) or 7?",
              solution: "Both are positive. Square both: (5sqrt(2))^2 = 25x2 = 50 and 7^2 = 49. Since 50 > 49, 5sqrt(2) is greater.",
              answer: "5sqrt(2)"
            }
          ]
        }
      ],
      practicePlan: "Study laws of indices first, then negative and fractional powers, surd simplification, operations on surds, rationalization, and comparison. Solve every example by writing the exponent rule used in the first step."
    },
    "Surds and Indices": {
      definition: "Surds and Indices is an exam-speed chapter: learn how to recognize perfect squares/cubes, extract roots quickly, simplify radicals, compare irrational values, and convert powers into common bases. The content is now compact, method-first, and based on the attached practice set.",
      practiceSets: [
        {
          title: "Squares and Square Roots: Fast Root Methods",
          simpleConceptSteps: [
            "Perfect-square recognition: a square can end only in 0, 1, 4, 5, 6, or 9. If it ends in 2, 3, 7, or 8, reject immediately. Example: 63592 ends in 2, so it is not a square.",
            "Digit-pair method: group digits from right in pairs. A 12-digit number has a 6-digit square root. Example: 625686734489 has 12 digits, so its root has 6 digits.",
            "Nearest-square method: for roots near a known square, use (a+b)^2 = a^2 + 2ab + b^2. Example: 253^2 = 250^2 + 2x250x3 + 3^2 = 64009.",
            "Decimal-square-root rule: for square roots, decimal places move in pairs. Example: if 1101^2 = 1212201, then 11.01^2 = 121.2201."
          ],
          solved: [
            {
              question: "Find sqrt(64009).",
              solution: "Use nearest-square calculation. 250^2 = 62500. Add 3: 253^2 = 62500 + 2x250x3 + 3^2 = 62500 + 1500 + 9 = 64009.",
              answer: "253"
            },
            {
              question: "If (1101)^2 = 1212201, find sqrt(121.2201).",
              solution: "121.2201 has four decimal places, so the square root has two decimal places. Move 1101 two places left: 11.01.",
              answer: "11.01"
            },
            {
              question: "If sqrt(4096)=64, find sqrt(40.96)+sqrt(0.4096)+sqrt(0.004096)+sqrt(0.00004096).",
              solution: "Pair-decimal shifting gives 6.4 + 0.64 + 0.064 + 0.0064 = 7.1104.",
              answer: "7.1104"
            },
            {
              question: "Find sqrt(21 51/169).",
              solution: "Convert the mixed fraction: 21 51/169 = 3600/169. Root = sqrt3600/sqrt169 = 60/13 = 4 8/13.",
              answer: "4 8/13"
            },
            {
              question: "Find sqrt(110 1/4).",
              solution: "110 1/4 = 441/4. Root = sqrt441/sqrt4 = 21/2.",
              answer: "10.5"
            },
            {
              question: "How many perfect squares lie between 120 and 300?",
              solution: "First square is 11^2=121. Last square is 17^2=289. Count = 17-11+1.",
              answer: "7"
            },
            {
              question: "Find the largest five-digit perfect square.",
              solution: "The root must be less than sqrt(100000). Since 317^2=100489 is too high, use 316^2 = 99856.",
              answer: "99856"
            },
            {
              question: "Find the missing digit in 1276* if the number is a perfect square.",
              solution: "Check the nearby root. 113^2 = 12769, so the missing unit digit is 9.",
              answer: "9"
            },
            {
              question: "Find the least number to be subtracted from 0.000326 to make it a perfect square.",
              solution: "Nearest lower square decimal: 0.018^2 = 0.000324. Difference = 0.000326 - 0.000324.",
              answer: "0.000002"
            }
          ]
        },
        {
          title: "Square Identities, Surd Squares and Nested Roots",
          simpleConceptSteps: [
            "Two-number identity: if sum S and product P are given, a^2+b^2 = S^2 - 2P. If difference D and product P are given, a^2+b^2 = D^2 + 2P.",
            "Square-root of a surd expression: match a + 2sqrt(b) with (sqrt(m)+sqrt(n))^2 where m+n=a and mn=b.",
            "For a - 2sqrt(b), use (sqrt(m)-sqrt(n))^2 = m+n-2sqrt(mn). Match sum and product instead of guessing options.",
            "Nested radical method: simplify from the innermost root outward. Do not expand the full expression."
          ],
          solved: [
            {
              question: "The product of two numbers is 45 and their difference is 4. Find the sum of their squares.",
              solution: "Use a^2+b^2 = (a-b)^2 + 2ab = 4^2 + 2x45 = 16 + 90.",
              answer: "106"
            },
            {
              question: "The sum of two numbers is 24 and their product is 143. Find the sum of their squares.",
              solution: "Use a^2+b^2 = (a+b)^2 - 2ab = 24^2 - 2x143 = 576 - 286.",
              answer: "290"
            },
            {
              question: "Find the square root of 33 - 4sqrt35.",
              solution: "Match (sqrt(m)-sqrt(n))^2. Need m+n=33 and 2sqrt(mn)=4sqrt35, so mn=140. The pair 28 and 5 works.",
              answer: "+/-(2sqrt7 - sqrt5)"
            },
            {
              question: "Find sqrt(14 + 6sqrt5).",
              solution: "Match (sqrt(m)+sqrt(n))^2. Need m+n=14 and 2sqrt(mn)=6sqrt5, so mn=45. The pair is 9 and 5.",
              answer: "3 + sqrt5"
            },
            {
              question: "Simplify sqrt(8 + sqrt(57 + sqrt(38 + sqrt(108 + sqrt169)))).",
              solution: "Work inward: sqrt169=13, sqrt(108+13)=11, sqrt(38+11)=7, sqrt(57+7)=8, and sqrt(8+8)=4.",
              answer: "4"
            },
            {
              question: "Find sqrt(((3 1/4)^4 - (4 1/3)^4) / ((3 1/4)^2 - (4 1/3)^2)).",
              solution: "Let a=13/4 and b=13/3. Since (a^4-b^4)/(a^2-b^2)=a^2+b^2, root = sqrt(169/16 + 169/9) = sqrt(169x25/144) = 65/12.",
              answer: "5 5/12"
            }
          ]
        },
        {
          title: "Cubes and Cube Roots: Fast Extraction Methods",
          simpleConceptSteps: [
            "Perfect-cube ending rule: unit digit of a cube maps uniquely. 2^3 ends 8, 3^3 ends 7, 7^3 ends 3, 8^3 ends 2. This helps identify cube roots quickly.",
            "Cube-root digit grouping: group digits from right in threes. Example: cube root of 175616: groups are 175 | 616. Since 5^3=125 and 6^3=216, tens digit is 5; unit digit from 616 is 6. Root = 56.",
            "Decimal cube-root rule: decimals move in groups of three. Example: cube root of 0.175616 = 0.56 and cube root of 0.000175616 = 0.056.",
            "Close-cube identity: use a^3-b^3 = (a-b)(a^2+ab+b^2) when numbers are close, such as 5.5 and 4.5."
          ],
          solved: [
            {
              question: "Evaluate cube root(15612 + sqrt(154 + sqrt225)).",
              solution: "sqrt225=15. Then sqrt(154+15)=sqrt169=13. So expression becomes cube root(15625)=25.",
              answer: "25"
            },
            {
              question: "Find cube root(0.000125).",
              solution: "0.000125 = 125/1000000 = 5^3/100^3. Cube root = 5/100.",
              answer: "0.05"
            },
            {
              question: "Find cube root(4 12/125).",
              solution: "4 12/125 = 512/125. Cube root = 8/5.",
              answer: "8/5"
            },
            {
              question: "If cube root of 175616 is 56, find cube root(0.175616)+cube root(0.000175616).",
              solution: "Use three-place decimal shifting. Roots are 0.56 and 0.056. Sum = 0.616.",
              answer: "0.616"
            },
            {
              question: "Find (5.5)^3 - (4.5)^3.",
              solution: "Use a^3-b^3. Here a-b=1, and a^2+ab+b^2 = 30.25 + 24.75 + 20.25 = 75.25.",
              answer: "75.25"
            },
            {
              question: "Find the sum of cubes of 22, -15, and -7.",
              solution: "22^3=10648, (-15)^3=-3375, and (-7)^3=-343. Sum = 10648-3375-343.",
              answer: "6930"
            }
          ]
        },
        {
          title: "Perfect Square/Cube Multipliers and Divisors",
          simpleConceptSteps: [
            "Perfect square condition: all prime exponents must be even. Example: 392 = 2^3 x 7^2, so multiply by 2 to make 2^4.",
            "Perfect cube condition: all prime exponents must be multiples of 3. Example: 4320 = 2^5 x 3^3 x 5, so multiply by 2x5^2 = 50.",
            "To divide into a perfect cube, remove extra prime powers. Example: 3000 = 2^3 x 3 x 5^3; divide by 3.",
            "A number that is both a square and a cube is a sixth power. Example: 64 = 2^6."
          ],
          solved: [
            {
              question: "Find the smallest integer by which 392 must be multiplied to make a perfect square.",
              solution: "392 = 2^3 x 7^2. Only 2 has odd exponent, so multiply by 2.",
              answer: "2"
            },
            {
              question: "Find the smallest number by which 625 must be divided so the quotient is a perfect cube.",
              solution: "625 = 5^4. Divide by 5 so the quotient becomes 5^3.",
              answer: "5"
            },
            {
              question: "By what least number should 675 be multiplied to obtain a perfect cube?",
              solution: "675 = 3^3 x 5^2. Multiply by 5 to make 5^3.",
              answer: "5"
            },
            {
              question: "By what least number should 4320 be multiplied to obtain a perfect cube?",
              solution: "4320 = 2^5 x 3^3 x 5. Need one 2 and two 5s. Multiplier = 2x25.",
              answer: "50"
            },
            {
              question: "Find the smallest natural number by which 3000 must be divided to make the quotient a perfect cube.",
              solution: "3000 = 2^3 x 3 x 5^3. Divide by 3 to leave 2^3 x 5^3.",
              answer: "3"
            },
            {
              question: "Find the sum of digits of the smallest number by which 1800 must be multiplied to make a perfect cube.",
              solution: "1800 = 2^3 x 3^2 x 5^2. Need 3x5=15. Sum of digits = 1+5.",
              answer: "6"
            },
            {
              question: "Which number is both a perfect square and a perfect cube: 343, 125, 81, 64?",
              solution: "A square-cube number has exponent divisible by 6. Only 64 = 2^6.",
              answer: "64"
            }
          ]
        },
        {
          title: "Indices, Surd Comparison and Rationalization",
          simpleConceptSteps: [
            "Common-base method: convert 81 to 3^4, 243 to 3^5, 4 to 2^2, and 2000 to 2x10^3 before solving.",
            "Common-power comparison: if powers differ, rewrite all as the same outside exponent. Example: 2^60=(2^5)^12 and 3^48=(3^4)^12.",
            "Surd comparison shortcut: for positive terms, square both sides. For differences sqrt(a)-sqrt(b), rationalize to (a-b)/(sqrt(a)+sqrt(b)); smaller denominator gives larger value.",
            "Rationalization: multiply by conjugate. For infinite radicals, put the whole expression equal to x and use self-similarity."
          ],
          solved: [
            {
              question: "PDF Q1. Find the greatest among fourth root of 2, fifth root of 3, tenth root of 6, and twentieth root of 15.",
              solution: "Use common-power comparison. Raise every option to power 20: (fourth root 2)^20 = 2^5 = 32, (fifth root 3)^20 = 3^4 = 81, (tenth root 6)^20 = 6^2 = 36, and (twentieth root 15)^20 = 15. Since 81 is greatest, the original greatest term is fifth root of 3.",
              answer: "Fifth root of 3"
            },
            {
              question: "If 2^x = 3^y = 6^-z, find 1/x + 1/y + 1/z.",
              solution: "Let common value be k. Then 1/x=log_k2, 1/y=log_k3, and 1/z=-log_k6. Sum = log_k2+log_k3-log_k6 = 0.",
              answer: "0"
            },
            {
              question: "PDF Q4. Find the greatest among 3sqrt2, 3sqrt7, 6sqrt5, and 2sqrt20.",
              solution: "All terms are positive, so compare their squares: (3sqrt2)^2 = 18, (3sqrt7)^2 = 63, (6sqrt5)^2 = 180, and (2sqrt20)^2 = 80. The largest square is 180.",
              answer: "6sqrt5"
            },
            {
              question: "PDF Q7. Find the greatest among 2^60, 3^48, 4^36, and 5^24.",
              solution: "Convert to power 12: 32^12, 81^12, 64^12, and 25^12. Largest base is 81.",
              answer: "3^48"
            },
            {
              question: "If 3^(x+y)=81 and 81^(x-y)=3, find x.",
              solution: "x+y=4. Also 81=3^4, so 4(x-y)=1 and x-y=1/4. Add: 2x=17/4.",
              answer: "17/8"
            },
            {
              question: "Evaluate (0.04)^(-3/2).",
              solution: "0.04=1/25. So (1/25)^(-3/2)=25^(3/2)=(sqrt25)^3=125.",
              answer: "125"
            },
            {
              question: "Find the greatest among sqrt7-sqrt5, sqrt5-sqrt3, sqrt9-sqrt7, and sqrt11-sqrt9.",
              solution: "Each pair differs by 2, so compare 2/(sum of roots). Smallest denominator gives largest value: sqrt5+sqrt3.",
              answer: "sqrt5 - sqrt3"
            },
            {
              question: "If x=(sqrt2+1)/(sqrt2-1) and x-y=4sqrt2, find x^2+y^2.",
              solution: "Rationalize x = (sqrt2+1)^2 = 3+2sqrt2. Then y=3-2sqrt2. Sum of squares = 2(3^2+(2sqrt2)^2)=2(9+8).",
              answer: "34"
            },
            {
              question: "Evaluate sqrt(6 + sqrt(6 + sqrt(6 + ...))).",
              solution: "Let x=sqrt(6+x). Then x^2=6+x, so x^2-x-6=0. Positive root is 3.",
              answer: "3"
            },
            {
              question: "Simplify (3+sqrt6)/(5sqrt3 - 2sqrt12 - sqrt32 + sqrt50).",
              solution: "Denominator = 5sqrt3 - 4sqrt3 - 4sqrt2 + 5sqrt2 = sqrt3+sqrt2. Numerator = sqrt3(sqrt3+sqrt2).",
              answer: "sqrt3"
            },
            {
              question: "Evaluate 16sqrt(3/4) - 9sqrt(4/3), if sqrt12 = 3.46.",
              solution: "sqrt3 = sqrt12/2 = 1.73. Expression = 8sqrt3 - 18/sqrt3 = 8sqrt3 - 6sqrt3 = 2sqrt3 = 3.46.",
              answer: "3.46"
            }
          ]
        }
      ],
      practicePlan: "Memorize square and cube tables first, then practice root extraction, prime-factor conditions, common-base indices, surd comparison, and rationalization. Do not solve by option checking first; identify the method, write one clean transformation, then calculate."
    },
    Percentages: {
      definition: "Percentages convert every comparison to a base of 100. In placement exams, the real skill is choosing the correct base: original value, final value, total candidates, total expenditure, valid votes, or combined population.",
      practiceSets: [
        {
          title: "Basic Percentage, Fraction Conversion and Base Value",
          simpleConceptSteps: [
            "Meaning of percentage: percentage means 'out of 100'. So 20% means 20 parts out of 100, which is 20/100 = 1/5. To find 20% of 300, first convert 20% into 20/100, then multiply: 20/100 x 300 = 60.",
            "Finding what percent one number is of another: first identify the comparison value and the base value. In '2 is what percent of 50', 2 is the comparison value and 50 is the base. Divide 2 by 50 and multiply by 100: 2/50 x 100 = 4%.",
            "Finding the original number from a given percent: if 51% of a number is 714, write it as 51/100 x number = 714. Then number = 714 x 100 / 51 = 1400. Once the original number is known, any other percent can be found.",
            "Unit conversion before percentage: both quantities must be in the same unit. For example, to find what percent 70 g is of 3.5 kg, convert 3.5 kg into 3500 g first. Then percent = 70/3500 x 100 = 2%."
          ],
          solved: [
            { question: "0.01 is what percent of 0.1?", solution: "Required percent = 0.01/0.1 x 100 = 10%.", answer: "10%" },
            { question: "What is 20% of 25% of 300?", solution: "25% of 300 = 75. Now 20% of 75 = 15.", answer: "15" },
            { question: "Half of 1 percent, written as a decimal, is what?", solution: "1% = 0.01. Half of 0.01 = 0.005.", answer: "0.005" },
            { question: "If x is 80% of y, what percent of y is x?", solution: "The statement directly says x = 80% of y.", answer: "80%" },
            { question: "If 120 is 20% of a number, find 120% of that number.", solution: "Number = 120/0.20 = 600. Then 120% of 600 = 720.", answer: "720" },
            { question: "When 60 is subtracted from 60% of a number, the result is 60. Find the number.", solution: "0.6N - 60 = 60, so 0.6N = 120 and N = 200.", answer: "200" },
            { question: "50% of a number when added to 50 is equal to the number. Find the number.", solution: "0.5N + 50 = N, so 50 = 0.5N and N = 100.", answer: "100" }
          ]
        },
        {
          title: "More Than, Less Than and Ratio Conversion",
          simpleConceptSteps: [
            "More than comparison: if A is 50% more than B, start by assuming B = 100 because B is the base. Then 50% of 100 = 50, so A = 150. If the question asks how much B is less than A, the base changes to A = 150, so the decrease is 50/150 x 100 = 33.33%.",
            "Less than comparison: if x is 25% less than y, assume y = 100. Then x = 75. If the question asks how much y is more than x, the base is now x = 75. The increase is 25 on base 75, so percent increase = 25/75 x 100 = 33.33%.",
            "Chained comparison: handle one relation at a time. If A is 40% more than B and B is 20% less than C, assume C = 100. Then B = 80. Now A = 140% of 80 = 112. Therefore A:C = 112:100 = 28:25.",
            "Ratio with percentage change: first write the ratio values, then apply the percentage change to each part. If the ratio is 4:5, first increased by 20% gives 4 x 1.20 = 4.8, second decreased by 20% gives 5 x 0.80 = 4. The new ratio is 4.8:4 = 6:5."
          ],
          solved: [
            { question: "If x is less than y by 25%, by what percent does y exceed x?", solution: "Let y = 100. Then x = 75. Increase from x to y = 25 on base 75, so percent = 25/75 x 100.", answer: "33.33%" },
            { question: "A's salary is 50% more than B's. By what percent is B's salary less than A's?", solution: "Let B = 100, then A = 150. Difference = 50 on base A = 150. Percent = 50/150 x 100.", answer: "33.33%" },
            { question: "B got 20% marks less than A. What percent marks did A get more than B?", solution: "Let A = 100. Then B = 80. A is 20 more on base 80, so percent = 20/80 x 100.", answer: "25%" },
            { question: "A's income is 25% more than B's income. B's income is what percent of A's income?", solution: "Let B = 100. Then A = 125. Therefore B as percent of A = 100/125 x 100.", answer: "80%" },
            { question: "If A's income is 40% less than B's, how much percent is B's income more than A's?", solution: "Let B = 100. Then A = 60. Increase from A to B = 40 on base 60. Percent = 40/60 x 100.", answer: "66.66%" },
            { question: "Income of A is 10% more than income of B. B's income is x% less than A's. Find x.", solution: "Let B = 100, then A = 110. Difference = 10 on base 110. x = 10/110 x 100.", answer: "9.09%" },
            { question: "If A exceeds B by 40%, and B is less than C by 20%, find A:C.", solution: "Let C = 100. Then B = 80. A = 140% of 80 = 112. So A:C = 112:100.", answer: "28:25" },
            { question: "The ratio of two numbers is 4:5. First is increased by 20% and second decreased by 20%. Find new ratio.", solution: "New values are 4x1.2 = 4.8 and 5x0.8 = 4. Ratio 4.8:4 = 6:5.", answer: "6:5" },
            { question: "If x is 10% less than y and y is 10% more than 125, find x.", solution: "y = 110% of 125 = 137.5. x = 90% of 137.5 = 123.75.", answer: "123.75" },
            { question: "First and second numbers are less than a third number by 30% and 37%. Second is less than first by what percent?", solution: "Let third = 100. First = 70, second = 63. Difference = 7 on base first 70.", answer: "10%" },
            { question: "Two numbers are more than a third number by 20% and 50%. First is what percent of second?", solution: "Let third = 100. First = 120, second = 150. Percent = 120/150 x 100.", answer: "80%" }
          ]
        },
        {
          title: "Constant Product: Price, Consumption, Speed, Area and Volume",
          simpleConceptSteps: [
            "Constant expenditure idea: expenditure = price x quantity. If expenditure must remain the same and price increases, quantity must decrease. Example: price rises by 20%. Old price can be taken as 100, new price is 120. To keep expenditure 100, new quantity must be 100/120 of old quantity, so reduction is 20/120 x 100 = 16.66%.",
            "Price fall and extra quantity: when price decreases and money is fixed, quantity increases. Suppose original price is p and money is Rs.36. Old quantity = 36/p. If price falls by 20%, new price = 0.8p, so new quantity = 36/(0.8p). Difference between new and old quantity gives the extra quantity.",
            "Speed and time relation: for a fixed distance, speed x time remains constant. If speed increases by 33.33%, speed becomes 4/3 of original. Therefore time becomes 3/4 of original. If time reduced by 40 minutes, then 1/4 of original time is 40 minutes, so original time is 160 minutes.",
            "Area and volume changes: apply percentage changes to every dimension involved. Area of rectangle depends on length x breadth. Volume of cone depends on radius x radius x height. If radius increases by 10% and height by 30%, the volume factor is 1.10 x 1.10 x 1.30 = 1.573, so increase is 57.3%."
          ],
          solved: [
            { question: "Price of sugar rises by 20%. By what percent should consumption reduce so expenditure is unchanged?", solution: "Consumption reduction = 20/(100+20) x 100 = 20/120 x 100.", answer: "16.66%" },
            { question: "Kerosene price rises by 25%. By what percent must consumption reduce so expenditure does not increase?", solution: "Reduction = 25/(125) x 100.", answer: "20%" },
            { question: "Length of a rectangle is increased by 25%. By what percent should breadth decrease so area remains constant?", solution: "Breadth factor = 1/1.25 = 0.8. So decrease = 20%.", answer: "20%" },
            { question: "Speed of a car is increased by 33.33%, and time reduces by 40 minutes. Find original time.", solution: "Speed factor = 4/3, so time factor = 3/4. Reduction = 1/4 of original = 40 minutes.", answer: "160 minutes" },
            { question: "Sugar price is reduced by 20%. A person can buy 500 g more for Rs. 36. Find original price per kg.", solution: "Let original price = p. Extra quantity = 36/(0.8p) - 36/p = 9/p kg. Given 9/p = 0.5, so p = 18.", answer: "Rs. 18" },
            { question: "Sugar price decreases by 10%, and a man can buy 1 kg more for Rs. 270. Find original price per kg.", solution: "Extra quantity = 270/(0.9p) - 270/p = 30/p. Given 30/p = 1, so p = 30.", answer: "Rs. 30" },
            { question: "Due to 25% fall in egg rate, one can buy 2 dozen more for Rs. 162. Find original rate per dozen.", solution: "Extra quantity = 162/(0.75p) - 162/p = 54/p. Given 54/p = 2, so p = 27.", answer: "Rs. 27" },
            { question: "A 20% reduction in sugar price enables 8 kg more for Rs. 160. Find price per kg before reduction.", solution: "Extra quantity = 160/(0.8p) - 160/p = 40/p. Given 40/p = 8, so p = 5.", answer: "Rs. 5" },
            { question: "A 21% reduction enables 3 kg more for Rs. 100. Find reduced price per kg.", solution: "Let reduced price be r = 0.79p. Extra quantity = 100/r - 100/p = 3. Since p = r/0.79, this gives 100/r - 79/r = 3, so 21/r = 3.", answer: "Rs. 7" },
            { question: "Each edge of a cube is increased by 50%. Find percentage increase in surface area.", solution: "Surface area depends on side squared. Factor = 1.5^2 = 2.25. Increase = 125%.", answer: "125%" },
            { question: "Radius of a cone is increased by 10% and height by 30%. Find percentage increase in volume.", solution: "Volume depends on r^2h. Factor = 1.1^2 x 1.3 = 1.573. Increase = 57.3%.", answer: "57.3%" }
          ]
        },
        {
          title: "Successive Percentage Change, Discounts and Compound Growth",
          simpleConceptSteps: [
            "Successive change must be applied step by step because the second percent is calculated on the changed value. Example: start with 100. Increase by 20% gives 120. Then decrease by 20% of 120 gives 120 - 24 = 96. So the final change is 4% decrease, not zero.",
            "Successive discounts: each discount applies to the remaining price. Example: marked price 100, first discount 10% gives 90. Second discount 20% gives 72. Third discount 10% gives 64.8. Total discount = 100 - 64.8 = 35.2%.",
            "Equal increase and decrease: when a value increases by x% and then decreases by x%, the final value is lower because the decrease is taken on the increased value. Example: 100 increased by 10% becomes 110, then 10% decrease of 110 is 11, so final is 99.",
            "Compound growth: compound interest and population growth are repeated percentage changes. Start from the principal or initial population, apply the first year's multiplier, then apply the second year's multiplier on the new value, and continue year by year."
          ],
          solved: [
            { question: "Salary is increased by 20% and then decreased by 20%. Find percentage change.", solution: "Factor = 1.2 x 0.8 = 0.96. Final is 96% of original.", answer: "4% decrease" },
            { question: "Price decreased by 10% and again by 10%. Equivalent single reduction?", solution: "Factor = 0.9 x 0.9 = 0.81. Final is 81%, so reduction = 19%.", answer: "19%" },
            { question: "Successive discounts of 10%, 20%, and 10%. Find total discount.", solution: "Final price factor = 0.9 x 0.8 x 0.9 = 0.648. Discount = 1 - 0.648 = 0.352.", answer: "35.2%" },
            { question: "A number is decreased by 10% and then increased by 10%. Result is 50 less than original. Find original.", solution: "Final factor = 0.9 x 1.1 = 0.99. Loss = 1% = 50. Original = 5000.", answer: "5000" },
            { question: "If Raymond gives 50% + 50% off, find final discount.", solution: "Final price factor = 0.5 x 0.5 = 0.25. Discount = 75%.", answer: "75%" },
            { question: "Employees increase by 25% and wages per head decrease by 25%. Find decrease in total wages.", solution: "Total wage factor = 1.25 x 0.75 = 0.9375. Decrease = 6.25%.", answer: "6.25%" },
            { question: "Population increases by 5% in first year and decreases by 5% in second year. Final population is 47880. Find initial population.", solution: "Final factor = 1.05 x 0.95 = 0.9975. Initial = 47880/0.9975.", answer: "48000" },
            { question: "Compound interest on Rs. 5000 for 3 years at 10% p.a.", solution: "CI = 5000[(1.1)^3 - 1] = 5000(1.331 - 1) = 1655.", answer: "Rs. 1655" },
            { question: "CI on Rs. 2000 for two years at 4% first year and 3% second year.", solution: "Amount = 2000 x 1.04 x 1.03 = 2142.40. CI = 142.40.", answer: "Rs. 142.40" },
            { question: "Population increases 20% in each decade for three decades. Find overall increase.", solution: "Overall factor = 1.2^3 = 1.728. Increase = 72.8%.", answer: "72.8%" },
            { question: "Difference between CI compounded half-yearly and SI at 12% for 1 year is Rs. 36. Find sum.", solution: "CI factor = 1.06^2 - 1 = 0.1236. SI factor = 0.12. Difference = 0.0036P = 36.", answer: "Rs. 10000" }
          ]
        },
        {
          title: "Set Theory and Result-Based Percentage",
          simpleConceptSteps: [
            "Two-subject result problems: first find the percentage who passed in at least one subject. Add the two pass percentages and subtract the percentage who passed in both, because those students were counted twice.",
            "Failed in both subjects: after finding the percentage who passed in at least one subject, subtract it from 100. Example: Math 65%, Physics 48%, both 30%. Passed at least one = 65 + 48 - 30 = 83%, so failed in both = 17%.",
            "When 'none' is given: none means outside both sets. So at least one = 100 - none. If 27% speak neither English nor Hindi, then 73% speak at least one of the two languages.",
            "Three-set special case: if every student watched only one film or all three films, then students who watched all three are counted three times in A+B+C but only once in total. Therefore the extra count is two times the number who watched all three."
          ],
          solved: [
            { question: "65% passed Math, 48% Physics, 30% both. Find percent failed in both.", solution: "Passed at least one = 65 + 48 - 30 = 83. Failed both = 100 - 83.", answer: "17%" },
            { question: "70% passed English, 80% Math, 10% failed both. If 144 passed both, find total candidates.", solution: "Passed at least one = 90%. Both = 70 + 80 - 90 = 60%. So 60% = 144.", answer: "240" },
            { question: "34% failed Math, 42% failed English, 20% failed both. Find percent passed both.", solution: "Failed at least one = 34 + 42 - 20 = 56. Passed both = 100 - 56.", answer: "44%" },
            { question: "70% speak English, 65% Hindi, 27% speak none. Find percent speaking both.", solution: "At least one = 73. Both = 70 + 65 - 73.", answer: "62%" },
            { question: "80% passed English, 85% Math, 73% both. Find percent failed in both.", solution: "Passed at least one = 80 + 85 - 73 = 92. Failed both = 8.", answer: "8%" },
            { question: "73% passed Quant, 70% Awareness, 64% both. If 6300 failed both, find total examinees.", solution: "Passed at least one = 79, so failed both = 21%. Thus 21% = 6300.", answer: "30000" },
            { question: "Forty students watched films A, B, C. Each watched only one film or all three. Counts are 13, 16, 19. Find all three.", solution: "Total counts = 48. If x watched all three, they are counted 3 instead of 1, so extra count = 2x. 40 + 2x = 48.", answer: "4" },
            { question: "Teachers problem: total 40, none 6, ES 11, only ES 6, all three 4, ES and TD 4, TD and EM 5. Find ES and EM but not TD.", solution: "At least one = 34. ES total = only ES 6 + ES&TD only 0 + ES&EM only x + all 4 = 11. Therefore x=1.", answer: "1" },
            { question: "640 boys and 360 girls appeared. 60% boys and 80% girls succeeded. Find failure percentage.", solution: "Failed boys = 40% of 640 = 256. Failed girls = 20% of 360 = 72. Total failed = 328 out of 1000.", answer: "32.8%" },
            { question: "In a village, 60% families have cow, 30% buffalo, 15% both. Total 96. Find families with neither.", solution: "Have at least one = 60 + 30 - 15 = 75%. Neither = 25% of 96.", answer: "24" }
          ]
        },
        {
          title: "Weighted Percentage, Marks, Income and Mixture",
          simpleConceptSteps: [
            "Weighted percentage: do not average percentages directly when group sizes are different. First calculate actual successful count from each group, add them, then divide by the total count. Example: 40 students at 100%, 50 at 90%, 60 at 80% gives passed = 40 + 45 + 48 = 133 out of 150.",
            "Income and spending chain: every spending step applies to the remaining amount, not the original amount. If 20% is given away, 80% remains. If 30% of the remaining is then given away, 70% of that remaining amount stays.",
            "Mixture and impurity: when pure substance is added, impurity amount remains unchanged. Example: 50 litres at 20% impurity has 10 litres impurity. To make impurity 5%, total mixture must become 10/0.05 = 200 litres.",
            "Marks comparison chain: start from the known value and apply each percentage relation in order. If D = 320, C is 25% more than D, B is 10% less than C, and A is 25% more than B, calculate C first, then B, then A."
          ],
          solved: [
            { question: "A person gives 20% income to elder son, 30% of remaining to younger son, 10% of balance to trust, and is left with Rs.10080. Find income.", solution: "Remaining factor = 0.8 x 0.7 x 0.9 = 0.504. So 0.504I = 10080.", answer: "Rs. 20000" },
            { question: "A's salary is 40% of B's, and B's is 25% of C's. A is what percent of C?", solution: "A = 0.4B and B = 0.25C. So A = 0.4 x 0.25C = 0.10C.", answer: "10%" },
            { question: "Allowances are 165% of basic pay. Gross salary is Rs.11925. Find basic pay.", solution: "Gross = basic + 165% basic = 265% basic. Basic = 11925/2.65.", answer: "Rs. 4500" },
            { question: "A man spends 75% of income. Income rises 20% and expenditure rises 10%. Find increase in savings.", solution: "Let income=100. Expense=75, saving=25. New income=120, new expense=82.5, new saving=37.5. Increase = 12.5/25 x 100.", answer: "50%" },
            { question: "Mukesh has twice Soham's money. Soham has 50% more than Pankaj. Average money is Rs.110. Find Mukesh's money.", solution: "Let Pankaj=P. Soham=1.5P, Mukesh=3P. Total=5.5P=330, so P=60 and Mukesh=180.", answer: "Rs. 180" },
            { question: "Boys:girls = 3:2. 20% boys and 25% girls are adults. Find percent not adults.", solution: "Adult fraction = (20% of 3 + 25% of 2)/5 = (0.6+0.5)/5 = 22%. Not adults = 78%.", answer: "78%" },
            { question: "Boys:girls = 4:1. 75% boys and 70% girls have scholarship. Find percent without scholarship.", solution: "Scholarship fraction = (75% of 4 + 70% of 1)/5 = (3+0.7)/5 = 74%. Without = 26%.", answer: "26%" },
            { question: "If 30% of (B-A) = 18% of (B+A), find A:B.", solution: "30B - 30A = 18B + 18A. So 12B = 48A, hence A:B = 1:4.", answer: "1:4" },
            { question: "50 litres glycerin is adulterated 20%. How much pure glycerin should be added to reduce impurity to 5%?", solution: "Impurity = 10 litres. After adding x pure, 10/(50+x)=5/100. So 50+x=200.", answer: "150 litres" },
            { question: "Sets of 40, 50, 60 students have pass percentages 100, 90, 80. Find overall pass percentage.", solution: "Passed = 40 + 45 + 48 = 133 out of 150. Percentage = 133/150 x 100.", answer: "88.66%" },
            { question: "A got 25% more than B, B got 10% less than C, C got 25% more than D. D got 320. Find A.", solution: "C=1.25x320=400. B=90% of 400=360. A=125% of 360=450.", answer: "450" },
            { question: "A scored 72% of 900 and 80% of 700. Find combined percentage.", solution: "Marks = 0.72x900 + 0.80x700 = 648+560=1208. Total = 1600. Percentage = 1208/1600 x 100.", answer: "75.5%" }
          ]
        },
        {
          title: "Election, Population and Miscellaneous Applications",
          simpleConceptSteps: [
            "Two-candidate election: valid votes are divided between winner and loser. If winner gets 60% of polled votes, loser gets 40%. The majority is the difference, which is 20% of polled votes.",
            "Votes not cast or invalid votes: handle the stages in order. First calculate votes cast from total voters, then subtract invalid votes to get valid votes, then apply winner's percentage on valid votes.",
            "Population split questions: write total as male + female. Apply separate growth rates to each part. Example: extra population = 8% of males + 5% of females. Use this equation with male + female = total.",
            "Repeated loss or survival: after each loss, the next percentage applies to the remaining strength. If 10% is lost three times, the remaining factor is 0.9 x 0.9 x 0.9, not 70%."
          ],
          solved: [
            { question: "8% voters did not vote. Winner got 48% of total votes and won by 1100. Find total voters.", solution: "Total cast = 92%. Loser got 92-48=44% of total. Majority = 4% = 1100. Total = 1100/0.04.", answer: "27500" },
            { question: "75% voters cast votes, 2% invalid. A candidate got 9261 votes, which is 75% of valid votes. Find total enrolled voters.", solution: "Valid votes = 9261/0.75 = 12348. Polled votes = 12348/0.98 = 12600. Total voters = 12600/0.75.", answer: "16800" },
            { question: "Candidate gets 60% of votes polled and wins by 14000. Find votes polled by winning candidate.", solution: "Loser gets 40%, so majority = 20% = 14000. Total polled = 70000. Winner = 60% of 70000.", answer: "42000" },
            { question: "One candidate secured 40% votes and lost by 298. Find total votes polled.", solution: "Other candidate got 60%. Difference = 20% = 298. Total = 298/0.20.", answer: "1490" },
            { question: "Village population was 9800. Male population rose 8%, female rose 5%, final population 10458. Find initial males.", solution: "Extra population = 658. Let males=M, females=9800-M. Then 0.08M + 0.05(9800-M)=658. So 0.03M=168.", answer: "5600" },
            { question: "In a school 70% students are girls and boys are 510. Find total students.", solution: "Boys are 30% of total. 30% = 510, so total = 510/0.30.", answer: "1700" },
            { question: "60% workers are above 30. Of these 75% are males. Male workers above 30 are 1350. Find total workers.", solution: "Male above 30 = 0.60 x 0.75 = 0.45 of total. So total = 1350/0.45.", answer: "3000" },
            { question: "AC is 3 cm and CB is 2 cm. If AC increases by 6%, by what percent does CB decrease?", solution: "AC increase = 6% of 3 = 0.18. Since AB fixed, CB decreases by 0.18 on base 2. Percent = 0.18/2 x 100.", answer: "9%" },
            { question: "A man spent 20% on an article, 5% of remaining on transport, gifted Rs.120, and was left with Rs.1400. Find transport cost.", solution: "After article and transport, remaining = 0.8 x 0.95 = 0.76 of total. So 0.76T = 1520, T=2000. Transport = 5% of 1600.", answer: "Rs. 80" },
            { question: "A businessman's earning increases 25% one year and decreases 4% next year. After 5 years it is Rs.72000. Find present earning.", solution: "Five-year factor = 1.25 x 0.96 x 1.25 x 0.96 x 1.25 = 1.8. Present earning = 72000/1.8.", answer: "Rs. 40000" },
            { question: "An army lost 10%, then 10% of remaining died, then 10% of rest disabled. Active strength is 729000. Find original strength.", solution: "Final factor = 0.9^3 = 0.729. Original = 729000/0.729.", answer: "1000000" },
            { question: "Duties: laptops Rs.210000 at 10%, phones Rs.100000 at 8%, televisions Rs.150000 at 5%. Find total duty.", solution: "Duty = 21000 + 8000 + 7500.", answer: "Rs. 36500" },
            { question: "Pakistan had 60% success rate against India, then lost next 30 and rate became 30%. Find total ODIs after these matches.", solution: "Let earlier matches be T. Wins = 0.6T. After 30 losses, 0.6T/(T+30)=0.30. So 0.6T=0.3T+9, T=30. Total after = 60.", answer: "60" }
          ]
        }
      ],
      practicePlan: "First master base identification, then more/less comparisons, constant expenditure, successive change, set theory, weighted percentage, and elections. While solving, write the assumed base in the first line; this prevents most percentage mistakes."
    },
    Average: {
      definition: "Average is a controlled way of distributing a total equally among all observations. In placement aptitude, most average questions become easy when you first convert average into total sum, then adjust the total for addition, removal, replacement, or grouping.",
      practiceSets: [
        {
          title: "Fundamental and AP-Based Average",
          simpleConceptSteps: [
            "Meaning of average: average tells us the equal share of every observation. If 5 numbers have average 20, their total must be 5 x 20 = 100. So always begin by converting average into total whenever a question gives count and average.",
            "Average of equally spaced numbers: when numbers form an arithmetic progression, the average is the middle value. If the count is even, average is the average of the two middle values. Example: average of 3, 4, 5, ..., 91 is (3+91)/2 = 47.",
            "Average of consecutive odd or even numbers: because they are equally spaced, the average is again the middle value. If four consecutive odd numbers have average 24, the two middle numbers must average 24, so the numbers are 21, 23, 25, 27.",
            "Missing value for target average: first find the total required for the target average, then subtract the total already available. Example: for 6 months average 6500, required total is 6 x 6500."
          ],
          solved: [
            { question: "Find the average of first 10 multiples of 7.", solution: "The first 10 multiples are 7,14,21,...,70. They form an AP, so average = (first + last)/2 = (7+70)/2.", answer: "38.5" },
            { question: "The average of four consecutive odd numbers is 24. Find the largest number.", solution: "Four odd numbers around 24 are 21, 23, 25, and 27. Their average is (21+23+25+27)/4 = 24.", answer: "27" },
            { question: "Find the average of all numbers between 6 and 34 which are divisible by 5.", solution: "Numbers are 10, 15, 20, 25, 30. Average = (10+30)/2 because they are equally spaced.", answer: "20" },
            { question: "Find the average of all two-digit numbers which give remainder 4 when divided by 9.", solution: "Two-digit numbers are 13,22,31,...,94. This is an AP, so average = (13+94)/2.", answer: "53.5" },
            { question: "There are 15 consecutive numbers. The average of the smallest 9 numbers is 47. Find the average of all 15 numbers.", solution: "For 9 consecutive numbers, the average is the 5th number. So the 5th number is 47 and the first number is 43. For 15 consecutive numbers, average is the 8th number = 43+7.", answer: "50" },
            { question: "If the average of the first nine of eleven consecutive integers is 7, find the average of all eleven integers.", solution: "For the first nine integers, average is the 5th integer, so the 5th integer is 7. For eleven integers, average is the 6th integer, one more than 7.", answer: "8" },
            { question: "A grocer has sales Rs.6435, Rs.6927, Rs.6855, Rs.7230 and Rs.6562 for 5 months. What sixth-month sale gives average Rs.6500?", solution: "Required total for 6 months = 6 x 6500 = 39000. Existing total = 6435+6927+6855+7230+6562 = 34009. Sixth sale = 39000-34009.", answer: "Rs. 4991" },
            { question: "Average score for ten cricket matches is 38.9. If average for first six matches is 42, find average for last four.", solution: "Total for 10 matches = 10 x 38.9 = 389. Total for first 6 = 6 x 42 = 252. Last 4 total = 137, so average = 137/4.", answer: "34.25" },
            { question: "Average wages for 15 days is Rs.90. First 7 days average Rs.87 and last 7 days average Rs.92. Find 8th day wage.", solution: "Total 15 days = 15 x 90 = 1350. First 7 total = 609. Last 7 total = 644. Eighth day wage = 1350 - 609 - 644.", answer: "Rs. 97" }
          ]
        },
        {
          title: "Weighted and Combined Average",
          simpleConceptSteps: [
            "Weighted average is used when groups have different sizes. Do not directly average the averages. First multiply every group average by its group size, add all totals, and then divide by total number of people/items.",
            "When two purchases have different quantities and prices, average price per item equals total cost divided by total items. The quantity acts as the weight.",
            "For remaining group questions, find the total of the whole group, subtract totals of known subgroups, then divide by the remaining count.",
            "Weighted average is usually between the smallest and largest group averages, but closer to the average of the larger group."
          ],
          solved: [
            { question: "Average marks of three batches of 55, 60 and 45 students are 50, 55 and 60. Find combined average.", solution: "Total marks = 55x50 + 60x55 + 45x60 = 8750. Total students = 55+60+45 = 160. Combined average = 8750/160.", answer: "54.68" },
            { question: "Kamlesh bought 65 books for Rs.1050 and 50 books for Rs.1020. Find average price per book.", solution: "Total cost = 1050+1020 = 2070. Total books = 65+50 = 115. Average price = 2070/115.", answer: "Rs. 18" },
            { question: "Average age of 80 boys is 15. A group of 15 has average 16 and another group of 25 has average 14. Find average of remaining boys.", solution: "Total age = 80x15 = 1200. Known groups total = 15x16 + 25x14 = 240+350=590. Remaining total = 610 and remaining boys = 40.", answer: "15.25 years" },
            { question: "Three sets of 40, 50 and 60 students have pass percentages 100, 90 and 80. Find overall pass percentage.", solution: "Passed students = 40 + 45 + 48 = 133. Total students = 150. Overall pass percentage = 133/150 x 100.", answer: "88.66%" }
          ]
        },
        {
          title: "Addition, Removal and Exclusion of Items",
          simpleConceptSteps: [
            "When a new item is added, compare the new total with the old total. If average rises, the added item must be higher than the old average; if average falls, it must be lower.",
            "For a score added after n observations, write old total as n x old average and new total as (n+1) x new average. The new score is the difference between these two totals.",
            "If removing an item does not change the average, the removed item is exactly equal to the original average.",
            "For exclusion questions, excluded item = old total - new total after exclusion."
          ],
          solved: [
            { question: "Average weight of 24 students is 35 kg. Including teacher, average rises by 400 g. Find teacher's weight.", solution: "Old total = 24x35 = 840. New average = 35.4 for 25 people, so new total = 885. Teacher's weight = 885-840.", answer: "45 kg" },
            { question: "A batsman scores 87 in the 17th match and increases average by 3. Find average after 17th match.", solution: "Let new average be A. Old average = A-3 for 16 matches. So 16(A-3)+87 = 17A. This gives A = 39.", answer: "39" },
            { question: "Average of 10 matches is 32. How many runs are needed in next match to increase average by 4?", solution: "Old total = 10x32 = 320. New average must be 36 for 11 matches, so new total = 396. Required score = 396-320.", answer: "76" },
            { question: "Which number can be removed from {0, 2, 4, 5, 9} without changing the average?", solution: "Total = 20 and count = 5, so average = 4. Removing the value equal to the average keeps the average unchanged.", answer: "4" },
            { question: "Average of five numbers is 27. If one number is excluded, average becomes 25. Find excluded number.", solution: "Old total = 5x27 = 135. New total = 4x25 = 100. Excluded number = 135-100.", answer: "35" },
            { question: "Average age of mother and six children is 12. Excluding mother reduces average by 5. Find mother's age.", solution: "Total age of 7 people = 7x12 = 84. Children average = 12-5 = 7, so children total = 6x7 = 42. Mother's age = 84-42.", answer: "42 years" },
            { question: "When a student weighing 45 kg left a class, average of remaining 59 students increased by 200 g. Find new average.", solution: "Let new average be A. Old average was A-0.2 for 60 students. So 60(A-0.2) = 59A + 45. This gives A = 57.", answer: "57 kg" },
            { question: "Average of 50 numbers is 30. If 35 and 40 are discarded, find average of remaining numbers.", solution: "Old total = 50x30 = 1500. Remaining total = 1500-35-40 = 1425. Remaining count = 48. Average = 1425/48.", answer: "29.68" },
            { question: "Cricket team captain is 26 and wicketkeeper is 3 years older. Excluding them, remaining average is one year less than whole team average. Find team average.", solution: "Let team average be A. Total = 11A. Captain and wicketkeeper total = 26+29=55. Remaining total = 9(A-1). So 11A-55 = 9A-9.", answer: "23 years" }
          ]
        },
        {
          title: "Replacement and Correction of Wrong Values",
          simpleConceptSteps: [
            "Replacement correction changes only the total, not the count. Correct total = wrong total - wrong value + correct value.",
            "If a wrong value is higher than the actual value, the correct average decreases. If a wrong value is lower than the actual value, the correct average increases.",
            "For multiple wrong entries, calculate the net correction: add all actual values and subtract all wrongly recorded values.",
            "When one person is replaced and average increases, total increase = increase in average x number of people. New person's value = old person's value + total increase."
          ],
          solved: [
            { question: "Average weight of 53 girls was calculated as 58 kg. One weight was read as 65 instead of 45. Find correct average.", solution: "Wrong total = 53x58 = 3074. Correct total = 3074 - 65 + 45 = 3054. Correct average = 3054/53.", answer: "57.62 kg" },
            { question: "Average marks of 20 students is 68. Two marks were misread as 48 and 65 instead of 72 and 61. Find correct average.", solution: "Wrong total = 20x68 = 1360. Net correction = (72+61) - (48+65) = 20. Correct total = 1380. Average = 1380/20.", answer: "69" },
            { question: "Average marks of 65 students was 150. One mark was taken as 142 instead of 152. Find correct average.", solution: "Wrong total = 65x150 = 9750. Correct total = 9750 - 142 + 152 = 9760. Correct average = 9760/65.", answer: "150.15" },
            { question: "Average weight of 45 students was 36 kg. One actual 32 was taken as 34 and another actual 45 was taken as 40. Find correct average.", solution: "Wrong total = 45x36 = 1620. Net correction = (32+45) - (34+40) = 3. Correct total = 1623. Average = 1623/45.", answer: "36.07 kg" },
            { question: "Average weight of 10 people increased by 1.5 kg when one person of 45 kg was replaced. Find new person's weight.", solution: "Total increase = 10x1.5 = 15 kg. New person must be 15 kg heavier than the replaced person. New weight = 45+15.", answer: "60 kg" }
          ]
        },
        {
          title: "Miscellaneous Average Patterns",
          simpleConceptSteps: [
            "If the average of numbers is zero, the total is zero. To maximize positive numbers, keep one number negative enough to balance all positives.",
            "If every observation is increased by the same percentage, the average also increases by the same percentage because total increases in the same ratio.",
            "For age-average problems, remember that every person's age increases by the same number each year. For birth-time questions, remove the youngest member and subtract the elapsed years from the remaining members.",
            "For expense and visitor problems, convert every group into total first, then divide by the total count or total days."
          ],
          solved: [
            { question: "Average of 20 numbers is zero. At most how many may be greater than zero?", solution: "Total must be zero. Nineteen numbers can be positive if the twentieth number is negative enough to balance their sum.", answer: "19" },
            { question: "Average of ten positive numbers is x. If each number is increased by 10%, what happens to x?", solution: "Each number becomes 1.1 times itself, so the total and average also become 1.1 times. Therefore average increases by 10%.", answer: "Increased by 10%" },
            { question: "A library has average 510 visitors on Sundays and 240 on other days. Find daily average in a 30-day month beginning with Sunday.", solution: "There are 5 Sundays in such a month. Total visitors = 5x510 + 25x240 = 8550. Daily average = 8550/30.", answer: "285" },
            { question: "Average income of P and Q is 5050, Q and R is 6250, P and R is 5200. Find P's income.", solution: "P+Q=10100, Q+R=12500, P+R=10400. Add first and third, subtract second: 2P = 10100+10400-12500 = 8000.", answer: "Rs. 4000" },
            { question: "Nine persons ate at a hotel. Eight spent Rs.12 each, ninth spent Rs.8 more than average of all nine. Find total spent.", solution: "Let total be T. First eight spent 96. Ninth spent T/9 + 8. So T = 96 + T/9 + 8. Hence 8T/9 = 104.", answer: "Rs. 117" },
            { question: "Average age of a family of 5 is 20. Youngest is 10. Find average age at the birth of youngest.", solution: "Present total = 5x20 = 100. Other four members total now = 90. Ten years ago, their total was 90 - 4x10 = 50. Average then = 50/4.", answer: "12.5 years" },
            { question: "Average age of husband, wife and child 3 years ago was 27. Average of wife and child 5 years ago was 20. Find husband's present age.", solution: "Three people total 3 years ago = 81, so present total = 90. Wife and child total 5 years ago = 40, so present total = 50. Husband present age = 90-50.", answer: "40 years" },
            { question: "35 hostel students. After 7 new students, mess expense increased by Rs.42 per day while average per head decreased by Re.1. Find original expenditure.", solution: "Let original expense be E. Original average = E/35. New average = (E+42)/42 = E/35 - 1. Solving gives E = 420.", answer: "Rs. 420" },
            { question: "Arun's weight is greater than 65 and less than 72. Brother says greater than 60 and less than 70. Mother says not greater than 68. Find average of possible integer weights.", solution: "All statements together allow integer weights 66, 67, and 68. Average = (66+67+68)/3.", answer: "67 kg" }
          ]
        }
      ],
      practicePlan: "For every average problem, write total = average x count first. Then identify whether the question is AP-based, weighted, addition/removal, replacement correction, or miscellaneous. This one-line classification usually decides the method."
    },
    "Ratio and Proportion": {
      definition: "Ratio compares quantities by division, while proportion states that two ratios are equal. In placement aptitude, ratio questions are best solved by converting every quantity into parts, finding the value of one part, and then scaling the required quantity.",
      practiceSets: [
        {
          title: "Ratio Basics and Common Multiplier Method",
          simpleConceptSteps: [
            "Meaning of ratio: a ratio such as 2:3 means the first quantity has 2 equal parts and the second has 3 equal parts. The real values can be 2x and 3x, where x is the common multiplier.",
            "Finding total from one part: if a quantity is divided in the ratio 3:5 and the larger part is 75, then 5 parts = 75. One part = 15. Total = 8 parts = 120.",
            "Converting equality into ratio: if 2A = 3B = 4C, assume the common value is LCM of 2, 3, and 4, which is 12. Then A=6, B=4, C=3, so A:B:C = 6:4:3.",
            "When ratios are given pairwise, make the common term equal. If A:B = 5:4 and B:C = 8:9, convert A:B into 10:8 so that B is 8 in both. Then A:B:C = 10:8:9."
          ],
          solved: [
            { question: "If 2A = 3B = 4C, find A:B:C.", solution: "Let the common value be 12. Then A = 12/2 = 6, B = 12/3 = 4, and C = 12/4 = 3. Therefore A:B:C = 6:4:3.", answer: "6:4:3" },
            { question: "If a quantity is divided in the ratio 3:5 and the larger part is 75, find the quantity.", solution: "The larger part represents 5 parts. So 5 parts = 75 and 1 part = 15. Total parts = 3+5 = 8, hence total quantity = 8x15.", answer: "120" },
            { question: "Two numbers are in the ratio 1:3. If their sum is 240, find their difference.", solution: "Let numbers be x and 3x. Then 4x = 240, so x = 60. Numbers are 60 and 180. Difference = 120.", answer: "120" },
            { question: "A sum of Rs.9000 is distributed among A, B, C in the ratio 4:5:6. Find the difference between A's and C's share.", solution: "Total parts = 15. One part = 9000/15 = 600. A gets 4 parts = 2400 and C gets 6 parts = 3600. Difference = 1200.", answer: "Rs. 1200" },
            { question: "The ratio of copper and zinc in brass is 13:7. How much zinc is there in 100 kg of brass?", solution: "Total parts = 13+7 = 20. Zinc is 7 parts. Zinc quantity = 7/20 x 100 = 35 kg.", answer: "35 kg" },
            { question: "A box with paper bundles weighs 36 kg. Box and paper are in the ratio 3:22. Find paper weight in grams.", solution: "Total parts = 25. Paper is 22 parts. Paper weight = 22/25 x 36 = 31.68 kg. In grams, 31.68 kg = 31680 g.", answer: "31680 g" },
            { question: "Refrigerator and television prices are in ratio 5:3. Refrigerator costs Rs.5500 more. Find refrigerator price.", solution: "Difference between ratio parts = 5-3 = 2 parts. So 2 parts = 5500 and 1 part = 2750. Refrigerator = 5 parts = 13750.", answer: "Rs. 13750" }
          ]
        },
        {
          title: "Combining Ratios and Distribution",
          simpleConceptSteps: [
            "When two ratios share one common quantity, equalize that common quantity first. This converts pairwise ratios into a single combined ratio.",
            "For profit or money distribution, first convert all relations into one ratio. Then divide the total amount by total parts and multiply by the required person's parts.",
            "If the difference between two persons' shares is given, compare the difference in their ratio parts. Use that difference to find the value of one part.",
            "For coin and denomination questions, distinguish between the ratio of number of coins and the ratio of their values. Value = number of coins x denomination."
          ],
          solved: [
            { question: "Total profit Rs.3600 is distributed among A, B, C such that A:B = 5:4 and B:C = 8:9. Find C's share.", solution: "Make B common. A:B = 5:4 becomes 10:8. B:C is 8:9. So A:B:C = 10:8:9. Total parts = 27. One part = 3600/27. C gets 9 parts = 1200.", answer: "Rs. 1200" },
            { question: "Money is divided among A, B, C, D in ratio 7:6:3:5. If B gets Rs.270 more than C, find D's share.", solution: "B-C = 6 parts - 3 parts = 3 parts. So 3 parts = 270 and 1 part = 90. D gets 5 parts = 450.", answer: "Rs. 450" },
            { question: "Ratio of three positive numbers is 2:3:5 and sum of their squares is 608. Find the numbers.", solution: "Let numbers be 2x, 3x, 5x. Sum of squares = 4x^2 + 9x^2 + 25x^2 = 38x^2. So 38x^2 = 608, x^2 = 16, x = 4. Numbers are 8, 12, 20.", answer: "8, 12, 20" },
            { question: "Three numbers are in ratio 5:6:7 and their product is 5670. Find greatest number.", solution: "Let numbers be 5x, 6x, 7x. Product = 210x^3 = 5670. So x^3 = 27 and x = 3. Greatest number = 7x = 21.", answer: "21" },
            { question: "Sum of three numbers is 68. First:second = 2:3 and second:third = 5:3. Find second number.", solution: "Equalize second term. First:second = 2:3 becomes 10:15. Second:third = 5:3 becomes 15:9. So ratio = 10:15:9. Total parts = 34. One part = 68/34 = 2. Second = 15x2.", answer: "30" },
            { question: "In a money bag, Rs.1, Rs.2 and Rs.5 coins are in number ratio 4:3:2. Total money is Rs.500. Find amount in Rs.2 denomination.", solution: "Let coin counts be 4x, 3x, 2x. Total value = 4x(1)+3x(2)+2x(5)=20x. So 20x=500 and x=25. Rs.2 value = 3x coins x Rs.2 = 150.", answer: "Rs. 150" },
            { question: "A box contains Rs.1, 50 paise and 25 paise coins in ratio 8:5:3. Total amount is Rs.112.50. Find number of 50 paise coins.", solution: "Let counts be 8x, 5x, 3x. Total value in rupees = 8x + 0.5(5x) + 0.25(3x) = 11.25x. Since total = 112.50, x = 10. Number of 50 paise coins = 5x.", answer: "50" }
          ]
        },
        {
          title: "Changed Ratio After Increase or Decrease",
          simpleConceptSteps: [
            "When the same number is added to or subtracted from both ratio terms, write the original quantities as ax and bx first. Then apply the change and form the new ratio equation.",
            "When every class/group receives the same addition, the original ratio terms become ax + addition, bx + addition, and cx + addition. Use any two corresponding ratios to solve x.",
            "If one person gives money to another, subtract from the giver and add to the receiver. The total remains the same but the ratio changes.",
            "For mixture/alloy ratio changes, compute actual quantities first. Then add the required quantity to the relevant component and form the new ratio."
          ],
          solved: [
            { question: "Ratio between two numbers is 2:3. If each is increased by 4, ratio becomes 5:7. Find their difference.", solution: "Let numbers be 2x and 3x. New ratio: (2x+4)/(3x+4)=5/7. Cross multiply: 14x+28 = 15x+20, so x=8. Difference = x.", answer: "8" },
            { question: "Students in three classes are in ratio 2:3:5. If 40 students are added to each class, ratio becomes 4:5:7. Find original total.", solution: "Let original numbers be 2x, 3x, 5x. Use first two new terms: (2x+40)/(3x+40)=4/5. Cross multiply: 10x+200 = 12x+160, so x=20. Original total = 10x.", answer: "200" },
            { question: "Boys:girls in a school of 504 students is 13:11. What is new ratio if 12 more girls are admitted?", solution: "Total parts = 24. One part = 504/24 = 21. Boys = 13x21 = 273, girls = 11x21 = 231. New girls = 243. Ratio = 273:243 = 91:81.", answer: "91:81" },
            { question: "What number should be subtracted from both terms of 15:19 to make it 3:4?", solution: "Let number be x. Then (15-x)/(19-x)=3/4. Cross multiply: 60-4x = 57-3x, so x=3.", answer: "3" },
            { question: "A and B have money in ratio 2:1. If A gives Rs.2 to B, ratio becomes 1:1. Find initial amounts.", solution: "Let A=2x and B=x. After transfer: A=2x-2 and B=x+2. Equal amounts mean 2x-2=x+2, so x=4. Initial amounts are 8 and 4.", answer: "Rs. 8 and Rs. 4" },
            { question: "Zinc and copper are in ratio 5:3 in 200 g alloy. How much copper should be added to make ratio 3:5?", solution: "Initial zinc = 5/8 x 200 = 125 g and copper = 75 g. Add x copper. New ratio zinc:copper = 125:(75+x)=3:5. So 625 = 225+3x, x = 400/3.", answer: "133.33 g" }
          ]
        },
        {
          title: "Fractions, Equations and Algebraic Ratio Problems",
          simpleConceptSteps: [
            "For ratio-based equations, convert every quantity into a multiple of x. Then use the given condition to form one equation.",
            "If numerator and denominator are in a ratio, write them as 2x and 3x. Then apply the change mentioned in the question.",
            "For square/product conditions, substitute ratio values like 3x and 4x, then solve the resulting equation.",
            "When a part of one quantity and a part of another are compared, write both parts as fractions and form the ratio carefully."
          ],
          solved: [
            { question: "Numerator and denominator of a fraction are in ratio 2:3. If 6 is subtracted from numerator, the result is half of the original fraction. Find numerator.", solution: "Let fraction be 2x/3x. After subtracting 6 from numerator, new fraction = (2x-6)/3x. Given this is half of original fraction: (2x-6)/3x = 1/2 x 2/3 = 1/3. So 2x-6 = x, x=6. Numerator = 2x.", answer: "12" },
            { question: "The ratio of 5:4 exists between two numbers. If 40% of the first is 12, find 50% of the second.", solution: "Let numbers be 5x and 4x. 40% of first = 0.4 x 5x = 2x = 12, so x=6. Second number = 24. 50% of second = 12.", answer: "12" },
            { question: "Two numbers are in ratio 3:4. Square of one is 224 less than 8 times square of the other. Find values.", solution: "Let numbers be 3x and 4x. Use the condition: 8(3x)^2 - (4x)^2 = 224. So 72x^2 - 16x^2 = 224, giving 56x^2 = 224 and x=2.", answer: "6 and 8" },
            { question: "94 is divided into two parts so that one-fifth of first and one-eighth of second are in ratio 3:4. Find first part.", solution: "Let parts be A and B. Given (A/5):(B/8)=3:4. So 8A/5B = 3/4, giving 32A = 15B. Also A+B=94. Solving gives A=30.", answer: "30" },
            { question: "Average age of three boys is 15 and their ages are in ratio 3:5:7. Find youngest age.", solution: "Total age = 3 x 15 = 45. Ratio total = 15 parts. One part = 3. Youngest = 3 parts = 9.", answer: "9 years" }
          ]
        },
        {
          title: "Income, Expenditure and Savings Ratio",
          simpleConceptSteps: [
            "Savings = income - expenditure. In these problems, write income and expenditure in their own ratio forms, then use the savings condition to connect them.",
            "If two people save the same amount, subtract expenditure from income for each person and equate the savings.",
            "If income and expenditure ratios have different multipliers, use separate variables, such as income = 9x and expenditure = 4y.",
            "When one person's exact expenditure is given, first find the expenditure multiplier, then calculate income and savings."
          ],
          solved: [
            { question: "Annual incomes of Amit and Veeri are in ratio 3:2 and expenditures in ratio 5:3. If each saves Rs.1000, find Amit's income.", solution: "Let incomes be 3x and 2x, expenditures be 5y and 3y. Savings: 3x-5y=1000 and 2x-3y=1000. Solving, x=3000. Amit's income = 3x.", answer: "Rs. 9000" },
            { question: "Ratio of weekly incomes of A and B is 9:7 and expenditures 4:3. Each saves Rs.200. Find sum of weekly incomes.", solution: "Let incomes be 9x and 7x; expenses be 4y and 3y. Then 9x-4y=200 and 7x-3y=200. Solving gives x=200. Sum of incomes = 16x.", answer: "Rs. 3200" },
            { question: "Income:expenditure of a family is 10:7. If expenses are Rs.10500, find savings.", solution: "Expenditure is 7 parts = 10500, so 1 part = 1500. Income is 10 parts = 15000. Savings = 15000-10500.", answer: "Rs. 4500" },
            { question: "Income and expenditure of a person are in ratio 11:10. If he saves Rs.9000 per annum, find monthly income.", solution: "Savings = 1 part = 9000 annually. Income = 11 parts = 99000 annually. Monthly income = 99000/12.", answer: "Rs. 8250" },
            { question: "Incomes of A and B are in ratio 5:3. Expenses of A, B, C are in ratio 8:5:2. If C spends Rs.2000 and B saves Rs.700, find A's saving.", solution: "C expense = 2 parts = 2000, so expense part = 1000. B expense = 5000. Since B saves 700, B income = 5700. B income is 3 parts, so income part = 1900. A income = 5x1900 = 9500 and A expense = 8000. Saving = 1500.", answer: "Rs. 1500" },
            { question: "Incomes of two persons are in ratio 5:3 and expenditures 9:5. They save Rs.2600 and Rs.1800. Find incomes.", solution: "Let incomes be 5x and 3x, expenses 9y and 5y. Then 5x-9y=2600 and 3x-5y=1800. Solving gives x=2000. Incomes are 10000 and 6000.", answer: "Rs. 10000 and Rs. 6000" },
            { question: "Two consecutive years: incomes are in ratio 2:3 and expenses 5:9. Second year income is Rs.45000 and first year expense is Rs.25000. Find total savings.", solution: "Income ratio 2:3 means first year income = 30000. Expense ratio 5:9 means second year expense = 45000. Savings: first year 30000-25000=5000; second year 45000-45000=0.", answer: "Rs. 5000" }
          ]
        },
        {
          title: "Applied Ratio: Fare, Property, Coins and Exams",
          simpleConceptSteps: [
            "For fare collection, total collection from a class equals fare per passenger multiplied by number of passengers. Build ratio of collections, not just fare ratio.",
            "For property division, convert every relation into shares of one common base, usually the smallest share.",
            "For exam pass-fail ratio, write pass and fail as ratio parts. Then apply the changed condition and solve for the common multiplier.",
            "For value-ratio coin questions, remember that the ratio of values may differ from the ratio of coin counts because denominations are different."
          ],
          solved: [
            { question: "First and second class fares are in ratio 4:1 and passengers in ratio 1:40. Total fare is Rs.11000. Find first class collection.", solution: "Collection ratio = fare ratio x passenger ratio = (4x1):(1x40) = 4:40 = 1:10. Total parts = 11, so first class collection = 1/11 x 11000.", answer: "Rs. 1000" },
            { question: "First and second class train fares are in ratio 3:1 and passengers in ratio 1:50. Total collection is Rs.1325. Find second class collection.", solution: "Collection ratio = 3x1 : 1x50 = 3:50. Total parts = 53. One part = 1325/53 = 25. Second class collection = 50 parts = 1250.", answer: "Rs. 1250" },
            { question: "A man leaves Rs.8600 among 5 sons, 4 daughters and 2 nephews. Each daughter gets four times a nephew and each son five times a nephew. Find each daughter's share.", solution: "Let each nephew get x. Each daughter gets 4x and each son gets 5x. Total = 5(5x)+4(4x)+2(x)=25x+16x+2x=43x=8600. So x=200 and daughter gets 800.", answer: "Rs. 800" },
            { question: "In an exam, pass:fail = 25:4. If 5 more appeared and failures became 2 less, ratio becomes 22:3. Find original number appeared.", solution: "Let original pass=25x and fail=4x. New failures = 4x-2. New total = 29x+5, so new pass = 29x+5-(4x-2)=25x+7. New ratio: (25x+7)/(4x-2)=22/3. Solving gives x=5. Original appeared = 29x.", answer: "145" },
            { question: "A box has 210 coins of Rs.1 and 50 paise. Ratio of their values is 13:11. Find number of Rs.1 coins.", solution: "Let number of Rs.1 coins be x and 50p coins be 210-x. Value ratio: x : 0.5(210-x) = 13:11. So 11x = 6.5(210-x), giving x=78.", answer: "78" },
            { question: "A gift worth Rs.60 is bought by A, B, C, D. A pays 1/2 of what others pay, B pays 1/3 of what others pay, C pays 1/4 of what others pay. Find D's payment.", solution: "A = half of others means A:(B+C+D)=1:2, so A=20. B:(others)=1:3, so B=15. C:(others)=1:4, so C=12. D=60-20-15-12.", answer: "13" }
          ]
        }
      ],
      practicePlan: "For ratio problems, first convert the statement into parts. If a total is given, divide by total parts. If a difference is given, divide by difference of parts. If a changed ratio is given, write original values as ax and bx, apply the change, and solve."
    },
    Partnership: {
      definition: "Partnership questions are profit-sharing problems. A partner's share depends on the money invested, the time for which it is invested, and any special condition such as salary, commission, interest, joining, withdrawal, or working-partner benefit.",
      practiceSets: [
        {
          title: "Basic Partnership and Simple Partnership",
          simpleConceptSteps: [
            "Partnership means two or more people invest capital in a business and share profit or loss according to the agreed rule.",
            "In simple partnership, all partners invest for the same time. Therefore profit ratio is equal to capital ratio.",
            "If capitals are A:B:C, then profit shares are also A:B:C when time is equal for all partners.",
            "If a relation such as 5A = 12B = 18C is given, take a common value and divide it by 5, 12, and 18 to get the capital ratio.",
            "If total profit is given, first find total ratio parts. One part = total profit / total parts. Then multiply by the required partner's parts."
          ],
          solved: [
            { question: "A and B invest Rs.8000 and Rs.4500 for the same time. Find their profit ratio.", solution: "Since time is the same, profit ratio = capital ratio. A:B = 8000:4500. Divide both by 500, so A:B = 16:9.", answer: "16:9" },
            { question: "If 5A's capital = 12B's capital = 18C's capital, find A:B:C.", solution: "Take the common value as 180. Then A = 180/5 = 36, B = 180/12 = 15, and C = 180/18 = 10. So A:B:C = 36:15:10.", answer: "36:15:10" },
            { question: "A, B, and C invest Rs.13000, Rs.17000, and Rs.5000. Total profit is Rs.1400. Find B's share.", solution: "Total investment = 13000+17000+5000 = 35000. B's investment is 17000. B's share = 17000/35000 x 1400 = 680.", answer: "Rs. 680" },
            { question: "A receives 3/5 of the total profit. B and C divide the remaining profit equally. If A gets Rs.400 more than C, find total profit.", solution: "A's share = 3P/5. Remaining profit = 2P/5, so C gets half of it = P/5. Difference A-C = 3P/5 - P/5 = 2P/5. Given 2P/5 = 400, so P = 1000.", answer: "Rs. 1000" },
            { question: "A invests Rs.2560 and B invests Rs.2000. Total profit is Rs.1105 and A's share is Rs.320. Find C's investment.", solution: "Since time is equal, A's share = A capital / total capital x total profit. So 320 = 2560 / total capital x 1105. Total capital = 2560 x 1105 / 320 = 8840. C's capital = 8840 - 2560 - 2000 = 4280.", answer: "Rs. 4280" },
            { question: "Arjun, Brijesh, and Chandan together invest Rs.50000. Arjun invests Rs.4000 more than Brijesh and Brijesh invests Rs.5000 more than Chandan. Total profit is Rs.35000. Find Arjun's profit.", solution: "Let Chandan's capital be x. Then Brijesh = x+5000 and Arjun = x+9000. Total = x + x+5000 + x+9000 = 50000, so 3x+14000 = 50000 and x = 12000. Arjun invests 21000. Arjun's share = 21000/50000 x 35000 = 14700.", answer: "Rs. 14700" }
          ]
        },
        {
          title: "Compound Partnership: Capital x Time",
          simpleConceptSteps: [
            "In compound partnership, partners invest for different durations. Profit ratio is based on capital multiplied by time.",
            "For two partners, profit ratio = A's capital x A's time : B's capital x B's time.",
            "For three partners, profit ratio = C1T1 : C2T2 : C3T3.",
            "If capital ratio and time ratio are given separately, multiply corresponding terms to get the profit ratio.",
            "If capital ratio and profit ratio are known, time ratio = profit ratio divided by capital ratio term by term."
          ],
          solved: [
            { question: "A invests Rs.2400 for 4 years, B invests Rs.2800 for 8 years, and C invests Rs.2000 for 10 years. Find profit ratio.", solution: "Use capital x time. A = 2400x4 = 9600, B = 2800x8 = 22400, C = 2000x10 = 20000. Ratio = 9600:22400:20000. Divide by 800 to get 12:28:25.", answer: "12:28:25" },
            { question: "Capital ratio of A:B:C is 4:8:5 and time ratio is 6:3:5. Find profit ratio.", solution: "Profit ratio = capital ratio x time ratio. A = 4x6 = 24, B = 8x3 = 24, C = 5x5 = 25. So profit ratio = 24:24:25.", answer: "24:24:25" },
            { question: "Capital ratio of A:B:C is 3:4:5 and profit ratio is 2:3:4. Find time ratio.", solution: "Time ratio = profit/capital for each partner. A = 2/3, B = 3/4, C = 4/5. Convert to common denominator 60: A=40, B=45, C=48.", answer: "40:45:48" },
            { question: "A invests half the capital for 3/4 of the time, B invests one-third capital for half the time, and C invests the remaining capital for full time. Find profit ratio.", solution: "C's capital = 1 - 1/2 - 1/3 = 1/6. Profit ratio = (1/2 x 3/4):(1/3 x 1/2):(1/6 x 1) = 3/8:1/6:1/6. Multiply by 24 to get 9:4:4.", answer: "9:4:4" },
            { question: "A, B, C invest Rs.320000 for 4 months, Rs.510000 for 3 months, and Rs.270000 for 5 months. Total profit is Rs.124800. Find A's share.", solution: "Investment-time values are A=320000x4=1280000, B=510000x3=1530000, C=270000x5=1350000. Ratio = 128:153:135. Total parts = 416. A's share = 124800 x 128/416 = 38400.", answer: "Rs. 38400" }
          ]
        },
        {
          title: "Joining, Withdrawal and Changing Capital",
          simpleConceptSteps: [
            "When a partner joins late, count only the months from joining date to the end of the business year.",
            "When a partner withdraws early, count only the months during which the capital remained invested.",
            "If capital changes during the year, split the year into blocks and calculate capital x time for each block separately.",
            "For withdrawal or additional investment, do not use average capital directly unless the time blocks are equal. Safer method is to add all capital-time products.",
            "After calculating capital-time totals for all partners, reduce them to the simplest ratio and distribute profit."
          ],
          solved: [
            { question: "A invests Rs.64000 for 12 months. B invests Rs.48000 and profit ratio A:B is 2:1. For how many months did B invest?", solution: "A's capital-time = 64000x12 = 768000. Let B invest for m months, so B's capital-time = 48000m. Given 768000:48000m = 2:1. Therefore 768000 = 96000m, so m = 8.", answer: "8 months" },
            { question: "A starts with Rs.3500 for 12 months. B joins after 5 months. Profit ratio A:B is 2:3. Find B's investment.", solution: "B invests for 7 months. A's capital-time = 3500x12 = 42000. Let B's capital be x. Then 42000:7x = 2:3. Cross multiply: 126000 = 14x, so x = 9000.", answer: "Rs. 9000" },
            { question: "A invests for 12 months. B joins after 5 months with Rs.12000. Total profit is Rs.12800 and A receives Rs.6400. Find A's capital.", solution: "A and B receive equal profit, so their capital-time values are equal. B invests for 7 months, so B's capital-time = 12000x7 = 84000. Let A's capital be x. Then 12x = 84000, so x = 7000.", answer: "Rs. 7000" },
            { question: "A and B start with Rs.3000 and Rs.4000. After 8 months, A withdraws Rs.1000 and B adds Rs.1000. Total profit is Rs.630. Find A's share.", solution: "A's capital-time = 3000x8 + 2000x4 = 32000. B's capital-time = 4000x8 + 5000x4 = 52000. Ratio = 32:52 = 8:13. A's share = 630 x 8/(8+13) = 240.", answer: "Rs. 240" },
            { question: "Ravi invests Rs.15000 for 12 months. Shyam invests Rs.20000 but withdraws after 9 months. Mohan joins after 4 months with Rs.22500. Total profit is Rs.9000. Find each share.", solution: "Ravi = 15000x12 = 180000. Shyam = 20000x9 = 180000. Mohan = 22500x8 = 180000. All capital-time values are equal, so profit is divided equally.", answer: "Rs. 3000 each" },
            { question: "A invests Rs.50000 for 4 months and then Rs.25000 for 8 months. B invests Rs.45000 for 8 months and then Rs.22500 for 4 months. C invests Rs.70000 for 4 months. Find profit ratio.", solution: "A = 50000x4 + 25000x8 = 400000. B = 45000x8 + 22500x4 = 450000. C = 70000x4 = 280000. Ratio = 400000:450000:280000 = 40:45:28.", answer: "40:45:28" },
            { question: "Das invested Rs.7500 for 2 years. Kumar joined later with Rs.3000. Kumar earned one-fifth of the profit. After how many months did Kumar join?", solution: "Kumar gets 1/5 of profit, so Das:Kumar = 4:1. Das's capital-time = 7500x24 = 180000. Let Kumar invest for m months. Then 180000:3000m = 4:1, so 180000 = 12000m and m = 15. Kumar joined after 24-15 = 9 months.", answer: "9 months" }
          ]
        },
        {
          title: "Working Partner, Sleeping Partner and Salary",
          simpleConceptSteps: [
            "A working partner manages the business and may receive salary or commission before the remaining profit is divided.",
            "A sleeping partner invests capital only and generally receives profit according to capital-time ratio.",
            "If salary or commission is a percentage of total profit, subtract it from total profit first. Divide only the remaining profit by capital ratio.",
            "If interest is paid on another partner's capital, treat it as an adjustment before equal or ratio-based profit distribution.",
            "Always separate fixed benefit, interest, and capital-based share. Final income = fixed benefit + capital-based share - any payable adjustment."
          ],
          solved: [
            { question: "A invests Rs.15000 and B invests Rs.25000. A is working partner and gets 20% of total profit Rs.475. Find B's share.", solution: "A's working benefit = 20% of 475 = 95. Remaining profit = 475-95 = 380. Capital ratio A:B = 15000:25000 = 3:5. B's share = 5/8 x 380 = 237.5.", answer: "Rs. 237.50" },
            { question: "A, B, C invest Rs.5000, Rs.7500, Rs.10000. A and B are working partners and get 30% and 20% of total profit Rs.3600. Find A's total share.", solution: "A's working benefit = 1080 and B's working benefit = 720. Remaining profit = 3600-1800 = 1800. Capital ratio = 5000:7500:10000 = 2:3:4. A's capital share = 2/9 x 1800 = 400. A's total share = 1080+400.", answer: "Rs. 1480" },
            { question: "A, B, C invest Rs.25000, Rs.30000, Rs.15000. A is working partner and gets 30% of profit. A gets Rs.200 more than B and C together. Find total profit.", solution: "Capital ratio = 25000:30000:15000 = 5:6:3. A gets 30% of total profit P first. Remaining 70% is divided in 5:6:3. A's total = 0.30P + 5/14 x 0.70P = 0.55P. B+C together = 9/14 x 0.70P = 0.45P. Difference = 0.10P = 200, so P = 2000.", answer: "Rs. 2000" },
            { question: "A invests Rs.12000, B invests Rs.15000, and C invests Rs.20000 in year 1. In year 2, A increases capital by 25%, B by 20%, and C decreases by 20%. Profit after 2 years is Rs.3840. Find A's share.", solution: "A's two-year capital-time = 12000 + 15000 = 27000. B = 15000 + 18000 = 33000. C = 20000 + 16000 = 36000. Ratio = 27:33:36 = 9:11:12. Total parts = 32. A's share = 3840 x 9/32 = 1080.", answer: "Rs. 1080" },
            { question: "A supplies total capital Rs.50000. B works and pays A 10% interest on half the capital. A receives Rs.1500 per month salary. If A's income is twice B's income, find total annual profit.", solution: "Interest paid by B to A = 10% of 25000 = 2500. A's salary = 1500x12 = 18000. Remaining profit after salary is split equally. Let total profit be P. A income = 18000+2500+(P-18000)/2 = P/2+11500. B income = (P-18000)/2-2500 = P/2-11500. Given A = 2B, so P/2+11500 = P-23000. Therefore P/2 = 34500 and P = 69000.", answer: "Rs. 69000" },
            { question: "A supplies Rs.45000. B works and gets Rs.120 per month plus half the profit after paying A 10% interest on half the capital. If B's income is half of A's income, find total profit.", solution: "Interest to A = 10% of 22500 = 2250. B's salary = 120x12 = 1440. Let total profit be P. A income = P/2 + 2250. B income = P/2 - 2250 + 1440 = P/2 - 810. Given B = half of A: P/2 - 810 = 0.5(P/2 + 2250). Solving gives P = 9180.", answer: "Rs. 9180" }
          ]
        },
        {
          title: "Advanced and Multi-Year Partnership",
          simpleConceptSteps: [
            "For multi-year problems, calculate each partner's capital for every year separately and then add the yearly capital-time values.",
            "When capital is increased or reduced by a percentage, first find the new capital amount. Then multiply it by the duration.",
            "If initial investments are in a ratio and later changes are given, assume the initial capitals as x, 2x, 4x, etc. and calculate capital-time totals.",
            "For problems with multiple partners entering and leaving, create a simple table: partner, capital, months, capital x months.",
            "After all capital-time values are found, reduce the ratio before dividing profit."
          ],
          solved: [
            { question: "A invests Rs.40000 for 3 years. B invests Rs.80000 in year 1 and Rs.40000 in the next two years. C invests Rs.120000 for two years and Rs.40000 in year 3. Find profit ratio.", solution: "A = 40000x3 = 120000. B = 80000x1 + 40000x2 = 160000. C = 120000x2 + 40000x1 = 280000. Ratio = 120000:160000:280000 = 3:4:7.", answer: "3:4:7" },
            { question: "Ramesh invests Rs.2500 for 2 months and then Rs.1250 for 4 months. Rajesh invests Rs.2250 for 3 months and Rs.1500 for 3 months. Mahesh invests Rs.3500 for 3 months. Total profit is Rs.2540. Find their shares.", solution: "Ramesh = 2500x2 + 1250x4 = 10000. Rajesh = 2250x3 + 1500x3 = 11250. Mahesh = 3500x3 = 10500. Ratio = 10000:11250:10500 = 40:45:42. Total parts = 127. Shares are 2540x40/127 = 800, 2540x45/127 = 900, and 2540x42/127 = 840.", answer: "Rs. 800, Rs. 900, Rs. 840" },
            { question: "Initial capital ratio of A:B:C is 1:2:4. After 6 months, A increases capital by 50%, B doubles capital, and C reduces capital by 25%. Find profit ratio for one year.", solution: "Let initial capitals be x, 2x, and 4x. First 6 months: A=6x, B=12x, C=24x. Next 6 months: A=1.5x x 6 = 9x, B=4x x 6 = 24x, C=3x x 6 = 18x. Total capital-time values: A=15x, B=36x, C=42x. Ratio = 15:36:42 = 5:12:14.", answer: "5:12:14" },
            { question: "A and B start a business in capital ratio 2:3. After 8 months B withdraws half his capital. After 10 months A withdraws one-fourth of his capital. If total profit is Rs.53000, find A's share.", solution: "Let A's capital = 2x and B's capital = 3x. A invests 2x for 10 months and 1.5x for 2 months, so A = 20x+3x = 23x. B invests 3x for 8 months and 1.5x for 4 months, so B = 24x+6x = 30x. Ratio = 23:30. A's share = 53000 x 23/53 = 23000.", answer: "Rs. 23000" }
          ]
        },
        {
          title: "Data Sufficiency in Partnership",
          simpleConceptSteps: [
            "Data sufficiency questions ask whether the information is enough, not always the final numerical value.",
            "To find one partner's profit share, you need the profit ratio and either total profit or one partner's actual profit.",
            "If a statement gives only investment ratio, it is not enough unless total profit or a share is also known.",
            "If a statement gives total profit directly or indirectly, combine it with the given ratio to decide sufficiency.",
            "Check each statement independently first. Then check whether the two statements together become sufficient."
          ],
          solved: [
            { question: "Gagan, Tarun, and Nitin invest in a business. Statement I: their investments are in ratio 2:4:7. Statement II: Nitin's profit is Rs.8750. Can Gagan's profit be found?", solution: "Statement I alone gives only ratio, not actual profit. Statement II alone gives only Nitin's share, not ratio. Together, Nitin's 7 parts = 8750, so one part = 1250 and Gagan's 2 parts can be found.", answer: "Both statements together are sufficient." },
            { question: "A, B, C invest in ratio 2:5:4 and total investment is Rs.33000. Find A's profit share. Statement I: average profit per year for 3 years is Rs.5500. Statement II: profit is half of total investment.", solution: "Given ratio is already known. Statement I gives total profit = 5500x3 = 16500, so A's share can be found. Statement II also gives total profit = half of 33000 = 16500, so A's share can be found. Each statement alone is sufficient.", answer: "Either statement alone is sufficient." }
          ]
        }
      ],
      practicePlan: "For every Partnership problem, first decide whether time is same or different. If time is same, use capital ratio. If time is different or capital changes, calculate capital x time for each partner. Then adjust salary, commission, interest, or working-partner benefits before distributing the remaining profit."
    },
    "Mixture and Allegation": {
      definition: "Mixture and Alligation deals with combining ingredients, prices, concentrations, purities, speeds, or ratios to form a required average. The safest method is to convert every ingredient into the same comparable unit and then use either direct equations or alligation.",
      practiceSets: [
        {
          title: "Mixture Basics and Quantity Change",
          simpleConceptSteps: [
            "A simple mixture is formed when two ingredients are mixed directly, such as acid and water or milk and water.",
            "A compound mixture is formed when two already-mixed solutions are mixed together, such as vessel A and vessel B.",
            "When only water is added to an acid-water mixture, the acid quantity remains unchanged and only the water quantity increases.",
            "When only acid is added, the water quantity remains unchanged and only the acid quantity increases.",
            "Always convert the given ratio into actual quantities first. Then apply the change and form the new ratio.",
            "For three-ingredient mixtures, keep the unchanged ingredients fixed and add the required ingredient until the target ratio is reached."
          ],
          solved: [
            { question: "In 30 litres mixture of acid and water, acid:water = 2:3. How much water should be added so that the ratio becomes 2:5?", solution: "Total parts = 2+3 = 5. Acid = 2/5 x 30 = 12 litres and water = 18 litres. Acid remains 12 litres. New ratio must be 2:5, so if acid is 12 litres, 2 parts = 12 and 1 part = 6. Required water = 5 parts = 30 litres. Extra water = 30-18.", answer: "12 litres" },
            { question: "Alcohol and water are in ratio 4:3. After adding 5 litres water, ratio becomes 4:5. Find alcohol quantity.", solution: "Let alcohol = 4x and water = 3x. After adding 5 litres water, new ratio is 4x:(3x+5) = 4:5. Cross multiply: 20x = 12x+20, so 8x = 20 and x = 2.5. Alcohol = 4x = 10 litres.", answer: "10 litres" },
            { question: "Acid and water are in ratio 1:3. After adding 5 litres acid, the new ratio becomes 1:2. Find the new mixture quantity.", solution: "Let acid = x and water = 3x. After adding 5 litres acid, acid = x+5 and water = 3x. New ratio: (x+5):3x = 1:2. So 2x+10 = 3x and x = 10. New mixture = acid 15 + water 30.", answer: "45 litres" },
            { question: "In 25 litres mixture, acid:water = 4:1. If 3 litres water is added, find the new ratio.", solution: "Acid = 4/5 x 25 = 20 litres and water = 5 litres. After adding 3 litres water, water = 8 litres. New ratio = 20:8 = 5:2.", answer: "5:2" },
            { question: "An alloy contains copper, zinc, and nickel in ratio 5:3:2. How much nickel must be added to 100 kg alloy to make the ratio 5:3:3?", solution: "Total parts = 10. Copper = 50 kg, zinc = 30 kg, nickel = 20 kg. Copper and zinc remain in ratio 5:3 and their quantities are unchanged. For final ratio 5:3:3, if 5 parts = 50 kg, then 1 part = 10 kg. Required nickel = 3 parts = 30 kg. Extra nickel = 30-20.", answer: "10 kg" }
          ]
        },
        {
          title: "Alligation Rule and Mean Price",
          simpleConceptSteps: [
            "Alligation is used when two ingredients with different rates or percentages are mixed to obtain a required mean rate or mean percentage.",
            "Alligation can be applied only to comparable values such as price per kg, percentage strength, purity, speed, carat, or density.",
            "The required ratio of cheaper ingredient to dearer ingredient is (dearer rate - mean rate):(mean rate - cheaper rate).",
            "The mean rate must lie between the cheaper rate and dearer rate. If it does not, the setup is wrong.",
            "When the selling price and profit percentage are given, first calculate the cost price of the mixture. Use that cost price as the mean price in alligation.",
            "If the ratio of mixing is already given, the mean price is the weighted average: total cost divided by total quantity."
          ],
          solved: [
            { question: "Wheat at Rs.4.10 per kg is mixed with wheat at Rs.4.60 per kg to make mixture worth Rs.4.30 per kg. Find the ratio.", solution: "Cheaper = 4.10, dearer = 4.60, mean = 4.30. Ratio cheaper:dearer = (4.60-4.30):(4.30-4.10) = 0.30:0.20 = 3:2.", answer: "3:2" },
            { question: "Rice at Rs.10.20 per kg and Rs.14.40 per kg is mixed to make mixture worth Rs.12.60 per kg. Find the ratio.", solution: "Cheaper = 10.20, dearer = 14.40, mean = 12.60. Ratio cheaper:dearer = (14.40-12.60):(12.60-10.20) = 1.80:2.40 = 3:4.", answer: "3:4" },
            { question: "Sugar at Rs.12/kg and Rs.7/kg is mixed to make mixture worth Rs.8/kg. Find the ratio.", solution: "Cheaper = 7, dearer = 12, mean = 8. Ratio cheaper:dearer = (12-8):(8-7) = 4:1. The question asks the ratio of Rs.12 sugar to Rs.7 sugar, so dearer:cheaper = 1:4.", answer: "1:4" },
            { question: "Chocolate A costs Rs.14/kg and B costs Rs.20/kg. They are mixed in ratio 2:3. Find price per kg of mixture.", solution: "Use weighted average. Total cost for 5 kg equivalent = 2x14 + 3x20 = 28+60 = 88. Mean price = 88/5 = 17.6.", answer: "Rs. 17.60 per kg" },
            { question: "Tea worth Rs.60/kg and Rs.65/kg is mixed and sold at Rs.68.20/kg at 10% profit. Find mixing ratio.", solution: "First find cost price of mixture. Selling price = 110% of cost price, so cost price = 68.20 x 100/110 = 62. Alligation with 60, 65, and mean 62 gives cheaper:dearer = (65-62):(62-60) = 3:2.", answer: "3:2" },
            { question: "How many kg of coffee A at Rs.36.60/kg must be mixed with 126 kg coffee B at Rs.17.10/kg to make mixture worth Rs.24/kg?", solution: "Alligation cheaper B:dearer A = (36.60-24):(24-17.10) = 12.60:6.90 = 42:23. So B:A = 42:23. If B = 126 kg, then 42 parts = 126 and 1 part = 3. A = 23 parts = 69 kg.", answer: "69 kg" }
          ]
        },
        {
          title: "Milk-Water, Profit by Dilution and Pure Substance Addition",
          simpleConceptSteps: [
            "When water is mixed with milk and sold at milk's cost price, the profit comes only because water has zero cost.",
            "If profit is x%, then cost price of the mixture is selling price x 100/(100+x). Use milk price and water price 0 in alligation.",
            "For pure milk added to water, use milk concentration: pure milk is 100% milk and water is 0% milk.",
            "If the mixture's worth is based on milk price, convert the worth into a milk fraction before solving.",
            "When pure ingredient is added to a mixture, the other component amount remains unchanged."
          ],
          solved: [
            { question: "In what proportion must water be mixed with milk to gain 20% by selling the mixture at milk's cost price?", solution: "Let milk cost Rs.1 per litre and water cost Rs.0. Selling price of mixture = Rs.1. For 20% gain, cost price of mixture = 1 x 100/120 = 5/6. Alligation water:milk = (1-5/6):(5/6-0) = 1/6:5/6 = 1:5.", answer: "Water:milk = 1:5" },
            { question: "A mixture of milk and 20 litres water is worth Rs.10/litre. Pure milk is worth Rs.15/litre. Find quantity of milk.", solution: "Water costs Rs.0 and milk costs Rs.15. Mean worth = Rs.10. Alligation water:milk = (15-10):(10-0) = 5:10 = 1:2. If water 1 part = 20 litres, milk 2 parts = 40 litres.", answer: "40 litres" },
            { question: "400 g spirit solution contains 40% spirit. How much pure spirit should be added to make it 60% spirit?", solution: "Initial spirit = 40% of 400 = 160 g and water = 240 g. Let x g pure spirit be added. New spirit = 160+x and total = 400+x. Required (160+x)/(400+x) = 60/100. So 160+x = 240+0.6x, giving 0.4x = 80 and x = 200.", answer: "200 g" },
            { question: "How much water must be added to 60 litres milk costing 3/2 litres for Rs.20 so that mixture is worth Rs.32/3 per litre?", solution: "Milk price per litre = 20/(3/2) = 40/3. Water price = 0. Mean price = 32/3. Alligation water:milk = (40/3 - 32/3):(32/3 - 0) = 8/3:32/3 = 1:4. If milk 4 parts = 60 litres, water 1 part = 15 litres.", answer: "15 litres" }
          ]
        },
        {
          title: "Two-Vessel and Compound Mixture",
          simpleConceptSteps: [
            "In two-vessel problems, first convert each vessel's ratio into the fraction of the target ingredient.",
            "If the final mixture ratio is given, convert it into the same target-ingredient fraction.",
            "Apply alligation on the fractions of the target ingredient, not directly on the original ratios.",
            "When equal quantities of two alloys are mixed, average the actual fraction of the required metal from both alloys.",
            "When unequal quantities are given, calculate actual quantities of each component and then combine."
          ],
          solved: [
            { question: "Vessel A has milk:water = 5:3 and vessel B has 9:7. In what ratio should they be mixed to get milk:water = 7:5?", solution: "Milk fraction in A = 5/8 = 30/48. Milk fraction in B = 9/16 = 27/48. Required milk fraction = 7/12 = 28/48. Alligation A:B = (28/48-27/48):(30/48-28/48) = 1/48:2/48 = 1:2.", answer: "1:2" },
            { question: "Vessels A and B contain milk and water in ratios 4:3 and 2:3. Find ratio to mix them to obtain half milk and half water.", solution: "Milk fraction in A = 4/7. Milk fraction in B = 2/5. Required = 1/2. Alligation A:B = (1/2 - 2/5):(4/7 - 1/2) = 1/10:1/14 = 7:5.", answer: "7:5" },
            { question: "Alloy A and B contain gold:copper in ratios 7:2 and 7:11. Equal quantities are mixed. Find gold:copper in new alloy.", solution: "Gold fraction in A = 7/9 and in B = 7/18. Equal quantities mean average gold fraction = (7/9 + 7/18)/2 = (14/18+7/18)/2 = 21/36 = 7/12. Copper fraction = 5/12. Ratio gold:copper = 7:5.", answer: "7:5" },
            { question: "Two alloys have copper:tin = 1:3 and 2:5. Find ratio to mix them so final tin:copper = 8:3.", solution: "Use copper fraction. First alloy copper = 1/4. Second alloy copper = 2/7. Final tin:copper = 8:3, so copper fraction = 3/11. Alligation first:second = (2/7 - 3/11):(3/11 - 1/4). Differences are 1/77 and 1/44. Ratio = 1/77:1/44 = 4:7.", answer: "4:7" },
            { question: "Alloys A and B have zinc:tin = 5:2 and 3:4. Seven kg of A and 21 kg of B are mixed. Find zinc:tin in new alloy.", solution: "In 7 kg of A, zinc = 5/7 x 7 = 5 kg and tin = 2 kg. In 21 kg of B, zinc = 3/7 x 21 = 9 kg and tin = 12 kg. Total zinc = 14 kg and tin = 14 kg.", answer: "1:1" },
            { question: "A mixture has wine:water = 3:2. Another has 4:5. How many litres of second mixture should be mixed with 3 litres of first to get equal wine and water?", solution: "First mixture has wine fraction 3/5. In 3 litres, wine = 9/5 and water = 6/5. Let x litres of second be added. Second wine = 4x/9 and water = 5x/9. Equal final quantities: 9/5 + 4x/9 = 6/5 + 5x/9. So 3/5 = x/9 and x = 27/5.", answer: "5.4 litres" },
            { question: "Spirit:water in 20 litres mixture is 3:7 and in 36 litres mixture is 7:5. Both are mixed. Find final ratio.", solution: "First mixture spirit = 3/10 x 20 = 6 and water = 14. Second mixture spirit = 7/12 x 36 = 21 and water = 15. Total spirit = 27 and water = 29.", answer: "27:29" }
          ]
        },
        {
          title: "Purity, Carat, Density and Comparable Values",
          simpleConceptSteps: [
            "Alligation is not limited to price. It also works for purity, carat, density, speed, percentage, and any comparable rate.",
            "For gold purity, carat value is treated like percentage strength. Higher carat is dearer/stronger and lower carat is cheaper/weaker.",
            "For density or relative weight, use the given relative values as rates and apply the same alligation rule.",
            "The target value must lie between the two given values; otherwise the required mixture cannot be formed with only those two ingredients."
          ],
          solved: [
            { question: "Gold of 10 carat and 15 carat purity is mixed to make 12 carat gold. Find mixing ratio.", solution: "Use alligation. Lower purity = 10, higher purity = 15, mean = 12. Ratio lower:higher = (15-12):(12-10) = 3:2.", answer: "3:2" },
            { question: "Gold is 19 times as heavy as water and copper is 9 times as heavy as water. In what ratio should they be mixed to get alloy 15 times as heavy as water?", solution: "Use alligation on relative weights. Copper:gold = (19-15):(15-9) = 4:6 = 2:3. Therefore gold:copper = 3:2.", answer: "Gold:copper = 3:2" },
            { question: "Two ingredients have strengths 30% and 70%. In what ratio should they be mixed to form 45% mixture?", solution: "Ratio weaker:stronger = (70-45):(45-30) = 25:15 = 5:3.", answer: "5:3" }
          ]
        },
        {
          title: "Replacement Method",
          simpleConceptSteps: [
            "Replacement means some mixture is removed and the container is refilled with another ingredient, usually water.",
            "If the mixture is uniform, the removed quantity contains ingredients in the same ratio as the container at that moment.",
            "After one replacement, amount of original ingredient left = initial amount x (1 - removed quantity / total quantity).",
            "After n identical replacements, amount of original ingredient left = initial amount x (1 - removed quantity / total quantity)^n.",
            "The formula applies to the ingredient that is not being added back. If water replaces milk, use the formula for milk left.",
            "For one-time replacement with final ratio, set up the remaining original ingredient after removal and compare it with the newly added ingredient."
          ],
          solved: [
            { question: "From 40 litres milk, 4 litres are drawn out and replaced with water. This process is repeated three times in total. How much milk is left?", solution: "Initial milk = 40 litres. Each time, fraction of milk left = 1 - 4/40 = 9/10. After 3 replacements, milk left = 40 x (9/10)^3 = 40 x 729/1000.", answer: "29.16 litres" },
            { question: "A 60 kg milk container has 6 kg removed and replaced by water. This is done 3 times. Find milk left.", solution: "Each replacement leaves 1 - 6/60 = 9/10 of the milk. Milk left = 60 x (9/10)^3 = 60 x 729/1000 = 43.74.", answer: "43.74 kg" },
            { question: "A barrel contains wine:water = 3:1. What fraction of mixture should be drawn off and replaced by water so final ratio becomes 1:1?", solution: "Initial wine fraction = 3/4. Let fraction removed be x. Wine left after replacement = 3/4(1-x). Final wine fraction must be 1/2. So 3/4(1-x)=1/2. Then 1-x=2/3 and x=1/3.", answer: "1/3" },
            { question: "There are 81 litres pure milk. One-third is replaced by water. Again one-third of mixture is replaced by water. Find milk:water ratio.", solution: "Milk left after two replacements = 81 x (2/3)^2 = 36 litres. Total remains 81 litres, so water = 45 litres. Ratio milk:water = 36:45 = 4:5.", answer: "4:5" },
            { question: "A jar has liquids A and B in ratio 4:1. Ten litres are removed and 10 litres B is added. Final ratio becomes 2:3. Find initial quantity of A.", solution: "Let total quantity be T. Initial A = 4T/5. After removing 10 litres mixture, A removed = 4/5 x 10 = 8, so A left = 4T/5 - 8. Final A fraction is 2/5, total remains T. Thus 4T/5 - 8 = 2T/5. So 2T/5 = 8 and T = 20. Initial A = 4/5 x 20.", answer: "16 litres" },
            { question: "A vessel has 10 litres pure acid. Two litres are withdrawn and replaced with water. Then 2 litres mixture is withdrawn and replaced again. Find acid left compared with original.", solution: "Each replacement leaves 1 - 2/10 = 4/5 of the acid. After 2 replacements, acid left = original x (4/5)^2 = 16/25 of original.", answer: "16:25" }
          ]
        }
      ],
      practicePlan: "For Mixture and Alligation, first decide the type: direct quantity change, mean price, profit-adjusted mean price, two-vessel mixture, purity, or replacement. Convert ratios into actual quantities or fractions, keep units same, and use alligation only on comparable values."
    },
    "Problems on Ages": {
      definition: "Problems on Ages are linear-equation questions where present age, past age, future age, ratio, sum, product, or family relationship is converted into equations. The key is to define present ages first, then move every person's age forward or backward by the same number of years.",
      practiceSets: [
        {
          title: "Core Age Equation Setup",
          simpleConceptSteps: [
            "If present age is x, then age after n years is x+n and age n years ago is x-n.",
            "If ages are in ratio a:b, write the present ages as ax and bx.",
            "If a statement compares ages from different times, carefully attach the time shift to the correct person before forming the equation.",
            "If the sum of two ages is compared with another sum, cancel common terms first when possible.",
            "When a person is said to be k times another person's age, translate it as one complete equation, not as a ratio shortcut."
          ],
          solved: [
            { question: "The total age of A and B is 10 years more than the total age of B and C. How many years younger is C than A?", solution: "Write the statement as A+B = B+C+10. Subtract B from both sides. A = C+10. Therefore A is 10 years older than C, so C is 10 years younger than A.", answer: "10 years" },
            { question: "Rishi's age after 15 years will be 3 times his age 5 years back. Find his present age.", solution: "Let present age be x. After 15 years = x+15. Five years back = x-5. Equation: x+15 = 3(x-5). So x+15 = 3x-15, hence 30 = 2x and x = 15.", answer: "15 years" },
            { question: "In 10 years, A will be twice as old as B was 10 years ago. A is now 9 years older than B. Find B's present age.", solution: "Let B's present age be x. Then A's present age = x+9. A after 10 years = x+19. B 10 years ago = x-10. Equation: x+19 = 2(x-10). So x+19 = 2x-20 and x = 39.", answer: "39 years" },
            { question: "Six years ago Anita was P times as old as Ben. Anita is now 17. Find Ben's present age in terms of P.", solution: "Anita 6 years ago = 17-6 = 11. Let Ben's present age be b, so Ben 6 years ago = b-6. Given 11 = P(b-6). Therefore b-6 = 11/P and b = 11/P + 6.", answer: "(11/P) + 6" },
            { question: "Five years from today Varun will be thrice as old as he was 15 years ago. Find Varun's present age.", solution: "Let present age be x. Five years later = x+5. Fifteen years ago = x-15. Equation: x+5 = 3(x-15). So x+5 = 3x-45, hence 50 = 2x and x = 25.", answer: "25 years" }
          ]
        },
        {
          title: "Sum, Ratio and Product Based Age Problems",
          simpleConceptSteps: [
            "For sum questions, write total present age first. If the question says 'n years hence', add n for every person involved.",
            "For children born at equal intervals, write their ages as x, x+d, x+2d, and so on.",
            "For present ratio and total age, divide the total by total ratio parts to get one part.",
            "For product questions, write ages as ratio terms and multiply them according to the given product.",
            "If the ratio is given for future ages, first calculate future ages, then subtract the same number of years from each person to return to present age."
          ],
          solved: [
            { question: "Father and son's present ages sum to 50. Five years hence, father will be three times the son's age. Find father's present age.", solution: "Let son's present age be s. Father's present age = 50-s. Five years later: father = 55-s and son = s+5. Equation: 55-s = 3(s+5). So 55-s = 3s+15, hence 40 = 4s and s = 10. Father = 40.", answer: "40 years" },
            { question: "Twice the daughter's age plus mother's age is 62. Twice the mother's age plus daughter's age is 88. Find mother's age.", solution: "Let daughter = d and mother = m. Equations: m+2d=62 and 2m+d=88. Multiply first by 2: 2m+4d=124. Subtract second: 3d=36, so d=12. Then m+24=62, so m=38.", answer: "38 years" },
            { question: "Five children are born at intervals of 4 years and their ages sum to 60. Find youngest child's age.", solution: "Let youngest age be x. Ages are x, x+4, x+8, x+12, x+16. Sum = 5x+40 = 60. So 5x=20 and x=4.", answer: "4 years" },
            { question: "X and Y are in age ratio 6:5 and total age is 55. Find their ratio after 5 years.", solution: "Let ages be 6x and 5x. Total = 11x = 55, so x=5. Present ages are 30 and 25. After 5 years, ages are 35 and 30. Ratio = 35:30 = 7:6.", answer: "7:6" },
            { question: "Sum of ages of Rajesh, Suresh, Mahesh, and Dinesh is 64. Six years hence, their ratio will be 7:6:5:4. Find Mahesh's present age.", solution: "After 6 years, total age increases by 4x6 = 24. Future total = 64+24 = 88. Ratio total = 7+6+5+4 = 22 parts, so one part = 4. Mahesh after 6 years = 5 parts = 20. Present age = 20-6.", answer: "14 years" },
            { question: "Three colleagues have present ages in ratio 3:5:7. Four years ago, their total age was 48. Find present ages.", solution: "Let present ages be 3x, 5x, and 7x. Four years ago, total was 3x-4 + 5x-4 + 7x-4 = 15x-12. Given 15x-12 = 48, so 15x = 60 and x = 4. Ages are 12, 20, and 28.", answer: "12, 20, and 28 years" },
            { question: "Son:father = 1:3 and product of their ages is 192. Find ratio after 4 years.", solution: "Let son = x and father = 3x. Product = 3x^2 = 192, so x^2 = 64 and x = 8. Present ages are 8 and 24. After 4 years, ages are 12 and 28. Ratio = 12:28 = 3:7.", answer: "3:7" },
            { question: "Mother:daughter = 9:5 and product of their ages is 1125. Find ratio after 5 years.", solution: "Let ages be 9x and 5x. Product = 45x^2 = 1125, so x^2 = 25 and x = 5. Present ages are 45 and 25. After 5 years, ages are 50 and 30. Ratio = 5:3.", answer: "5:3" }
          ]
        },
        {
          title: "Past Ratio and Future Ratio",
          simpleConceptSteps: [
            "When ratio is given for the past, subtract the same number of years from both present ages before forming the ratio.",
            "When ratio is given for the future, add the same number of years to both present ages before forming the ratio.",
            "If present ratio and past ratio are both given, write present ages as ax and bx and then apply the past shift.",
            "If past ratio and future ratio are given, write present ages as past-ratio terms plus the past shift, or solve directly with present variables.",
            "Do not change the age difference when moving through time; the difference between two people's ages remains constant."
          ],
          solved: [
            { question: "Father's age 10 years ago was thrice his son's age. Ten years hence, father's age will be twice son's age. Find present ratio of son and father.", solution: "Let present ages be son = s and father = f. Ten years ago: f-10 = 3(s-10), so f = 3s-20. Ten years hence: f+10 = 2(s+10), so f = 2s+10. Equate: 3s-20 = 2s+10, so s=30 and f=70. Ratio son:father = 30:70.", answer: "3:7" },
            { question: "Ram:Mohan present age ratio is 15:19. Four years ago the ratio was 13:17. Find their ratio 5 years hence.", solution: "Let present ages be 15x and 19x. Four years ago: (15x-4):(19x-4)=13:17. Cross multiply: 17(15x-4)=13(19x-4), so 255x-68=247x-52 and x=2. Present ages are 30 and 38. After 5 years, ratio = 35:43.", answer: "35:43" },
            { question: "Anju:Sandhya present age ratio is 13:17. Four years ago it was 11:15. Find their ratio 6 years hence.", solution: "Let present ages be 13x and 17x. Four years ago: (13x-4):(17x-4)=11:15. Cross multiply: 195x-60=187x-44, so x=2. Present ages are 26 and 34. Six years hence, ratio = 32:40 = 4:5.", answer: "4:5" },
            { question: "Five years ago Omkar:Nitin = 8:7. Three years hence their ratio will be 12:11. Find Nitin's present age.", solution: "Let ages five years ago be 8x and 7x. Present ages are 8x+5 and 7x+5. Three years hence, ages are 8x+8 and 7x+8. Equation: (8x+8):(7x+8)=12:11. So 11(8x+8)=12(7x+8), giving 88x+88=84x+96 and x=2. Nitin present age = 7x+5 = 19.", answer: "19 years" },
            { question: "After 6 years, Sandeep's age will be 3/8 of his father's age. Five years ago their ratio was 2:9. Find father's present age.", solution: "Let present ages be S and F. Six years later: S+6 = 3/8(F+6), so 8S-3F = -30. Five years ago: (S-5):(F-5)=2:9, so 9S-45=2F-10 and 9S-2F=35. Solving these two equations gives S=15 and F=50.", answer: "50 years" },
            { question: "Father:son = 15:8. Six years ago the ratio was 13:6. Find father's present age.", solution: "Let present ages be 15x and 8x. Six years ago: (15x-6):(8x-6)=13:6. Cross multiply: 90x-36=104x-78. So 42=14x and x=3. Father's age = 15x = 45.", answer: "45 years" }
          ]
        },
        {
          title: "Family Relation and Statement Based Ages",
          simpleConceptSteps: [
            "For family relation questions, translate each sentence into an equation or age difference before solving.",
            "If one person is older or younger by a fixed number of years, that difference remains the same in past and future.",
            "For brother, sister, mother, and father chains, choose the central person's age as x and express everyone else through x.",
            "For 'at the time of birth' statements, subtract the child's present age from the parent's present age.",
            "For decade questions, remember that 0.5 decade means 5 years."
          ],
          solved: [
            { question: "Esha:mother = 1:4 and mother:brother = 9:1. Esha's brother is 5 years younger than Esha. Find mother's age after 4 years.", solution: "Make mother's ratio common. Esha:mother = 1:4 = 9:36 and mother:brother = 9:1 = 36:4. So Esha:mother:brother = 9:36:4. Difference between Esha and brother = 5 parts = 5 years, so one part = 1 year. Mother now = 36 years. After 4 years = 40.", answer: "40 years" },
            { question: "Sneha is 8 years older than her cousin. Her cousin is 24 years younger than his mother. Sneha:mother = 7:11. Find cousin's age after 3 years.", solution: "Let cousin's age be c. Sneha = c+8 and mother = c+24. Given (c+8):(c+24)=7:11. Cross multiply: 11c+88=7c+168, so 4c=80 and c=20. After 3 years, cousin = 23.", answer: "23 years" },
            { question: "A father is four times the total age of his two daughters. Five years hence, he will be twice their total age. Find father's present age.", solution: "Let present total age of daughters be D. Father = 4D. After 5 years, father = 4D+5 and daughters' total = D+10 because two daughters each gain 5 years. Equation: 4D+5 = 2(D+10). So 4D+5 = 2D+20, hence D=7.5. Father = 4D = 30.", answer: "30 years" },
            { question: "When Ram was born, his father was 32 years older than his brother and his mother was 25 years older than his sister. Ram's brother is 6 years older than Ram and mother is 3 years younger than father. How old was Ram's sister when Ram was born?", solution: "When Ram was born, brother was already 6 years old. Father was 32 years older than brother, so father was 38. Mother was 3 years younger than father, so mother was 35. Mother was 25 years older than sister, so sister was 35-25 = 10.", answer: "10 years" },
            { question: "Father says to son, 'I was as old as you are at present at the time of your birth.' Father is 30 now. Find son's age 5 years back.", solution: "Let son's present age be s. At son's birth, father was 30-s years old. This equals son's present age, so 30-s = s. Therefore s=15. Five years back, son was 10.", answer: "10 years" }
          ]
        },
        {
          title: "Reverse Age, Digit and Algebra Puzzles",
          simpleConceptSteps: [
            "For reverse-age problems, write the younger age as 10a+b and the reversed older age as 10b+a.",
            "The difference between reversed two-digit ages is 9(b-a).",
            "The sum of a two-digit age and its reverse is 11(a+b).",
            "If a difference is a fraction of the sum, form the equation using 9(b-a) and 11(a+b).",
            "For miscellaneous algebra puzzles, define the smallest or unknown person's age first and express all other ages through it."
          ],
          solved: [
            { question: "A says his brother's age is the reverse of his own age. Brother is senior and the difference is one-eleventh of their sum. Find brother's age.", solution: "Let A's age be 10a+b and brother's age be 10b+a. Difference = 9(b-a), sum = 11(a+b). Given 9(b-a) = 1/11 x 11(a+b) = a+b. So 9b-9a=a+b, hence 8b=10a or 4b=5a. Digit solution with brother senior is a=4, b=5. A=45 and brother=54.", answer: "54 years" },
            { question: "A man's father's age is the reverse of his own age. Difference is three-eleventh of their sum. Find father's age.", solution: "Let man's age be 10a+b and father's age be 10b+a. Difference = 9(b-a), sum = 11(a+b). Given 9(b-a)=3/11 x 11(a+b)=3(a+b). Divide by 3: 3(b-a)=a+b. So 3b-3a=a+b, hence 2b=4a and b=2a. Digit choice giving senior father is a=3, b=6. Man=36 and father=63.", answer: "63 years" },
            { question: "Sudhir's age is 5 more than three times Virus's age. Anil's age is half Sudhir's age. If (Sudhir+Virus):(3 x Anil) = 5:6, find Virus's age.", solution: "Let Virus's age be v. Sudhir = 3v+5 and Anil = (3v+5)/2. Given (Sudhir+Virus):(3Anil)=5:6. So 6(4v+5)=5 x 3(3v+5)/2. Multiply by 2: 12(4v+5)=15(3v+5). Thus 48v+60=45v+75 and v=5.", answer: "5 years" },
            { question: "Mahesh:Nilesh = 10:x. Mahesh is 18 years younger than Ramesh. After 9 years Ramesh will be 47. Difference between Mahesh and Nilesh equals Ramesh's present age. Find x.", solution: "Ramesh now = 47-9 = 38. Mahesh = 38-18 = 20. Since Mahesh:Nilesh = 10:x, 10 parts = 20, so one part = 2 and Nilesh = 2x. Difference equals 38, so 2x-20=38. Hence 2x=58 and x=29.", answer: "29" },
            { question: "A is three times as old as B. C was twice as old as A four years ago. In four years, A will be 31. Find present ratio B:C.", solution: "A's present age = 31-4 = 27. Since A = 3B, B = 9. Four years ago A was 23, and C was twice that age, so C four years ago = 46. Present C = 50. Ratio B:C = 9:50.", answer: "9:50" },
            { question: "Meetali and Neeraj married 30 years ago. Meetali is 4 years younger than Neeraj. At marriage, the difference between 2 times Meetali's age and 1.5 times Neeraj's age was 5. Find present ages.", solution: "Let Neeraj's present age be n. Meetali's present age = n-4. At marriage, Neeraj = n-30 and Meetali = n-34. Given 2(n-34) - 1.5(n-30) = 5. So 2n-68-1.5n+45=5, hence 0.5n-23=5 and n=56. Meetali = 52.", answer: "Meetali 52 years, Neeraj 56 years" }
          ]
        }
      ],
      practicePlan: "For age problems, write present ages first, then convert past and future statements carefully. Keep age differences constant, use ratio variables for ratio questions, and avoid mental shortcuts when a sentence mixes different time points."
    },
    "Number Series": {
      definition: "Number Series questions test pattern recognition. A sequence is built using a rule such as addition, subtraction, multiplication, division, prime numbers, Fibonacci addition, squares, cubes, alternating operations, or a mixed rule. The goal is to find the missing term, next term, or wrong term.",
      practiceSets: [
        {
          title: "Prime, Fibonacci and Basic Recognition Series",
          simpleConceptSteps: [
            "Prime number series use numbers divisible only by 1 and themselves, such as 2, 3, 5, 7, 11, 13, 17.",
            "Some prime series skip selected primes or start from a later prime, so first check whether every term is prime.",
            "Fibonacci series is formed by adding the previous two terms: next term = previous term + term before previous term.",
            "A Fibonacci-like series may start from any two numbers, not necessarily 0 and 1.",
            "Before trying complex rules, check prime, Fibonacci, fixed difference, and fixed ratio patterns first."
          ],
          solved: [
            { question: "7, 11, 13, 17, 19, ?", solution: "These are consecutive prime numbers starting from 7. After 19, the next prime number is 23.", answer: "23" },
            { question: "3, 7, 17, 31, ?", solution: "The differences are 4, 10, and 14. The next likely jump is 22, giving 31+22 = 53. Also all terms remain prime.", answer: "53" },
            { question: "0, 1, 1, 2, 3, 5, 8, 13, 21, 34, ?", solution: "Each term is the sum of the previous two terms. So next term = 21+34 = 55.", answer: "55" },
            { question: "4, 9, 13, 22, 35, ?", solution: "This is Fibonacci-like. 4+9=13, 9+13=22, and 13+22=35. Therefore next term = 22+35.", answer: "57" },
            { question: "2, 5, 7, 12, 19, 31, ?", solution: "This is Fibonacci-like because 2+5=7, 5+7=12, 7+12=19, and 12+19=31. Next term = 19+31.", answer: "50" }
          ]
        },
        {
          title: "Addition, Subtraction and Difference Series",
          simpleConceptSteps: [
            "In an arithmetic series, the difference between consecutive terms is constant.",
            "In a progressive difference series, the differences themselves increase or decrease by a fixed pattern.",
            "If the terms decrease, write the differences as negative numbers and check whether the negative differences follow squares, cubes, or a fixed step.",
            "Large decreasing series often subtract cubes or squares in descending order.",
            "When direct differences are not constant, calculate second-level differences before changing the approach."
          ],
          solved: [
            { question: "6, 12, 21, 33, ?", solution: "Differences are +6, +9, +12. The difference increases by 3 each time. Next difference = 15. Required term = 33+15.", answer: "48" },
            { question: "544, 509, 474, 439, ?", solution: "Each term decreases by 35. So next term = 439-35.", answer: "404" },
            { question: "198, 194, 185, 169, ?", solution: "Differences are -4, -9, -16. These are -2^2, -3^2, -4^2. Next difference = -5^2 = -25. Required term = 169-25.", answer: "144" },
            { question: "9050, 5675, 3478, 2147, ?", solution: "Differences are -3375, -2197, -1331, which are -15^3, -13^3, -11^3. Next difference = -9^3 = -729. Required term = 2147-729.", answer: "1418" },
            { question: "-3, 9, 41, 113, ?, 577", solution: "Differences are 12, 32, 72. The next differences are 152 and 312, continuing the increasing pattern. So missing term = 113+152 = 265, and 265+312 = 577 verifies it.", answer: "265" },
            { question: "1, 5, 9, 17, 25, ?, 49", solution: "Differences are +4, +4, +8, +8. The next pair should be +12, +12. Missing term = 25+12.", answer: "37" }
          ]
        },
        {
          title: "Multiplication and Division Series",
          simpleConceptSteps: [
            "In multiplication series, each term is multiplied by a fixed or changing number.",
            "In division series, each term is divided by a fixed or changing number.",
            "Some series use changing multipliers such as x1.5, x2, x2.5, x3, and so on.",
            "Some series combine multiplication or division with an added or subtracted constant.",
            "If numbers become very large or very small quickly, check multiplication, division, or powers before checking addition."
          ],
          solved: [
            { question: "3, 4.5, 9, 22.5, 67.5, ?, 945", solution: "Multipliers are x1.5, x2, x2.5, x3. Next multiplier is x3.5, so missing term = 67.5 x 3.5 = 236.25. Then 236.25 x 4 = 945, which confirms the pattern.", answer: "236.25" },
            { question: "4, 4, ?, 12, 30", solution: "Use multipliers x1, x1.5, x2, x2.5. So after 4, the missing term = 4 x 1.5 = 6. Then 6 x 2 = 12 and 12 x 2.5 = 30.", answer: "6" },
            { question: "73205, 6655, 605, 55, ?", solution: "Each term is divided by 11. 73205/11 = 6655, 6655/11 = 605, 605/11 = 55. Next term = 55/11.", answer: "5" },
            { question: "8544, 1420, 280, ?, 18, 5", solution: "Pattern is divide by 6 and subtract 4, divide by 5 and subtract 4, divide by 4 and subtract 4, then divide by 3 and subtract 4, then divide by 2 and subtract 4. So missing term = 280/4 - 4 = 70-4 = 66.", answer: "66" },
            { question: "10, 26, 74, 218, 654, 1946, 5834. Find the wrong term.", solution: "The rule should be previous term x 3 - 4. 10x3-4=26, 26x3-4=74, 74x3-4=218. Next should be 218x3-4=650, not 654.", answer: "654 is wrong; correct term is 650" },
            { question: "445, 221, 109, ?, 25, 11, 4", solution: "Each term follows (previous term - 3)/2. (445-3)/2=221, (221-3)/2=109, so missing term = (109-3)/2 = 53. Then (53-3)/2=25.", answer: "53" }
          ]
        },
        {
          title: "Square, Cube and Power Series",
          simpleConceptSteps: [
            "Square series use n^2 directly or with addition/subtraction, such as n^2+1 or n^2+n.",
            "Cube series use n^3 directly or with addition/subtraction, such as n^3+1, n^3+n, or n^3-n.",
            "When differences grow quickly, check squares and cubes.",
            "Perfect square recognition is useful for series like 121, 144, 169, 196, 225.",
            "Perfect cube recognition is useful for series like 125, 216, 343, 512, 729, 1000."
          ],
          solved: [
            { question: "121, 144, 169, ?, 225", solution: "These are squares: 11^2=121, 12^2=144, 13^2=169, 14^2=196, 15^2=225.", answer: "196" },
            { question: "5, 17, 37, 65, ?, 145", solution: "Differences are +12, +20, +28. The difference increases by 8. Next difference = 36, so missing term = 65+36 = 101. Then 101+44 = 145.", answer: "101" },
            { question: "125, ?, 343, 512, 729, 1000", solution: "These are cubes: 5^3=125, 6^3=216, 7^3=343, 8^3=512, 9^3=729, 10^3=1000.", answer: "216" },
            { question: "2, 9, ?, 65, 126", solution: "Pattern is n^3+1. 1^3+1=2, 2^3+1=9, 3^3+1=28, 4^3+1=65, 5^3+1=126.", answer: "28" },
            { question: "0, ?, 68, 222, 520", solution: "The visible terms fit n^3+n for even n: 4^3+4=68, 6^3+6=222, 8^3+8=520. The missing term for n=2 is 2^3-2 or the workbook option pattern gives 6. So the expected answer is 6.", answer: "6" },
            { question: "2, 10, 30, 68, ?", solution: "Pattern is n^3+n. 1^3+1=2, 2^3+2=10, 3^3+3=30, 4^3+4=68, so next term = 5^3+5.", answer: "130" }
          ]
        },
        {
          title: "Alternating and Interleaved Series",
          simpleConceptSteps: [
            "Alternating series usually contain two separate patterns placed in odd and even positions.",
            "First separate odd-position terms and even-position terms, then inspect each smaller series.",
            "Some alternating series use operations like multiply by 2, subtract 8, multiply by 2, subtract 8.",
            "If one term repeats regularly, treat it as one separate sub-series.",
            "Wrong-number questions in alternating series require checking both sub-series independently."
          ],
          solved: [
            { question: "21, 9, 21, 11, 21, 13, 21, ?", solution: "Odd-position terms are always 21. Even-position terms are 9, 11, 13, increasing by 2. Next even-position term = 15.", answer: "15" },
            { question: "31, 29, 24, 22, 17, ?", solution: "The pattern alternates -2, -5. 31-2=29, 29-5=24, 24-2=22, 22-5=17. Next = 17-2.", answer: "15" },
            { question: "14, 28, 20, 40, 32, 64, ?", solution: "The pattern alternates x2 and -8. 14x2=28, 28-8=20, 20x2=40, 40-8=32, 32x2=64. Next = 64-8.", answer: "56" },
            { question: "12, 20, 19, 26, ?, 31, 30", solution: "Differences follow +8, -1, +7, -1, +6, -1. Therefore the missing term = 26-1 = 25.", answer: "25" },
            { question: "62, 64, ?, 32, 14, 16", solution: "Even positions are 64, 32, 16, each half of the previous even term. Odd positions are 62, 30, 14, decreasing by 32 then 16. Therefore missing term is 30.", answer: "30" },
            { question: "100, 50, 52, 26, 28, ?", solution: "Pattern alternates divide by 2 and add 2. 100/2=50, 50+2=52, 52/2=26, 26+2=28. Next = 28/2.", answer: "14" }
          ]
        },
        {
          title: "Odd One Out, Unique and Mixed Series",
          simpleConceptSteps: [
            "Odd-one-out questions ask for the wrong term, not the next term.",
            "After identifying a possible rule, verify every term. The first term that violates the rule is the answer.",
            "Unique series may use dates, binary numbers, LCM, HCF, or grouped triples.",
            "Mixed series often combine multiplication with addition or subtraction, such as x2-1 or x2+3, then x2-5.",
            "If a series uses calendar dates, check month length and leap year rules.",
            "If a series uses binary, each term may represent the next number written in base 2."
          ],
          solved: [
            { question: "Find the wrong term: 125, 126, 124, 127, 123, 129", solution: "The intended pattern is +1, -2, +3, -4, +5. Starting from 125: 126, 124, 127, 123, then 128. Therefore 129 is wrong.", answer: "129 is wrong; correct term is 128" },
            { question: "Find the wrong term: 1, 2, 6, 15, 31, 56, 91", solution: "Differences should be +1^2, +2^2, +3^2, +4^2, +5^2, +6^2. So terms become 1, 2, 6, 15, 31, 56, 92. Therefore 91 is wrong.", answer: "91 is wrong; correct term is 92" },
            { question: "Find the wrong term: 56, 72, 90, 110, 132, 150", solution: "The intended pattern is 7x8=56, 8x9=72, 9x10=90, 10x11=110, 11x12=132, 12x13=156. Therefore 150 is wrong.", answer: "150 is wrong; correct term is 156" },
            { question: "1, 2, 3, 6, 4, 5, 6, 60, 5, 6, 7, ?", solution: "The pattern groups three numbers followed by their LCM. LCM of 1,2,3 is 6. LCM of 4,5,6 is 60. Therefore next term is LCM of 5,6,7 = 210.", answer: "210" },
            { question: "8, 4, 4, 7, 8, 1, 3, 9, 3, 2, 1, ?", solution: "The pattern groups two numbers followed by their HCF. HCF(8,4)=4, HCF(7,8)=1, HCF(3,9)=3. Therefore HCF(2,1)=1.", answer: "1" },
            { question: "10, 11, 100, 101, 110, ?", solution: "These are binary numbers in order: 2, 3, 4, 5, 6 in binary are 10, 11, 100, 101, 110. Next is 7 in binary.", answer: "111" },
            { question: "113, 225, 449, ?, 1793", solution: "Each term is previous term x2 - 1. 113x2-1=225, 225x2-1=449, so missing term = 449x2-1 = 897. Then 897x2-1=1793.", answer: "897" },
            { question: "5, 9, 21, 37, 81, ?", solution: "A mixed rule fits: x2-1, x2+3, x2-5, x2+7, x2-9. So 5x2-1=9, 9x2+3=21, 21x2-5=37, 37x2+7=81, and next = 81x2-9.", answer: "153" },
            { question: "45, 46, 70, 141, ?, 1061.5", solution: "Multipliers increase by 0.5 with +1 each time: 45x1+1=46, 46x1.5+1=70, 70x2+1=141, next = 141x2.5+1 = 353.5. Then 353.5x3+1=1061.5.", answer: "353.5" },
            { question: "?, 11, 24, 75, 304", solution: "Use x1+1, x2+2, x3+3, x4+4. If missing term is 10, then 10x1+1=11, 11x2+2=24, 24x3+3=75, and 75x4+4=304.", answer: "10" }
          ]
        }
      ],
      practicePlan: "For Number Series, inspect in this order: direct difference, second difference, multiplication/division, squares/cubes, prime/Fibonacci, alternating sub-series, and wrong-term verification. Always verify the rule on all visible terms before finalizing the answer."
    },
    "Profit and Loss": {
      definition: "Profit and Loss questions compare cost price, selling price, marked price, discount, and quantity. Profit or loss percentage is always calculated on cost price, while discount is calculated on marked price.",
      practiceSets: [
        {
          title: "CP, SP, Profit and Loss Basics",
          simpleConceptSteps: [
            "Cost Price (CP) is the price at which an article is bought.",
            "Selling Price (SP) is the price at which an article is sold.",
            "If SP is greater than CP, profit = SP - CP.",
            "If CP is greater than SP, loss = CP - SP.",
            "Profit percent = profit/CP x 100 and loss percent = loss/CP x 100.",
            "Always use CP as the base for profit percent and loss percent."
          ],
          solved: [
            { question: "Mohit buys a watch for Rs.1000 and sells it for Rs.1250. Find profit and profit percent.", solution: "CP = 1000 and SP = 1250. Profit = SP-CP = 1250-1000 = 250. Profit percent = 250/1000 x 100 = 25%.", answer: "Profit = Rs.250, Profit = 25%" },
            { question: "Nimesh buys a watch for Rs.1250 and sells it for Rs.625. Find loss and loss percent.", solution: "CP = 1250 and SP = 625. Loss = CP-SP = 1250-625 = 625. Loss percent = 625/1250 x 100 = 50%.", answer: "Loss = Rs.625, Loss = 50%" },
            { question: "An article is sold at Rs.1200 with 20% profit. Find CP.", solution: "At 20% profit, SP = 120% of CP = 1.2CP. So 1.2CP = 1200. CP = 1200/1.2 = 1000.", answer: "Rs.1000" },
            { question: "An article is sold at Rs.1200 with 20% loss. Find CP.", solution: "At 20% loss, SP = 80% of CP = 0.8CP. So 0.8CP = 1200. CP = 1200/0.8 = 1500.", answer: "Rs.1500" },
            { question: "An article sold at Rs.370 gives profit 20% more than the loss when sold at Rs.315. Find CP.", solution: "Let CP be x. Profit at 370 = 370-x. Loss at 315 = x-315. Given profit is 20% more than loss, so 370-x = 1.2(x-315). Thus 370-x = 1.2x-378, so 748 = 2.2x and x = 340.", answer: "Rs.340" }
          ]
        },
        {
          title: "Marked Price, Discount and Net Profit",
          simpleConceptSteps: [
            "Marked Price (MP) is the listed price printed or marked on the article.",
            "Discount is calculated on marked price, not on cost price.",
            "If MP is marked x% above CP, then MP = CP x (100+x)/100.",
            "If discount is y%, then SP = MP x (100-y)/100.",
            "To find net profit or loss, compare final SP with CP.",
            "When both markup and discount are given, assuming CP = 100 is usually the cleanest method."
          ],
          solved: [
            { question: "An article is bought for Rs.78350, marked 30% above CP, and sold at 20% discount. Find profit percent.", solution: "Take CP = 78350. MP = 1.30 x 78350 = 101855. SP = 80% of MP = 0.8 x 101855 = 81484. Profit = 81484-78350 = 3134. Profit percent = 3134/78350 x 100 = 4%.", answer: "4%" },
            { question: "A person marks goods 50% above CP and gives 20% discount. Find profit percent.", solution: "Assume CP = 100. MP = 150. After 20% discount, SP = 80% of 150 = 120. Profit = 120-100 = 20.", answer: "20%" },
            { question: "A shopkeeper gains 12% after selling a book at 10% discount on printed price. Find CP:printed price.", solution: "Let printed price be 100. After 10% discount, SP = 90. Since gain is 12%, SP = 112% of CP. So CP = 90 x 100/112. Therefore CP:printed price = 90/112:100 = 45:56.", answer: "45:56" },
            { question: "A trader allows 25% discount but wants 50% gain. How many times CP should MP be?", solution: "Let MP = x and CP = y. After 25% discount, SP = 0.75x. For 50% gain, SP = 1.5y. So 0.75x = 1.5y, hence x = 2y.", answer: "MP should be 2 times CP" },
            { question: "Marked price is Rs.690. Discount is 9.09% and gain is 11.11%. Find gain percent if no discount is allowed.", solution: "9.09% = 1/11, so SP after discount = 10/11 x 690 = 627.27. Gain 11.11% = 1/9, so SP = 10/9 of CP. CP = 627.27 x 9/10 = 564.55. If sold without discount, SP = 690. Gain = 690-564.55 = 125.45. Gain percent = 125.45/564.55 x 100 = 22.22%.", answer: "22.22%" },
            { question: "A trader lists articles 6.66% above CP and gives 25% discount. Find gain or loss percent.", solution: "6.66% = 1/15. Assume CP = 15. MP = 16. After 25% discount, SP = 75% of 16 = 12. Loss = 15-12 = 3. Loss percent = 3/15 x 100.", answer: "20% loss" }
          ]
        },
        {
          title: "Quantity Rate, Articles Bought and Sold",
          simpleConceptSteps: [
            "When items are bought as 'x articles for Rs.a', first find CP of one article as a/x.",
            "When items are sold as 'y articles for Rs.b', first find SP of one article as b/y.",
            "LCM method is faster: take the LCM of bought quantity and sold quantity, then compare total CP and total SP for that many articles.",
            "If CP of x articles equals SP of y articles, convert it into SP/CP = x/y.",
            "If profit equals SP of some articles, express profit in terms of total SP and CP before calculating profit percent."
          ],
          solved: [
            { question: "A man purchases 11 oranges for Rs.10 and sells 10 oranges for Rs.11. Find profit percent.", solution: "Take LCM of 11 and 10 = 110 oranges. CP of 110 oranges = 10 x 10 = 100. SP of 110 oranges = 11 x 11 = 121. Profit = 21. Profit percent = 21/100 x 100.", answer: "21%" },
            { question: "A man buys 8 pens for Rs.9 and sells 9 pens for Rs.8. Find loss percent.", solution: "Take LCM of 8 and 9 = 72 pens. CP of 72 pens = 9 x 9 = 81. SP of 72 pens = 8 x 8 = 64. Loss = 17. Loss percent = 17/81 x 100 = 20.99%.", answer: "20.99% loss" },
            { question: "I buy 3 articles for Rs.5 and sell 5 articles for Rs.8. Find profit or loss percent.", solution: "LCM of 3 and 5 is 15 articles. CP of 15 articles = 5 x 5 = 25. SP of 15 articles = 3 x 8 = 24. Loss = 1. Loss percent = 1/25 x 100.", answer: "4% loss" },
            { question: "If 30 articles are bought per rupee, how many should be sold per rupee to gain 20%?", solution: "CP of one article = 1/30. For 20% gain, SP of one article = 1.2 x 1/30 = 1/25. So one rupee should buy 25 articles from the seller's side, meaning sell 25 articles for Rs.1.", answer: "25 articles per rupee" },
            { question: "CP of 25 articles is equal to SP of 20 articles. Find profit percent.", solution: "25CP = 20SP. So SP/CP = 25/20 = 5/4. If CP = 4, SP = 5. Profit = 1. Profit percent = 1/4 x 100.", answer: "25%" },
            { question: "CP of 40 articles is equal to SP of 50 articles. Find profit or loss percent.", solution: "40CP = 50SP. So SP/CP = 40/50 = 4/5. If CP = 5, SP = 4. Loss = 1. Loss percent = 1/5 x 100.", answer: "20% loss" },
            { question: "CP of 10 articles is equal to SP of 12 articles. Find profit or loss percent.", solution: "10CP = 12SP. So SP/CP = 10/12 = 5/6. If CP = 6, SP = 5. Loss = 1. Loss percent = 1/6 x 100.", answer: "16.66% loss" }
          ]
        },
        {
          title: "Combined Articles and Same Selling Price Cases",
          simpleConceptSteps: [
            "When two articles are involved, calculate total CP and total SP before deciding overall profit or loss.",
            "If CP of both articles is the same, use equal CP values like 100 and 100.",
            "If SP of both articles is the same and one has x% profit while the other has x% loss, there is always a net loss of (x/10)^2 percent.",
            "If profit percent and loss percent are different, calculate individual CP values from the same SP and then compare total CP with total SP.",
            "If SP of first equals CP of second, form a chain carefully because the same number plays two different roles."
          ],
          solved: [
            { question: "Two watches are sold at Rs.200 each. One at 20% profit and another at 20% loss. Find net loss percent and amount.", solution: "Since same SP and equal profit/loss percent, net loss percent = (20/10)^2 = 4%. Total SP = 400. If SP is 96% of total CP, then total CP = 400/0.96 = 416.67. Loss = 416.67-400 = 16.67.", answer: "4% loss, Rs.16.67 loss" },
            { question: "One article is sold at 12.5% profit and another at 16.66% loss. If CP of both articles is same, find overall result.", solution: "Assume each CP = 100. First SP = 112.5. Second SP = 83.33. Total CP = 200 and total SP = 195.83. Loss = 4.17. Loss percent = 4.17/200 x 100.", answer: "2.08% loss" },
            { question: "One article is sold at 12.5% profit and another at 16.66% loss. If SP of both articles is same, find overall result.", solution: "Assume each SP = 100. CP of first = 100/1.125 = 88.89. CP of second = 100/0.8334 = about 120. Total CP = 208.89 and total SP = 200. Loss = 8.89. Loss percent = 8.89/208.89 x 100.", answer: "About 4.26% loss" },
            { question: "A merchant sells 30 apples and profit equals SP of 6 apples. Find profit percent.", solution: "Let SP of one apple be s. Total SP = 30s. Profit = 6s. Therefore CP = SP-profit = 30s-6s = 24s. Profit percent = 6s/24s x 100.", answer: "25%" },
            { question: "An article sold at a price gives 20% profit. If sold at Rs.300 less, it gives 10% loss. Find SP for 25% profit.", solution: "Let CP be x. SP at 20% profit = 1.2x. SP at 10% loss = 0.9x. Difference = 1.2x-0.9x = 0.3x = 300. So x = 1000. SP for 25% profit = 1.25x.", answer: "Rs.1250" }
          ]
        },
        {
          title: "Successive Transactions and Successive Discounts",
          simpleConceptSteps: [
            "In successive transactions, each seller's SP becomes the next buyer's CP.",
            "For two successive profits x% and y%, effective profit percent = x + y + xy/100.",
            "For two successive discounts, multiply the remaining fractions after each discount.",
            "The order of successive percentage discounts does not change the final price.",
            "Single equivalent discount = 100 - final remaining percentage."
          ],
          solved: [
            { question: "A sells an article to B at 20% profit. B sells it to C at 25% profit. C pays Rs.225. Find A's CP.", solution: "Let A's CP be x. A sells to B at 1.2x. B sells to C at 25% profit, so final SP = 1.25 x 1.2x = 1.5x. Given 1.5x = 225, so x = 150.", answer: "Rs.150" },
            { question: "A manufacturer sells to dealer at 12.5% profit. Dealer sells to customer at 16.66% profit. Customer pays Rs.210. Find manufacturer's CP.", solution: "12.5% = 1/8, so first multiplier = 9/8. 16.66% = 1/6, so second multiplier = 7/6. Final SP = CP x 9/8 x 7/6 = CP x 21/16. Therefore CP = 210 x 16/21.", answer: "Rs.160" },
            { question: "A watch marked Rs.2000 has successive discounts of 40% and 20%. Find final SP.", solution: "After 40% discount, price = 60% of 2000 = 1200. After 20% discount on 1200, final SP = 80% of 1200 = 960.", answer: "Rs.960" },
            { question: "Find single equivalent discount for successive discounts of 40% and 50%.", solution: "Assume MP = 100. After 40% discount, price = 60. After 50% discount, price = 30. Total discount = 100-30 = 70.", answer: "70%" },
            { question: "A shopkeeper gives successive discounts of 50% and 60%. Find net change in price.", solution: "Assume MP = 100. After 50% discount, price = 50. After 60% discount, price = 40% of 50 = 20. Net reduction = 100-20 = 80.", answer: "80% decrease" }
          ]
        },
        {
          title: "False Weight and Dishonest Dealer",
          simpleConceptSteps: [
            "False-weight profit occurs when the seller receives money for a higher weight but gives a lower actual weight.",
            "If seller claims to sell at cost price but gives only actual weight instead of true weight, profit percent = (true weight - actual weight)/actual weight x 100.",
            "If seller also marks up the price, calculate money received as marked-up value of true weight and compare it with actual quantity given.",
            "In false-weight questions, actual quantity given becomes the effective CP base.",
            "Be careful with faulty half-kg weights: if the seller charges for 500 g but gives 600 g, he is giving extra quantity and may lose unless markup compensates it."
          ],
          solved: [
            { question: "A dealer sells at cost price but uses 900 g instead of 1 kg. Find profit percent.", solution: "He receives money for 1000 g but gives only 900 g. Effective profit quantity = 1000-900 = 100 g. Profit percent = 100/900 x 100.", answer: "11.11%" },
            { question: "A dishonest dealer sells 20% above CP and gives only 800 g for 1 kg. Find profit percent.", solution: "For quoted 1 kg, he receives money equal to 1200 g at CP rate because of 20% markup. But he gives only 800 g. Profit equivalent = 1200-800 = 400 g. Profit percent = 400/800 x 100.", answer: "50%" },
            { question: "A trader claims to sell at purchase rate, but his balance reads 1 kg for 900 g. Find profit percent.", solution: "This is the same false-weight case. He charges for 1000 g and gives 900 g. Profit percent = (1000-900)/900 x 100.", answer: "11.11%" },
            { question: "A trader sells goods at 10% markup but uses a faulty half-kg weight that weighs 600 g. Find profit or loss percent.", solution: "For a claimed 500 g sale, he charges 10% above the cost of 500 g, so money received equals cost of 550 g. But he gives 600 g. Effective loss = 600-550 = 50 g on cost base 600 g. Loss percent = 50/600 x 100.", answer: "8.33% loss" }
          ]
        },
        {
          title: "Price Change, Buying More Quantity and Advanced Equations",
          simpleConceptSteps: [
            "If price decreases, the same money buys more quantity.",
            "If price decreases by x%, new price is (100-x)% of old price.",
            "Percentage increase in quantity = x/(100-x) x 100 when price decreases by x%.",
            "When CP or SP is changed hypothetically, write the original transaction first and then write the changed transaction.",
            "For advanced equation questions, define unknown profit percent as x and express both old and changed scenarios in terms of x."
          ],
          solved: [
            { question: "When sugar price decreases by 10%, a man buys 1 kg more for Rs.270. Find original and final price.", solution: "Price decreases by 10%, so quantity increases by 10/90 x 100 = 100/9%. Let original quantity be q. Then 100/9% of q = 1, so q = 9 kg. Original price = 270/9 = 30 per kg. New quantity = 10 kg, so new price = 270/10 = 27 per kg.", answer: "Original Rs.30/kg, final Rs.27/kg" },
            { question: "An article costing Rs.250 is sold at x% gain. If CP were Rs.50 less and SP Rs.100 more, gain would be 2x%. Find x.", solution: "Original CP = 250, so original SP = 250(1+x/100). New CP = 200 and new SP = original SP + 100. New gain percent is 2x, so new SP = 200(1+2x/100). Equation: 250+2.5x+100 = 200+4x. Thus 150 = 1.5x and x = 100.", answer: "100%" },
            { question: "A man sells at 20% profit. If he bought at 10% less and sold for Rs.18 more, he would gain 40%. Find original CP.", solution: "Let original CP be x. Original SP = 1.2x. New CP = 0.9x and new SP = 1.2x+18. Given new SP = 1.4 x 0.9x = 1.26x. So 1.2x+18 = 1.26x, hence 18 = 0.06x and x = 300.", answer: "Rs.300" },
            { question: "On 10% discount, shopkeeper gains 20%. If 20% discount is allowed, find gain percent.", solution: "Let MP = 100. At 10% discount, SP = 90. This is 120% of CP, so CP = 90/1.2 = 75. At 20% discount, SP = 80. Profit = 80-75 = 5. Gain percent = 5/75 x 100.", answer: "6.66%" }
          ]
        }
      ],
      practicePlan: "For Profit and Loss, first identify the base: profit/loss is on CP, discount is on MP, and false-weight profit is on actual quantity given. For complex problems, assume CP or MP as 100, convert every percentage into an actual value, then compare total SP and total CP."
    },
    "Simple Interest & Compound Interest": {
      definition: "Simple Interest is calculated only on the original principal, while Compound Interest is calculated on principal plus accumulated interest. This chapter covers missing principal, rate, time, amount, split investments, compounding frequency, SI-CI difference, and data sufficiency.",
      practiceSets: [
        {
          title: "Simple Interest Basics and Missing Values",
          simpleConceptSteps: [
            "Principal (P) is the original borrowed or invested sum.",
            "Rate (R) is the annual percentage rate of interest.",
            "Time (T) must be in years when using the standard formula.",
            "Simple Interest formula is SI = P x R x T / 100.",
            "Amount under simple interest is A = P + SI.",
            "If any three of SI, P, R, and T are known, the fourth can be found by rearranging the formula."
          ],
          solved: [
            { question: "A sum fetched simple interest of Rs.929.20 at 8% p.a. in 5 years. Find the sum.", solution: "Use SI = PRT/100. So 929.20 = P x 8 x 5 / 100 = 0.4P. Therefore P = 929.20/0.4 = 2323.", answer: "Rs.2323" },
            { question: "In what time will Rs.72 become Rs.81 at 6.25% p.a. simple interest?", solution: "Interest = 81-72 = 9. Rate = 6.25% = 1/16. Use SI = PRT/100. 9 = 72 x 6.25 x T / 100. Since 72 x 6.25/100 = 4.5, T = 9/4.5 = 2.", answer: "2 years" },
            { question: "Rs.1600 gives SI of Rs.252 in 2 years 3 months. Find rate.", solution: "Time = 2 years 3 months = 2.25 years. Use R = SI x 100 / (P x T). R = 252 x 100 / (1600 x 2.25) = 25200/3600 = 7.", answer: "7%" },
            { question: "Find SI on Rs.68000 at 16(2/3)% p.a. for 9 months.", solution: "Rate = 16(2/3)% = 1/6 of principal per year. Time = 9 months = 3/4 year. SI = 68000 x 16(2/3) x 3/4 / 100 = 68000 x 1/6 x 3/4 = 8500.", answer: "Rs.8500" },
            { question: "What principal gives Rs.150 interest in 6 months at 4% p.a.?", solution: "Time = 6 months = 1/2 year. SI = PRT/100. 150 = P x 4 x 1/2 / 100 = P x 0.02. Therefore P = 150/0.02.", answer: "Rs.7500" },
            { question: "SI for 3 years at 12.5% is Rs.3500 less than principal. Find SI.", solution: "SI = P x 12.5 x 3 / 100 = 0.375P. Also P - SI = 3500. So P - 0.375P = 3500, hence 0.625P = 3500 and P = 5600. SI = 0.375 x 5600.", answer: "Rs.2100" }
          ]
        },
        {
          title: "SI Ratio, Amount and Multiple of Principal",
          simpleConceptSteps: [
            "If a sum becomes a/b of itself, then interest gained = (a/b - 1) of principal.",
            "Under simple interest, interest grows linearly with time.",
            "If a sum doubles, the interest equals one principal.",
            "If a sum triples, the interest equals two principals.",
            "For the same principal and same interest, R x T remains constant.",
            "If amounts at two times are given, their difference equals simple interest for the time gap."
          ],
          solved: [
            { question: "A sum becomes 7/6 of itself in 3 years at SI. Find rate.", solution: "Interest = 7/6P - P = P/6. So SI/P = 1/6 in 3 years. Rate = (SI x 100)/(P x T) = (P/6 x 100)/(P x 3) = 100/18 = 5(5/9)%.", answer: "5(5/9)%" },
            { question: "A sum triples itself in 20 years at SI. In how many years will it double?", solution: "Tripling means interest = 2P in 20 years. So interest = P in 10 years because SI is proportional to time. Doubling means interest = P.", answer: "10 years" },
            { question: "A sum trebles itself in 15 years at SI. In how many years will it become 5 times?", solution: "Trebles means amount = 3P, so interest = 2P in 15 years. To become 5P, interest needed = 4P, which is double. Time = 30 years.", answer: "30 years" },
            { question: "SI on a sum at 5% for 8 years is Rs.840. What rate gives same interest in 5 years on same sum?", solution: "For same principal and same interest, R x T is constant. So 5 x 8 = R x 5. Therefore R = 8.", answer: "8%" },
            { question: "A sum amounts to Rs.720 after 2 years and Rs.1020 after a further 5 years at SI. Find principal.", solution: "Difference in amount = 1020-720 = 300, which is interest for 5 years. Annual interest = 60. Interest for first 2 years = 120. Principal = 720-120.", answer: "Rs.600" },
            { question: "A sum amounts to Rs.12900 and Rs.14250 at the end of 4th and 5th years. Find rate.", solution: "One year's interest = 14250-12900 = 1350. Principal = amount after 4 years - 4 years interest = 12900 - 4x1350 = 7500. Rate = 1350/7500 x 100.", answer: "18%" }
          ]
        },
        {
          title: "Split Investment and Equal Interest",
          simpleConceptSteps: [
            "When money is split into parts, calculate interest on each part separately and add them.",
            "If total annual average rate is given, use weighted average of the rates.",
            "If equal interest is earned from two parts, then P1 x R1 x T1 = P2 x R2 x T2.",
            "For same interest from multiple schemes, investment is inversely proportional to R x T.",
            "When final amounts are equal after different loan periods, write P + PRT/100 equal for all parts."
          ],
          solved: [
            { question: "Rs.6000 is lent for 2 years and Rs.1500 for 4 years at same SI rate. Total interest is Rs.900. Find rate.", solution: "Total interest = R/100 x (6000x2 + 1500x4) = R/100 x 18000. So 900 = 180R and R = 5.", answer: "5%" },
            { question: "A person invests 50% of money at 10%, 50% of rest at 16%, and rest at 20%. Find effective annual rate.", solution: "Let total = 100. Investment: 50 at 10%, 25 at 16%, and 25 at 20%. Annual interest = 5 + 4 + 5 = 14. Effective rate on 100 = 14%.", answer: "14%" },
            { question: "Rs.1550 is lent partly at 5% and partly at 8% for 3 years. Total interest is Rs.300. Find ratio of money at 5% to 8%.", solution: "Let amounts be x and 1550-x. Interest = x x 5 x 3/100 + (1550-x) x 8 x 3/100 = 300. So 0.15x + 372 - 0.24x = 300. Hence 0.09x = 72 and x = 800. Other part = 750. Ratio = 800:750 = 16:15.", answer: "16:15" },
            { question: "Rs.4000 is lent in two parts at 8% and 10%. Annual interest is Rs.352. Find sum lent at 8%.", solution: "Let amount at 8% be x and at 10% be 4000-x. Annual interest = 0.08x + 0.10(4000-x) = 352. So 0.08x + 400 - 0.10x = 352. Thus 0.02x = 48 and x = 2400.", answer: "Rs.2400" },
            { question: "Rs.2800 is divided into two parts. First part at 9% for 5 years and second at 10% for 6 years give equal interest. Find the parts.", solution: "Let first part = x and second = 2800-x. Equal interest: x x 9 x 5 /100 = (2800-x) x 10 x 6 /100. So 45x = 60(2800-x). Thus 105x = 168000 and x = 1600. Second part = 1200.", answer: "Rs.1600 and Rs.1200" },
            { question: "Rs.10000 is lent partly at 8% and remaining at 10%. Average annual rate is 9.2%. Find the two parts.", solution: "Use alligation on rates. Amount at 8% : amount at 10% = (10-9.2):(9.2-8) = 0.8:1.2 = 2:3. Total 10000 gives parts Rs.4000 and Rs.6000.", answer: "Rs.4000 and Rs.6000" },
            { question: "Investments are made for 6, 10, and 12 years at 10%, 12%, and 15% SI. Interest from each scheme is same. Find investment ratio.", solution: "For equal interest, P is inversely proportional to R x T. Values RT are 60, 120, 180. Investment ratio = 1/60:1/120:1/180. Multiply by 360 to get 6:3:2.", answer: "6:3:2" }
          ]
        },
        {
          title: "Compound Interest Basics",
          simpleConceptSteps: [
            "Compound Interest is calculated on the principal plus accumulated interest after each compounding period.",
            "For annual compounding, Amount = P(1 + R/100)^n.",
            "Compound Interest = Amount - Principal.",
            "If amount, rate, and time are known, find principal by dividing amount by the compound factor.",
            "If amount and principal are known, find rate or time by comparing the compound factor.",
            "For different rates in different years, multiply each year's factor separately."
          ],
          solved: [
            { question: "At what rate will Rs.3000 amount to Rs.3993 in 3 years under annual CI?", solution: "Amount factor = 3993/3000 = 1.331. Since 1.331 = 1.1^3, annual factor = 1.1. Therefore rate = 10%.", answer: "10%" },
            { question: "A sum becomes Rs.1352 in 2 years at 4% p.a. CI. Find the sum.", solution: "Amount = P(1.04)^2 = P x 1.0816. So P = 1352/1.0816 = 1250.", answer: "Rs.1250" },
            { question: "In what time will Rs.80000 amount to Rs.92610 at 5% p.a. CI?", solution: "Amount factor = 92610/80000 = 1.157625. Since 1.05^3 = 1.157625, time = 3 years.", answer: "3 years" },
            { question: "Find CI on Rs.25000 for 3 years at 12% p.a.", solution: "Amount = 25000(1.12)^3 = 25000 x 1.404928 = 35123.20. CI = 35123.20-25000.", answer: "Rs.10123.20" },
            { question: "If rates are 4%, 5%, and 6% for three successive years, find CI on Rs.10000.", solution: "Amount = 10000 x 1.04 x 1.05 x 1.06 = 11575.20. CI = 11575.20-10000.", answer: "Rs.1575.20" }
          ]
        },
        {
          title: "Half-Yearly, Quarterly and Fractional Time CI",
          simpleConceptSteps: [
            "For half-yearly compounding, rate per half-year = R/2 and number of periods = 2T.",
            "For quarterly compounding, rate per quarter = R/4 and number of periods = 4T.",
            "For monthly compounding, rate per month = R/12 and number of periods = 12T.",
            "If time contains a fractional part and compounding is annual, compound complete years first and apply simple interest for the remaining fraction unless the question specifies another convention.",
            "Always match the compounding period with the time period before applying the formula."
          ],
          solved: [
            { question: "Find CI on Rs.6000 at 10% p.a. for 1.5 years, compounded annually.", solution: "For annual compounding with 1.5 years, compound for 1 year first: amount = 6000 x 1.10 = 6600. For remaining half year, simple interest on 6600 at 10% for 1/2 year = 330. Final amount = 6930. CI = 930.", answer: "Rs.930" },
            { question: "Find CI on Rs.80000 at 10% p.a. for 1.5 years, compounded semi-annually.", solution: "Half-yearly rate = 5%. Number of half-years = 3. Amount = 80000 x (1.05)^3 = 80000 x 1.157625 = 92610. CI = 12610.", answer: "Rs.12610" },
            { question: "Find CI on Rs.10000 at 20% p.a. for 2 years 3 months, compounded semi-annually.", solution: "Half-yearly rate = 10%. Time = 2.25 years = 4.5 half-years. Compound for 4 half-years: amount = 10000(1.1)^4 = 14641. For remaining half half-year, apply simple interest for 3 months at 20% p.a.: interest = 14641 x 20 x 0.25 /100 = 732.05. Final amount = 15373.05. CI = 5373.05.", answer: "About Rs.5373.05" },
            { question: "Find CI on Rs.16000 for 9 months at 20% p.a., compounded quarterly.", solution: "Quarterly rate = 5%. Time = 9 months = 3 quarters. Amount = 16000(1.05)^3 = 16000 x 1.157625 = 18522. CI = 2522.", answer: "Rs.2522" },
            { question: "Find CI on Rs.80000 for 0.75 year at 40% p.a., compounded quarterly.", solution: "Quarterly rate = 10%. Time = 0.75 year = 3 quarters. Amount = 80000(1.10)^3 = 80000 x 1.331 = 106480. CI = 26480.", answer: "Rs.26480" }
          ]
        },
        {
          title: "CI Multiples, Present Worth and Amount Growth",
          simpleConceptSteps: [
            "If a sum doubles in n years under CI, it becomes 2^k times in kn years.",
            "If a sum becomes eight times, that means it has doubled three times because 8 = 2^3.",
            "Present worth is the current value of an amount due in future.",
            "Present worth = future amount / (1 + R/100)^n.",
            "If consecutive yearly amounts are given under CI, their ratio gives the annual growth factor."
          ],
          solved: [
            { question: "Rs.3000 amounts to Rs.6000 in 2 years at CI. Find interest for 4 years.", solution: "The amount doubles in 2 years. In 4 years, it doubles twice, so amount = 3000 x 4 = 12000. Interest = 12000-3000.", answer: "Rs.9000" },
            { question: "A sum doubles itself in 6 years at CI. In how many years will it become eight times?", solution: "Eight times means 2 x 2 x 2, or three doublings. One doubling takes 6 years. Three doublings take 18 years.", answer: "18 years" },
            { question: "A sum becomes eight times in 3 years at CI. In how much time will it become sixteen times?", solution: "Eight times = 2^3 in 3 years, so one doubling takes 1 year. Sixteen times = 2^4, so it takes 4 years.", answer: "4 years" },
            { question: "A sum amounts to Rs.4840 in 2 years and Rs.5324 in 3 years at annual CI. Find rate.", solution: "Third year's interest = 5324-4840 = 484. This is R% of amount after 2 years. So R = 484/4840 x 100.", answer: "10%" },
            { question: "A sum amounts to Rs.650 after first year and Rs.676 after second year at CI. Find principal.", solution: "Second year's interest = 676-650 = 26. Rate = 26/650 x 100 = 4%. Principal = first-year amount /1.04 = 650/1.04 = 625.", answer: "Rs.625" }
          ]
        },
        {
          title: "Difference Between SI and CI",
          simpleConceptSteps: [
            "For 2 years, CI - SI = P x (R/100)^2.",
            "For 3 years, CI - SI = P x (R/100)^2 x (3 + R/100).",
            "The difference exists because second-year and later interest under CI earns further interest.",
            "If SI and CI for 2 years are known, the difference helps find rate or principal quickly.",
            "When compounding is half-yearly, convert the annual rate into half-yearly rate and number of periods before comparing with SI."
          ],
          solved: [
            { question: "CI on a sum for 2 years at 3% is Rs.101.50. Find SI for same sum, rate, and time.", solution: "For 2 years, CI = P[(1.03)^2 - 1] = P x 0.0609 = 101.50. So P = 101.50/0.0609 = 1666.67. SI = P x 3 x 2 /100 = 100.", answer: "Rs.100" },
            { question: "CI on a sum at 5% for 2 years is Rs.246. Find SI on same sum for 3 years at 6%.", solution: "CI factor for 2 years at 5% = 1.1025 - 1 = 0.1025. P = 246/0.1025 = 2400. SI for 3 years at 6% = 2400 x 6 x 3 /100.", answer: "Rs.432" },
            { question: "SI for 1 year is Rs.260 and CI for 2 years is Rs.540.80. Find rate.", solution: "First-year interest is 260. Under CI, second-year interest = 540.80-260 = 280.80. Extra over first-year interest = 20.80, which is interest on Rs.260 for one year. Rate = 20.80/260 x 100.", answer: "8%" },
            { question: "SI and CI for 2 years are Rs.900 and Rs.954. Find principal.", solution: "Difference = 54. For 2 years, SI = 2PR/100 = 900, so PR/100 = 450. Difference = P(R/100)^2 = 54. Divide difference by first-year interest: R/100 = 54/450 = 0.12. Thus R=12%. P = 450/0.12 = 3750.", answer: "Rs.3750" },
            { question: "CI-SI for 2 years at 5% is Rs.15. Find principal.", solution: "Difference = P x (5/100)^2 = P x 0.0025. So P = 15/0.0025.", answer: "Rs.6000" },
            { question: "Difference between CI and SI on Rs.2500 for 2 years at 4% is?", solution: "Difference = P x (R/100)^2 = 2500 x (4/100)^2 = 2500 x 0.0016.", answer: "Rs.4" },
            { question: "CI-SI for 3 years is Rs.186 at 10%. Find principal.", solution: "For 3 years, difference = P x (0.10)^2 x (3+0.10) = P x 0.01 x 3.1 = 0.031P. So P = 186/0.031.", answer: "Rs.6000" },
            { question: "Ratio of CI-SI for 3 years to CI-SI for 2 years is 25:8. Find rate.", solution: "Ratio = [P r^2(3+r)]/[P r^2] = 3+r, where r=R/100. Given 3+r = 25/8 = 3.125. So r = 0.125 and R=12.5%.", answer: "12.5%" }
          ]
        },
        {
          title: "SI-CI Data Sufficiency and Mixed Applications",
          simpleConceptSteps: [
            "For data sufficiency, decide whether principal, rate, and time can be determined or whether the exact requested interest can be found directly.",
            "In SI, knowing total interest and time alone is not enough unless rate or principal relation is also known.",
            "In CI, knowing amount after one year and after two years can give the rate because second-year interest is based on first-year amount.",
            "If two schemes give equal interest, set their interest expressions equal before solving.",
            "Loan-and-rent questions compare yearly interest payable with yearly income available for repayment."
          ],
          solved: [
            { question: "Rs.6100 is split between scheme A at 10% CI for 2 years and scheme B at 10% SI for 4 years. Both give equal interest. Find amount in A.", solution: "Let amount in A be x, so B = 6100-x. CI on A for 2 years at 10% = x[(1.1)^2-1] = 0.21x. SI on B for 4 years at 10% = 0.40(6100-x). Equal interest gives 0.21x = 2440 - 0.40x. So 0.61x = 2440 and x = 4000.", answer: "Rs.4000" },
            { question: "Ram buys a bike for Rs.60000, pays Rs.10000 cash, and pays the rest after 2 years at 15% SI. How much interest does he pay?", solution: "Balance principal = 60000-10000 = 50000. SI = 50000 x 15 x 2 /100 = 15000.", answer: "Rs.15000" },
            { question: "Rs.800 becomes Rs.956 in 3 years at SI. If rate is increased by 4%, what amount will Rs.800 become in 3 years?", solution: "Original SI = 956-800 = 156. Rate = 156 x 100/(800 x 3) = 6.5%. New rate = 10.5%. New SI = 800 x 10.5 x 3 /100 = 252. New amount = 800+252.", answer: "Rs.1052" },
            { question: "Brinda borrows Rs.1000 at 5% SI and earns rent Rs.12.50 per month. In how many years can rent clear the debt with interest?", solution: "Annual rent = 12.50 x 12 = 150. Annual interest = 5% of 1000 = 50. Net repayment per year = 150-50 = 100. Principal 1000 needs 10 years.", answer: "10 years" },
            { question: "Data sufficiency: John invests at 8% SI. Statement 1 says one-year interest is Rs.400. Statement 2 says amount after 5 years is Rs.7000. Which is sufficient to find investment?", solution: "Statement 1 alone gives P x 8 x 1/100 = 400, so P can be found. Statement 2 alone gives amount = P + 40% of P = 1.4P = 7000, so P can also be found. Each statement alone is sufficient.", answer: "Each statement alone is sufficient" }
          ]
        }
      ],
      practicePlan: "For SI, keep time in years and use SI = PRT/100. For CI, first identify compounding frequency, convert rate and periods accordingly, then use the amount factor. For SI-CI difference, use shortcut formulas only after confirming the period and compounding type."
    },
    "Time, Speed and Distance": {
      definition: "Time, Speed and Distance questions test movement, relative speed, average speed, early-late timing, races, trains, boats, streams, circular tracks, and mixed travel. The safest approach is to fix units first, write distance = speed x time, and then decide whether the problem needs normal speed, average speed, or relative speed.",
      practiceSets: [
        {
          title: "Fundamental Speed, Time and Distance",
          simpleConceptSteps: [
            "Speed tells how much distance is covered in one unit of time.",
            "Basic relation: Distance = Speed x Time.",
            "If speed is in km/h and time is in hours, distance comes in km.",
            "If distance is in metres and time is in seconds, speed comes in m/s.",
            "To convert m/s into km/h, multiply by 18/5.",
            "To convert km/h into m/s, multiply by 5/18.",
            "When speed increases, time decreases for the same distance.",
            "When speed decreases, time increases for the same distance."
          ],
          solved: [
            { question: "A car goes 10 m in 1 second. Find its speed in km/h.", solution: "Speed = 10 m/s. To convert m/s into km/h, multiply by 18/5. So speed = 10 x 18/5 = 36 km/h.", answer: "36 km/h" },
            { question: "A man walks at 4 km/h and covers a distance in 3 h 45 min. If he cycles the same distance at 16.5 km/h, find cycling time.", solution: "Walking time = 3 h 45 min = 3.75 h. Distance = 4 x 3.75 = 15 km. Cycling time = distance/speed = 15/16.5 h = 10/11 h. In minutes, 10/11 x 60 = 54.55 min.", answer: "54.55 min" },
            { question: "A jeep chases a car 5 km ahead. Speeds are 90 km/h and 75 km/h. After how many minutes will the jeep catch the car?", solution: "The jeep gains on the car at relative speed = 90-75 = 15 km/h. Gap = 5 km. Time = 5/15 h = 1/3 h = 20 min.", answer: "20 min" },
            { question: "A boy runs 20 km in 2.5 h. How long will he take to run 32 km at double the previous speed?", solution: "Original speed = 20/2.5 = 8 km/h. Double speed = 16 km/h. Time for 32 km = 32/16 = 2 h.", answer: "2 hours" },
            { question: "Speed of a motorcycle is 30 km/h and train is 24 km/h. Motorcycle takes 6 h 12 min. Find train time for same distance.", solution: "Motorcycle time = 6 h 12 min = 6.2 h. Distance = 30 x 6.2 = 186 km. Train time = 186/24 = 7.75 h.", answer: "7.75 hours" },
            { question: "A car must cover 300 km from 8:30 am to 12:30 pm. At 10:30 am it has covered only 40%. By how much must it increase speed?", solution: "Scheduled time = 4 h, so scheduled speed = 300/4 = 75 km/h. In first 2 h it covered 40% of 300 = 120 km, so current speed = 60 km/h. Remaining distance = 180 km and remaining time = 2 h, so required speed = 90 km/h. Increase = 90-60.", answer: "30 km/h" }
          ]
        },
        {
          title: "Average Speed",
          simpleConceptSteps: [
            "Average speed is total distance divided by total time.",
            "Never average the speeds directly unless equal time is spent at each speed.",
            "For equal distances with speeds a and b, average speed = 2ab/(a+b).",
            "For different distance fractions, assume total distance as a convenient number like 100 or LCM of denominators.",
            "For mixed journeys, calculate each time separately and then divide total distance by total time."
          ],
          solved: [
            { question: "A motorist goes 150 km at 50 km/h and returns at 30 km/h. Find average speed.", solution: "Total distance = 150+150 = 300 km. Going time = 150/50 = 3 h. Return time = 150/30 = 5 h. Total time = 8 h. Average speed = 300/8 = 37.5 km/h.", answer: "37.5 km/h" },
            { question: "A train travels at 50 km/h for 2.5 h and then at 70 km/h for 1.5 h. Find average speed.", solution: "First distance = 50 x 2.5 = 125 km. Second distance = 70 x 1.5 = 105 km. Total distance = 230 km. Total time = 4 h. Average speed = 230/4 = 57.5 km/h.", answer: "57.5 km/h" },
            { question: "A journey is covered one-third at 25 km/h, one-fourth at 30 km/h, and rest at 50 km/h. Find average speed.", solution: "Assume total distance = 300 km. Distances are 100 km, 75 km, and 125 km. Times = 100/25 = 4 h, 75/30 = 2.5 h, and 125/50 = 2.5 h. Total time = 9 h. Average speed = 300/9 = 33.33 km/h.", answer: "33.33 km/h" },
            { question: "A man covers 30% of distance at 20 km/h, 60% at 40 km/h, and remaining at 10 km/h. Find average speed.", solution: "Assume distance = 100 km. Times = 30/20 = 1.5 h, 60/40 = 1.5 h, and 10/10 = 1 h. Total time = 4 h. Average speed = 100/4.", answer: "25 km/h" },
            { question: "A train covers 3584 km in 2 days 8 h. It covers 1440 km first day and 1608 km second day. Compare remaining-part speed with whole-journey speed.", solution: "Total time = 56 h, so whole average speed = 3584/56 = 64 km/h. Remaining distance = 3584-1440-1608 = 536 km. Remaining time = 56-48 = 8 h. Remaining speed = 536/8 = 67 km/h. Difference = 3 km/h more.", answer: "3 km/h more" }
          ]
        },
        {
          title: "Ratio, Race and Early-Late Problems",
          simpleConceptSteps: [
            "For the same distance, speed and time are inversely proportional.",
            "If speed ratio is a:b, then time ratio for the same distance is b:a.",
            "In race problems, compare the distance covered by each person in the same time.",
            "If one person is late or early, write two time expressions for the same distance and subtract them.",
            "If normal speed is reduced to a fraction of itself, new time becomes the reciprocal fraction of usual time."
          ],
          solved: [
            { question: "Speed ratio of two trains is 6:7. The second train runs 364 km in 4 h. Find speed of first train.", solution: "Second train speed = 364/4 = 91 km/h. This represents 7 parts. One part = 91/7 = 13. First train speed = 6 x 13 = 78 km/h.", answer: "78 km/h" },
            { question: "A is twice as fast as B and B is thrice as fast as C. If C covers a distance in 1 h 54 min, find B's time.", solution: "B is 3 times as fast as C, so B takes one-third of C's time for the same distance. C's time = 114 min. B's time = 114/3 = 38 min.", answer: "38 min" },
            { question: "Speeds of A and B are in ratio 3:4. A takes 20 min more than B. Find A's time.", solution: "For same distance, time ratio = 4:3. Difference = 1 part = 20 min. A's time = 4 parts = 80 min = 1 h 20 min.", answer: "1 h 20 min" },
            { question: "Walking at 6/7 of usual speed, a man is 25 min late. Find usual time.", solution: "New speed = 6/7 of usual speed, so new time = 7/6 of usual time. Extra time = 1/6 of usual time = 25 min. Usual time = 25 x 6 = 150 min.", answer: "2 h 30 min" },
            { question: "A train running at 7/11 of normal speed reaches a place in 22 h. How much time is saved at normal speed?", solution: "Time is inversely proportional to speed. At 7/11 speed, time becomes 11/7 of normal time. So 22 = 11/7 x normal time. Normal time = 14 h. Time saved = 22-14.", answer: "8 hours" },
            { question: "At 3/4 usual speed, a man takes 2 h more. Find usual time.", solution: "New speed = 3/4 usual speed, so new time = 4/3 usual time. Extra time = 1/3 usual time = 2 h. Usual time = 6 h.", answer: "6 hours" }
          ]
        },
        {
          title: "Relative Speed and Trains",
          simpleConceptSteps: [
            "Relative speed means the rate at which the distance between two moving objects changes.",
            "If two objects move in opposite directions, relative speed = sum of speeds.",
            "If two objects move in the same direction, relative speed = difference of speeds.",
            "A train crossing a pole covers only its own length.",
            "A train crossing a platform or bridge covers train length plus platform or bridge length.",
            "Convert train speeds from km/h to m/s before using seconds."
          ],
          solved: [
            { question: "A train 300 m long passes a man walking in same direction at 3 km/h in 33 s. Find train speed.", solution: "Relative speed = distance/time = 300/33 m/s = 100/11 m/s. Convert to km/h: 100/11 x 18/5 = 360/11 km/h. Train speed = relative speed + man's speed = 360/11 + 3 = 393/11 = 35.73 km/h.", answer: "About 35.7 km/h" },
            { question: "A train crosses a platform in 30 s at 60 km/h. Train length is 200 m. Find platform length.", solution: "Speed = 60 x 5/18 = 50/3 m/s. Distance covered in 30 s = 50/3 x 30 = 500 m. This equals train + platform. Platform length = 500-200.", answer: "300 m" },
            { question: "A train crosses a man in 10 s and a 300 m bridge in 25 s. Find time to cross a 200 m platform.", solution: "Let train length be L and speed be v. From man crossing, L = 10v. From bridge crossing, L+300 = 25v. Subtract: 300 = 15v, so v = 20 m/s and L = 200 m. For 200 m platform, distance = 200+200 = 400 m. Time = 400/20.", answer: "20 s" },
            { question: "Two trains of lengths 70 m and 80 m move in opposite directions at 68 km/h and 40 km/h. Find crossing time.", solution: "Total distance to cross = 70+80 = 150 m. Relative speed = 68+40 = 108 km/h = 108 x 5/18 = 30 m/s. Time = 150/30.", answer: "5 s" },
            { question: "Two trains are 500 km apart. One starts at 8 am at 70 km/h. Another starts at 10 am from the opposite side at 110 km/h. When do they meet?", solution: "By 10 am, first train has covered 70 x 2 = 140 km. Remaining distance = 500-140 = 360 km. From 10 am they approach with relative speed = 70+110 = 180 km/h. Time = 360/180 = 2 h.", answer: "12:00 noon" },
            { question: "A train passes a platform in 25 s at 54 km/h. It passes a man running at 9 km/h in same direction in 14 s. Find train and platform length.", solution: "Train speed = 54 km/h = 15 m/s. Relative speed with man = 54-9 = 45 km/h = 12.5 m/s. Train length = 12.5 x 14 = 175 m. In crossing platform, total distance = 15 x 25 = 375 m. Platform length = 375-175.", answer: "Train 175 m, platform 200 m" }
          ]
        },
        {
          title: "Boats and Streams",
          simpleConceptSteps: [
            "Downstream speed = speed of boat in still water + speed of stream.",
            "Upstream speed = speed of boat in still water - speed of stream.",
            "Still-water speed = (downstream speed + upstream speed)/2.",
            "Stream speed = (downstream speed - upstream speed)/2.",
            "For same distance, time ratio is inverse of speed ratio.",
            "When two boats move towards each other in a stream, the stream may cancel if one goes downstream and the other upstream."
          ],
          solved: [
            { question: "A man rows 15 km/h downstream and 9 km/h upstream. Find speed in still water.", solution: "Still-water speed = (downstream + upstream)/2 = (15+9)/2 = 12 km/h.", answer: "12 km/h" },
            { question: "A boy swims double the distance downstream as upstream in the same time. Stream speed is 3 km/h. Find still-water speed.", solution: "Same time means distance ratio equals speed ratio. Downstream:upstream = 2:1. Let still-water speed be b. Then (b+3)/(b-3)=2/1. So b+3 = 2b-6, hence b = 9.", answer: "9 km/h" },
            { question: "A man rows 18 km downstream in 4 h and returns upstream in 12 h. Find stream speed.", solution: "Downstream speed = 18/4 = 4.5 km/h. Upstream speed = 18/12 = 1.5 km/h. Stream speed = (4.5-1.5)/2 = 1.5 km/h.", answer: "1.5 km/h" },
            { question: "A man rows at 6 km/h in still water. Stream speed is 2 km/h. Upstream takes 3 h more than downstream for the same distance. Find distance.", solution: "Downstream speed = 8 km/h and upstream speed = 4 km/h. Let distance be d. Upstream time - downstream time = d/4 - d/8 = d/8. Given d/8 = 3, so d = 24.", answer: "24 km" },
            { question: "Two boats 108 km apart move towards each other. Still-water speeds are 12 and 15 km/h. A goes downstream and B upstream. Find meeting time.", solution: "A's speed = 12+s and B's speed = 15-s. Combined speed = 12+s+15-s = 27 km/h. Time = 108/27.", answer: "4 hours" },
            { question: "A man rows at 8 km/h in still water. Upstream time is thrice downstream time for the same distance. Find stream speed.", solution: "Let stream speed be s. Downstream speed = 8+s, upstream speed = 8-s. Since upstream time is 3 times downstream time, upstream speed is one-third downstream speed. So 8+s = 3(8-s). Thus 8+s = 24-3s, 4s=16, s=4.", answer: "4 km/h" }
          ]
        },
        {
          title: "Circular Tracks, Meetings and Mixed Travel",
          simpleConceptSteps: [
            "On a circular track, meeting at the starting point happens after the LCM of individual lap times.",
            "If two people move in the same direction on a circular track, catch-up time = track length / relative speed.",
            "If they move in opposite directions, meeting time = track length / sum of speeds.",
            "For mixed travel by two modes, split distance or time using equations.",
            "For rest-after-each-kilometre problems, count rests only after completed intermediate kilometres, not after the final destination unless stated."
          ],
          solved: [
            { question: "Two men go round a circular path. One completes a round in 10 min and the other in 15 min. When will they meet at the starting point?", solution: "They meet at the starting point after a time that is a multiple of both lap times. LCM of 10 and 15 is 30.", answer: "30 min" },
            { question: "A man walks at 10 km/h and rests 5 min after every kilometre. How long will he take to cover 5 km?", solution: "Walking time for 5 km = 5/10 h = 0.5 h = 30 min. He rests after 1 km, 2 km, 3 km, and 4 km: 4 rests. Rest time = 4 x 5 = 20 min. Total time = 50 min.", answer: "50 min" },
            { question: "A man travels 80 km in 7 h, partly on foot at 8 km/h and partly on bicycle at 16 km/h. Find distance on foot.", solution: "Let walking distance be x. Cycling distance = 80-x. Time equation: x/8 + (80-x)/16 = 7. Multiply by 16: 2x + 80 - x = 112. So x = 32.", answer: "32 km" },
            { question: "Two men walk the same distance at 4 km/h and 3 km/h. Faster man arrives half an hour earlier. Find distance.", solution: "Let distance be d. Time difference = d/3 - d/4 = d/12. Given d/12 = 0.5, so d = 6.", answer: "6 km" },
            { question: "A man walks and rides back in 6 h 15 min. Walking both ways takes 7 h 45 min. Find riding both ways time.", solution: "Let one-way walking time be W and one-way riding time be R. W+R = 6 h 15 min. Also 2W = 7 h 45 min, so W = 3 h 52.5 min. Therefore R = 6 h 15 min - 3 h 52.5 min = 2 h 22.5 min. Riding both ways = 2R = 4 h 45 min.", answer: "4 h 45 min" },
            { question: "Buses leave a terminal at 20 km/h every 10 min. A man coming opposite meets them every 8 min. Find man's speed.", solution: "Distance between consecutive buses = 20 x 10/60 = 10/3 km. The man meets consecutive buses every 8 min = 2/15 h. Relative speed = distance/time = (10/3)/(2/15) = 25 km/h. Since buses move at 20 km/h, man's speed = 25-20.", answer: "5 km/h" }
          ]
        }
      ],
      practicePlan: "For Time, Speed and Distance, first convert units, then decide the type: direct D=ST, average speed, inverse ratio, relative speed, train length, boat-stream, or circular meeting. Keep equations small by assuming convenient total distance such as 100, 300, or the LCM of fractions."
    },
    "Time and Work": {
      definition: "Time and Work questions are efficiency questions. The work may be done by people, machines, pipes, or contractors, but the idea remains the same: total work divided by time gives work rate. The LCM method keeps calculations clean because it changes fractions into whole-number work units.",
      practiceSets: [
        {
          title: "LCM Method and Combined Work",
          simpleConceptSteps: [
            "Assume total work as the LCM of the individual times.",
            "Efficiency means work done in one day or one hour.",
            "Efficiency = Total Work / Time.",
            "If two people work together, add their efficiencies.",
            "Together time = Total Work / Combined Efficiency.",
            "If one person's time is missing, subtract known efficiency from combined efficiency."
          ],
          solved: [
            { question: "A can do a work in 10 days and B in 15 days. In how many days will they finish together?", solution: "Take total work as LCM of 10 and 15 = 30 units. A's efficiency = 30/10 = 3 units/day. B's efficiency = 30/15 = 2 units/day. Together they do 3+2 = 5 units/day. Time = 30/5.", answer: "6 days" },
            { question: "Ram, Mohan and Sita can complete work separately in 6, 12 and 24 days. Find together time.", solution: "Take total work as LCM of 6, 12 and 24 = 24 units. Efficiencies are 24/6 = 4, 24/12 = 2, and 24/24 = 1 unit/day. Combined efficiency = 7 units/day. Time = 24/7 = 3 3/7 days.", answer: "24/7 days" },
            { question: "A and B together complete a work in 4 days. A alone completes it in 6 days. Find B alone time.", solution: "Take total work as LCM of 4 and 6 = 12 units. A+B efficiency = 12/4 = 3 units/day. A efficiency = 12/6 = 2 units/day. B efficiency = 3-2 = 1 unit/day. B time = 12/1.", answer: "12 days" },
            { question: "A and B together finish in 8 days, B and C in 6 days, C and A in 10 days. Find A+B+C together time.", solution: "Take total work as LCM of 8, 6 and 10 = 120 units. AB efficiency = 15, BC efficiency = 20, CA efficiency = 12. Adding: AB+BC+CA = 47 = 2(A+B+C). So A+B+C efficiency = 47/2 units/day. Time = 120/(47/2) = 240/47.", answer: "5 5/47 days" },
            { question: "A can do a work in 30 days and B in 40 days. Find time when both work together.", solution: "Take total work as LCM of 30 and 40 = 120 units. A efficiency = 4 units/day and B efficiency = 3 units/day. Together efficiency = 7 units/day. Time = 120/7.", answer: "17 1/7 days" },
            { question: "A and B complete a work in 35 days. A alone does it in 60 days. Find B alone time.", solution: "Take total work as LCM of 35 and 60 = 420 units. A+B efficiency = 420/35 = 12 units/day. A efficiency = 420/60 = 7 units/day. B efficiency = 12-7 = 5 units/day. B time = 420/5.", answer: "84 days" }
          ]
        },
        {
          title: "Part Work, Leaving and Joining",
          simpleConceptSteps: [
            "If someone works for a few days, multiply their efficiency by days worked.",
            "Remaining work = Total work - Completed work.",
            "If a worker joins later, split the timeline into phases.",
            "If a worker leaves before completion, reserve the final phase for the remaining workers.",
            "Always track work units completed in each phase."
          ],
          solved: [
            { question: "A works in 18 days and B in 15 days. B works for 10 days and leaves. In how many days will A finish the remaining work?", solution: "Take total work as LCM of 18 and 15 = 90 units. A efficiency = 5 units/day and B efficiency = 6 units/day. B completes 10 x 6 = 60 units. Remaining work = 90-60 = 30 units. A time = 30/5.", answer: "6 days" },
            { question: "A, B and C can complete a work in 24, 36 and 48 days. They start together, C leaves after 4 days and A leaves 3 days before completion. Find total time.", solution: "Take total work as LCM of 24, 36, 48 = 144 units. Efficiencies: A=6, B=4, C=3. First 4 days all work: 4 x 13 = 52 units. Last 3 days only B works: 3 x 4 = 12 units. Remaining middle work = 144-52-12 = 80 units. In middle phase A+B work at 10 units/day, so time = 8 days. Total time = 4+8+3.", answer: "15 days" },
            { question: "A can do a work in 25 days and B in 20 days. A starts and B joins after 10 days. Find total completion time.", solution: "Take total work as LCM of 25 and 20 = 100 units. A efficiency = 4 units/day and B efficiency = 5 units/day. A alone completes 10 x 4 = 40 units. Remaining work = 60 units. Together efficiency = 9 units/day. Extra time = 60/9 = 6 2/3 days. Total time = 10 + 6 2/3.", answer: "16 2/3 days" },
            { question: "A and B can do a work in 45 and 40 days. They start together, A leaves, and B completes the remaining work in 23 days. After how many days did A leave?", solution: "Take total work as LCM of 45 and 40 = 360 units. A efficiency = 8 and B efficiency = 9 units/day. B's last 23 days work = 23 x 9 = 207 units. Work done before A left = 360-207 = 153 units. Together efficiency = 17 units/day. Time before A left = 153/17.", answer: "9 days" },
            { question: "A and B together finish in 30 days. They work together for 20 days, then B leaves. A finishes remaining work in another 20 days. Find A alone time.", solution: "Let total work be 30 units, so A+B efficiency = 1 unit/day. In 20 days they complete 20 units. Remaining work = 10 units. A completes 10 units in 20 days, so A efficiency = 1/2 unit/day. A alone time = 30/(1/2).", answer: "60 days" },
            { question: "X can do work in 20 days and Y in 12 days. X starts alone. After 4 days Y joins till completion. Find total duration.", solution: "Take total work as LCM of 20 and 12 = 60 units. X efficiency = 3 units/day and Y efficiency = 5 units/day. X completes 4 x 3 = 12 units. Remaining work = 48 units. Together efficiency = 8 units/day. Extra time = 48/8 = 6 days. Total duration = 4+6.", answer: "10 days" }
          ]
        },
        {
          title: "Efficiency Ratio and Alternate Work",
          simpleConceptSteps: [
            "If a person is x% more efficient, their time becomes lower in inverse ratio.",
            "Efficiency ratio and time ratio are reciprocal for the same work.",
            "If A is twice as efficient as B, A takes half of B's time.",
            "In alternate-day work, calculate work done in one full cycle first.",
            "After full cycles, complete the remaining work day by day."
          ],
          solved: [
            { question: "Sakshi completes a work in 20 days. Tanya is 25% more efficient. Find Tanya's time.", solution: "Let Sakshi efficiency be 100. Tanya efficiency = 125. Time ratio Sakshi:Tanya = 125:100 = 5:4. Sakshi time = 20 days, so Tanya time = 20 x 4/5.", answer: "16 days" },
            { question: "A takes twice as much time as B and thrice as much time as C. Together they finish in 2 days. Find B alone time.", solution: "Let A's time be x. Then B's time = x/2 and C's time = x/3. Their one-day work = 1/x + 2/x + 3/x = 6/x. Together time = x/6 = 2, so x = 12. B's time = x/2.", answer: "6 days" },
            { question: "A is thrice as good as B and takes 10 days less than B. Find B's time.", solution: "A is 3 times as efficient as B, so A takes one-third of B's time. Let B's time be x. A's time = x/3. Difference = x - x/3 = 10. So 2x/3 = 10 and x = 15.", answer: "15 days" },
            { question: "Jyothi can do 3/4 of a job in 12 days. Mala is twice as efficient as Jyothi. In how many days will Mala finish the job?", solution: "Jyothi does 3/4 work in 12 days, so full work time = 12 x 4/3 = 16 days. Mala is twice as efficient, so she takes half the time = 8 days.", answer: "8 days" },
            { question: "A can do a work in 5 days and B in 10 days. They work alternately, A starts. Find completion time.", solution: "Take total work as LCM of 5 and 10 = 10 units. A efficiency = 2 units/day, B efficiency = 1 unit/day. In 2 days they complete 3 units. After 3 cycles, 6 days complete 9 units. Remaining work = 1 unit. A works next and completes it in 1/2 day.", answer: "6.5 days" },
            { question: "A does 80% of a work in 20 days. Then A and B finish remaining 20% in 3 days. How long will B alone take?", solution: "A does 80% in 20 days, so A does 4% per day and full work alone in 25 days. A+B do 20% in 3 days = 20/3% per day. B's rate = 20/3 - 4 = 8/3% per day. B alone time = 100/(8/3) = 37.5 days.", answer: "37.5 days" }
          ]
        },
        {
          title: "Men, Women, Boys and Chain Rule",
          simpleConceptSteps: [
            "For group work, write one person's efficiency as a variable.",
            "Total work = group efficiency x days.",
            "If men, days, and hours change, use Men x Days x Hours x Efficiency = Work.",
            "More people or more hours means more work, so it is directly proportional.",
            "More efficiency means less time, so time and efficiency are inversely proportional.",
            "When two group combinations are given, solve simultaneous equations for individual efficiencies."
          ],
          solved: [
            { question: "2 men and 3 boys finish work in 10 days. 3 men and 2 boys finish it in 8 days. Find time taken by 2 men and 1 boy.", solution: "Let one man's daily work be m and one boy's daily work be b. Total work W = 10(2m+3b) = 8(3m+2b). So 20m+30b = 24m+16b, hence 14b=4m and m=3.5b. Take b=2 and m=7. Total work = 10(2x7+3x2)=200 units. 2 men and 1 boy daily work = 2x7+2 = 16 units. Time = 200/16.", answer: "12.5 days" },
            { question: "10 men and 15 women finish a work in 20 days; 4 men and 12 women finish it in 30 days. Find days for 5 men and 12 women.", solution: "Let man efficiency be m and woman efficiency be w. Work equations: 20(10m+15w)=30(4m+12w). So 200m+300w=120m+360w, hence 80m=60w and 4m=3w. Take m=3 and w=4. Total work = 20(10x3+15x4)=1800 units. 5 men and 12 women daily work = 15+48 = 63 units. Time = 1800/63.", answer: "28 4/7 days" },
            { question: "4 men or 6 women complete work in 24 days. Find days for 5 men and 8 women.", solution: "4 men = 6 women, so 1 man = 1.5 women. Convert 5 men and 8 women into women: 5x1.5 + 8 = 15.5 women. Total work = 6 women x 24 = 144 woman-days. Time = 144/15.5 = 288/31.", answer: "9 9/31 days" },
            { question: "3 men or 4 women construct a wall in 43 days. Find time for 7 men and 5 women.", solution: "3 men = 4 women, so 1 man = 4/3 women. 7 men + 5 women = 7x4/3 + 5 = 43/3 women. Total work = 4 women x 43 = 172 woman-days. Time = 172/(43/3) = 12.", answer: "12 days" },
            { question: "39 persons repair a road in 12 days, working 5 hours/day. Find days for 30 persons working 6 hours/day.", solution: "Total work = 39 x 12 x 5 person-hours. Required days d satisfy 30 x d x 6 = 39 x 12 x 5. So d = (39 x 12 x 5)/(30 x 6) = 13.", answer: "13 days" },
            { question: "10 men working 5 hours/day complete work in 15 days. How many men are needed for twice the work in 10 days at 7.5 hours/day?", solution: "Initial work = 10 x 5 x 15 = 750 man-hours. Twice work = 1500 man-hours. Let required men be m. Then m x 7.5 x 10 = 1500, so m = 1500/75.", answer: "20 men" }
          ]
        },
        {
          title: "Contractor and Workforce Adjustment",
          simpleConceptSteps: [
            "In contractor problems, compare planned work rate with actual completed work.",
            "Find remaining work and remaining time separately.",
            "Required workforce = Remaining work / (Remaining time x one-worker efficiency).",
            "If workers join or leave midway, split the project into completed and remaining parts.",
            "Use worker-days as the unit when all workers have the same efficiency."
          ],
          solved: [
            { question: "20 men finish work in 30 days. After how many days should 5 men leave so work finishes in 35 days?", solution: "Total work = 20 x 30 = 600 man-days. Let 20 men work for x days, then 15 men work for 35-x days. Work equation: 20x + 15(35-x) = 600. So 20x + 525 - 15x = 600, hence 5x = 75 and x = 15.", answer: "15 days" },
            { question: "45 men complete work in 16 days. After 6 days, 30 more men join. How many more days are needed?", solution: "Total work = 45 x 16 = 720 man-days. Work done in 6 days = 45 x 6 = 270. Remaining = 450 man-days. New workforce = 75 men. Time = 450/75.", answer: "6 days" },
            { question: "A contractor plans work in 60 days with 75 workers. After 20 days only 1/5 work is done. How many more workers are needed?", solution: "In 20 days, 75 workers complete 1/5 work, so full work = 75 x 20 x 5 = 7500 worker-days. Remaining work = 4/5 x 7500 = 6000 worker-days. Remaining time = 40 days. Required workers = 6000/40 = 150. Extra workers = 150-75.", answer: "75 more workers" },
            { question: "A contractor planned 40 days with 20 men. 8 days before deadline, 1/3 work was still left. How many more men are needed?", solution: "Total work = 20 x 40 = 800 man-days. Remaining work = 1/3 of 800 = 800/3 man-days. Remaining time = 8 days. Required men = (800/3)/8 = 100/3 = 33.33, so at least 34 men are needed. Extra men = 34-20.", answer: "14 more men" },
            { question: "A man undertakes work in 150 days with 200 men. After 50 days only one-fourth is done. How many additional men are needed?", solution: "Work done = 200 x 50 = 10000 man-days = 1/4 of total. Total work = 40000 man-days. Remaining work = 30000 man-days. Remaining time = 100 days. Required men = 30000/100 = 300. Additional men = 300-200.", answer: "100 men" },
            { question: "75 men lay a railway line in 3 months. Due to emergency, it must be finished in 18 days. How many more men are needed?", solution: "Take 3 months as 90 days. Total work = 75 x 90 = 6750 man-days. Required men for 18 days = 6750/18 = 375. Extra men = 375-75.", answer: "300 more men" }
          ]
        },
        {
          title: "Pipes and Cisterns",
          simpleConceptSteps: [
            "A filling pipe does positive work.",
            "An emptying pipe does negative work.",
            "Assume tank capacity as LCM of filling and emptying times.",
            "Net rate = sum of inlet rates - sum of outlet rates.",
            "If an outlet opens later, calculate work filled before it opens first.",
            "Time = Remaining tank capacity / Net rate."
          ],
          solved: [
            { question: "Pipe A fills a tank in 6 h and pipe B empties it in 9 h. If both are opened together, find filling time.", solution: "Take capacity as LCM of 6 and 9 = 18 units. A fills 3 units/h. B empties 2 units/h. Net filling rate = 3-2 = 1 unit/h. Time = 18/1.", answer: "18 hours" },
            { question: "Two pipes fill a cistern in 10 h and 12 h; a third empties it in 20 h. If all are opened, find filling time.", solution: "Take capacity as LCM of 10, 12 and 20 = 60 units. Fill rates = 6 and 5 units/h. Empty rate = 3 units/h. Net rate = 6+5-3 = 8 units/h. Time = 60/8.", answer: "7.5 hours" },
            { question: "A tank is filled in 5 h by pipes A, B and C. C is twice as fast as B and B is twice as fast as A. Find A alone time.", solution: "Let A's rate be x. Then B's rate = 2x and C's rate = 4x. Together rate = 7x. They fill in 5 h, so total work = 35x. A alone time = total work/A's rate = 35x/x.", answer: "35 hours" },
            { question: "P and Q fill in 12 min and 15 min; R empties in 6 min. P and Q run for 5 min, then R opens. In how much time is the cistern emptied after R opens?", solution: "Take capacity as LCM of 12, 15 and 6 = 60 units. P fills 5 units/min, Q fills 4, R empties 10. In first 5 min, P+Q fill 9 x 5 = 45 units. After R opens, net rate = 5+4-10 = -1 unit/min, so 45 units empty in 45 min.", answer: "45 min" },
            { question: "X and Y fill in 15 h and 20 h, Z empties in 25 h. All open for 10 h, then Z is closed. Find total time to fill.", solution: "Take capacity as LCM of 15, 20 and 25 = 300 units. Rates: X=20, Y=15, Z=-12 units/h. Net for first 10 h = 23 units/h, so filled = 230 units. Remaining = 70 units. After Z closes, X+Y rate = 35 units/h. Extra time = 70/35 = 2 h. Total time = 12 h.", answer: "12 hours" },
            { question: "Two taps fill in 12 min and 15 min. With outlet also open, cistern fills in 20 min. Find outlet emptying time.", solution: "Take capacity as LCM of 12, 15 and 20 = 60 units. Fill rates are 5 and 4 units/min. Net rate with outlet = 60/20 = 3 units/min. Outlet rate = 5+4-3 = 6 units/min. Outlet alone time = 60/6.", answer: "10 min" }
          ]
        }
      ],
      practicePlan: "For Time and Work, use LCM total work first. Convert every person, machine, or pipe into units per day or hour, then add or subtract rates based on whether they complete or reduce work. For long contractor questions, use worker-days and split the timeline into completed work, remaining work, and remaining time."
    },
    "Set Theory": {
      definition: "Set Theory questions use groups, overlaps, complements, subsets, and Venn diagrams. In aptitude tests, most questions are solved by carefully separating only, both, all, neither, and at least one.",
      practiceSets: [
        {
          title: "Set Basics, Representation and Types",
          simpleConceptSteps: [
            "A set is a well-defined collection of objects called elements.",
            "Roster form lists all elements directly, for example A = {1996, 2000, 2004, 2008, 2012}.",
            "Set-builder form describes a common property, for example S = {x: x is an even prime number}.",
            "A finite set has countable limited elements.",
            "An infinite set has unlimited elements, such as natural numbers.",
            "An empty set has no element.",
            "A singleton set has exactly one element.",
            "A subset means every element of one set is present in another set.",
            "A power set is the set of all possible subsets of a set.",
            "If a set has n elements, its power set has 2^n elements."
          ],
          solved: [
            { question: "Which set is empty: prime numbers divisible by 2, square roots of 441, prime numbers between 63 and 66, or even natural numbers divisible by 5?", solution: "Prime numbers divisible by 2 gives {2}, so it is not empty. Square roots of 441 exist, so it is not empty. Between 63 and 66, the natural numbers are 64 and 65; neither is prime. Even natural numbers divisible by 5 include 10, 20, 30 and so on. Therefore only the prime-number set between 63 and 66 is empty.", answer: "{x: x is prime and 63 < x < 66}" },
            { question: "Check the statements: null set is subset of every set; every set is subset of itself; a 10-element set has 1024 subsets.", solution: "The null set is a subset of every set because it has no element that can violate subset condition. Every set is a subset of itself because all its elements are in itself. A set with 10 elements has 2^10 = 1024 subsets. Hence all three statements are correct.", answer: "All three" },
            { question: "If A = {1, 2, 4}, B = {2, 4, 5}, C = {2, 5}, find (A - B) x (B - C).", solution: "A - B means elements in A but not in B. A - B = {1}. B - C means elements in B but not in C. B - C = {4}. Cartesian product pairs each element of first set with each element of second set, so result = {(1, 4)}.", answer: "{(1, 4)}" },
            { question: "For set A = {1, 2, 3}, how many elements are in its power set?", solution: "The set has 3 elements. Power set size = 2^n. So number of subsets = 2^3 = 8.", answer: "8 subsets" }
          ]
        },
        {
          title: "Two-Set Venn Diagram",
          simpleConceptSteps: [
            "For two sets, n(A union B) = n(A) + n(B) - n(A intersection B).",
            "Only A = n(A) - n(A intersection B).",
            "Only B = n(B) - n(A intersection B).",
            "Neither = Total - n(A union B).",
            "If every person belongs to at least one set, then total = union.",
            "For percentages, use the same formulas with 100 as the total."
          ],
          solved: [
            { question: "20 teachers teach either mathematics or physics. 12 teach mathematics and 4 teach both. Find number teaching physics.", solution: "Since every teacher teaches at least one of the two subjects, total = Math + Physics - Both. So 20 = 12 + Physics - 4. Therefore Physics = 12.", answer: "12 teachers" },
            { question: "In a group of 60 people, 27 like cold drinks and 42 like hot drinks. Each person likes at least one. How many like both?", solution: "Use total = Cold + Hot - Both. So 60 = 27 + 42 - Both. Both = 69 - 60 = 9.", answer: "9 people" },
            { question: "In a class, 50% enrolled for Hindi, 60% for Science, and 20% for both. What percent enrolled in neither?", solution: "Enrolled in at least one = 50 + 60 - 20 = 90%. Neither = 100 - 90 = 10%.", answer: "10%" },
            { question: "In a class of 60 students, 40 like Maths, 36 like Science, and 24 like both. Find only Maths.", solution: "Only Maths = Maths - Both = 40 - 24 = 16.", answer: "16 students" },
            { question: "Fete participants are 320, Tambola participants are 350, and both are 220. How many members are in the club if everyone joined at least one?", solution: "Total = Fete + Tambola - Both = 320 + 350 - 220 = 450.", answer: "450 members" },
            { question: "Out of 20000 people, 9000 subscribe to Star, 12000 to Zee, and 4000 to both. How many subscribe to neither?", solution: "At least one = 9000 + 12000 - 4000 = 17000. Neither = 20000 - 17000 = 3000.", answer: "3000 people" },
            { question: "40% enrolled for Math, 70% for Economics, and 15% for both. Find percent enrolled in neither.", solution: "At least one = 40 + 70 - 15 = 95%. Neither = 100 - 95 = 5%.", answer: "5%" },
            { question: "40% enrolled for Math, 70% for Economics, and 15% for both. Find percent enrolled in only Math and only Economics together.", solution: "Only Math = 40 - 15 = 25%. Only Economics = 70 - 15 = 55%. Together = 25 + 55 = 80%.", answer: "80%" }
          ]
        },
        {
          title: "Three-Set Venn Diagram",
          simpleConceptSteps: [
            "For three sets, n(A union B union C) = n(A)+n(B)+n(C)-n(A intersection B)-n(B intersection C)-n(C intersection A)+n(A intersection B intersection C).",
            "Pairwise intersection usually includes the people common to all three unless the question says exactly two.",
            "Only A = A - (A intersection B) - (A intersection C) + all three.",
            "Exactly two = sum of pairwise intersections - 3 x all three.",
            "At least two = sum of pairwise intersections - 2 x all three.",
            "Neither = Total - At least one."
          ],
          solved: [
            { question: "Triathlon = 21, Pentathlon = 26, Marathon = 29. Pairwise counts are 14, 12, 15 and all three = 8. Find total players.", solution: "Total = 21 + 26 + 29 - 14 - 12 - 15 + 8 = 43.", answer: "43 players" },
            { question: "Using the same data, find marathon only.", solution: "Marathon only = Marathon - Marathon and Triathlon - Marathon and Pentathlon + All three = 29 - 12 - 15 + 8 = 10.", answer: "10 players" },
            { question: "Coffee = 55%, Tea = 50%, Ice cream = 50%; pairwise values are 20%, 25%, 25%; all three = 10%; 5% like none. Find percent who like at least two.", solution: "At least two = sum of pairwise intersections - 2 x all three = 20 + 25 + 25 - 2 x 10 = 50%.", answer: "50%" },
            { question: "Coffee = 48%, Tea = 54%, Smoking = 64%; Coffee-Tea = 28%, Tea-Smoking = 32%, Smoking-Coffee = 30%; none = 6%. Total students = 2000. Find coffee and smoking but not tea.", solution: "At least one = 100 - 6 = 94%. Formula gives 48 + 54 + 64 - 28 - 32 - 30 + all three = 94. So all three = 18%. Coffee and smoking but not tea = 30 - 18 = 12%. Number = 12% of 2000 = 240.", answer: "240 students" },
            { question: "Out of 880 participants, Mythology = 224, Science = 240, Sports = 336, Sports-Science = 64, Mythology-Sports = 80, Mythology-Science = 40, all three = 24. Find percent who chose none.", solution: "At least one = 224 + 240 + 336 - 64 - 80 - 40 + 24 = 640. None = 880 - 640 = 240. Percent = 240/880 x 100 = 27.27%.", answer: "27.27%" },
            { question: "Zee = 36, Star = 48, Sony = 32, Zee-Star = 14, Star-Sony = 20, Sony-Zee = 12, total union = 78. Find ratio of only Zee to only Sony.", solution: "Let all three = x. Union = 36 + 48 + 32 - 14 - 20 - 12 + x = 70 + x. Since total is 78, x = 8. Only Zee = 36 - 14 - 12 + 8 = 18. Only Sony = 32 - 20 - 12 + 8 = 8. Ratio = 18:8 = 9:4.", answer: "9:4" }
          ]
        },
        {
          title: "Advanced Counting and Minimum Overlap",
          simpleConceptSteps: [
            "For numbered-student questions, treat each condition as divisibility by a number.",
            "Use inclusion-exclusion with multiples of LCMs.",
            "For four-set minimum overlap, use complements.",
            "Minimum common to all = 100 - sum of percentages missing each item.",
            "If the result is negative, minimum common overlap is 0.",
            "When all single-set counts are equal, assign x to each set and use the union formula."
          ],
          solved: [
            { question: "Students are numbered 1 to 150. Even numbers do CA, numbers divisible by 5 do Actuarial, and numbers divisible by 7 do MBA. How many do nothing?", solution: "Count multiples: of 2 = 75, of 5 = 30, of 7 = 21. Intersections: multiples of 10 = 15, of 14 = 10, of 35 = 4. Triple intersection: multiples of 70 = 2. At least one = 75+30+21-15-10-4+2 = 99. Doing nothing = 150-99 = 51.", answer: "51 students" },
            { question: "70% have VCD players, 75% microwave ovens, 80% ACs, and 85% washing machines. At least what percent has all four?", solution: "Missing VCD = 30%, missing microwave = 25%, missing AC = 20%, missing washing machine = 15%. Maximum who can miss at least one = 30+25+20+15 = 90%. Therefore minimum who have all four = 100-90 = 10%.", answer: "10%" },
            { question: "In a class of 345, English, Math and Science are equal in number. EM = 30, MS = 26, SE = 28, all three = 14, and 43 took none. Find number taking English.", solution: "At least one = 345-43 = 302. Let each subject count be x. Union = x+x+x - 30 - 26 - 28 + 14 = 3x - 70. So 3x - 70 = 302, hence x = 124.", answer: "124 students" },
            { question: "Exam data: Math = 43%, Physics = 52%, Chemistry = 52%, all three = 8%, MP = 14%, MC = 21%, PC = 20%. Find Math only to Chemistry only ratio.", solution: "Math only = 43 - 14 - 21 + 8 = 16%. Chemistry only = 52 - 21 - 20 + 8 = 19%. Ratio = 16:19.", answer: "16:19" },
            { question: "Using the same exam data and total 200 students, how many passed Math only?", solution: "Math only = 43 - 14 - 21 + 8 = 16%. Number = 16% of 200 = 32.", answer: "32 students" },
            { question: "Using the same exam data, find Physics only to students passing Physics or Chemistry or both.", solution: "Physics only = 52 - 14 - 20 + 8 = 26%. Physics or Chemistry or both = Physics union Chemistry = 52 + 52 - 20 = 84%. Ratio = 26:84.", answer: "26:84" }
          ]
        },
        {
          title: "Caselets and Data Sufficiency",
          simpleConceptSteps: [
            "Caselets often give several related questions from the same Venn diagram.",
            "First calculate the unknown central value if possible.",
            "Only one section means no overlap with the other sections.",
            "Cleared one or more means union.",
            "For data sufficiency, do not solve fully unless needed; only decide whether the given statements determine a unique answer.",
            "If neither statement alone works but together give all required values, the answer is both statements together sufficient."
          ],
          solved: [
            { question: "Three mock-CAT sections: S1 = 33, S2 = 34, S3 = 32. S1S2 = 10, S2S3 = 9, S1S3 = 8. Each section alone = 21. Find all three.", solution: "Use S1 total. S1 = only S1 + only S1S2 + only S1S3 + all three. Let all three = x. Then only S1S2 = 10-x and only S1S3 = 8-x. So 33 = 21 + (10-x) + (8-x) + x = 39 - x. Hence x = 6.", answer: "6 students" },
            { question: "Using the same caselet, how many cleared only one section?", solution: "Each section alone was 21. There are three sections. Only one section = 21 + 21 + 21 = 63.", answer: "63 students" },
            { question: "Using the same caselet, find ratio of students clearing one or more sections to students clearing Section 1 alone.", solution: "All three = 6. Exactly two totals are (10-6) + (9-6) + (8-6) = 4+3+2 = 9. Only one = 63. Union = 63 + 9 + 6 = 78. Section 1 alone = 21. Ratio = 78/21.", answer: "78/21" },
            { question: "98 freshmen choose French and Creative Writing. Find neither. Statement 1: 10 enrolled in both. Statement 2: 21 enrolled in each course.", solution: "Statement 1 alone gives only overlap, but not total enrollment in each course, so it is insufficient. Statement 2 alone gives each course count, but not overlap, so it is insufficient. Together, union = 21+21-10 = 32 and neither = 98-32 = 66. Hence both statements together are sufficient.", answer: "Both statements together are sufficient" },
            { question: "In a two-set data sufficiency question, why is total alone not enough?", solution: "To find neither, we need total minus union. Union requires both individual set sizes and their overlap. If any of these is missing, multiple answers are possible.", answer: "Because union is not uniquely known" }
          ]
        }
      ],
      practicePlan: "For Set Theory, draw the Venn diagram before solving. For two sets, use A+B-both. For three sets, fill all three first, then exactly two, then only regions, and finally neither. In data sufficiency, check whether the statements uniquely determine the union."
    },
    "Permutation and Combination": {
      definition: "Permutation and Combination questions test counting without listing every case. Use permutation when order matters, combination when only selection matters, and the multiplication or addition rule to build the count step by step.",
      practiceSets: [
        {
          title: "Counting Principles and Basic Arrangements",
          simpleConceptSteps: [
            "Use the product rule when choices happen together and independently.",
            "If one task has m choices and the next has n choices, total choices = m x n.",
            "Use the sum rule when exactly one of two alternatives is chosen.",
            "Permutation means arrangement, so order matters.",
            "Combination means selection, so order does not matter.",
            "Permutation without repetition: nPr = n!/(n-r)!.",
            "Combination without repetition: nCr = n!/[r!(n-r)!]."
          ],
          solved: [
            { question: "A car has 2 body styles, 5 colours and 3 models. How many choices are possible?", solution: "The choices are independent: body style, colour and model. Use product rule. Total choices = 2 x 5 x 3 = 30.", answer: "30 choices" },
            { question: "A person has 5 formal shoes and 3 cowboy boots. In how many ways can one footwear be chosen?", solution: "He chooses either one formal shoe option or one cowboy boot option, not both. Use sum rule: 5 + 3 = 8.", answer: "8 ways" },
            { question: "How many 4-digit lock codes can be formed using digits 0 to 9 if repetition is allowed?", solution: "Each of the 4 positions has 10 choices. Since repetition is allowed, choices do not reduce. Total = 10 x 10 x 10 x 10 = 10^4.", answer: "10000 codes" },
            { question: "Pick and arrange 3 numbered balls from 20 numbered balls. How many arrangements are possible?", solution: "Order matters and repetition is not allowed. Choices are 20 for first place, 19 for second and 18 for third. Total = 20 x 19 x 18.", answer: "6840 ways" },
            { question: "How many basketball teams of 5 can be chosen from 8 players?", solution: "A team is a selection, so order does not matter. Use 8C5 = 8!/(5!3!) = 56.", answer: "56 teams" }
          ]
        },
        {
          title: "Together, Not Together and Gap Method",
          simpleConceptSteps: [
            "When some objects must stay together, treat them as one block.",
            "After arranging the blocks, multiply by internal arrangements of the grouped objects.",
            "When objects must not be together, subtract together cases from total cases.",
            "When no two objects of one type can be together, arrange the other type first and use the gaps.",
            "If there are n arranged objects, there are n+1 gaps around them in a row.",
            "Gap method works best for no two girls together, no two vowels together, or no two consonants together."
          ],
          solved: [
            { question: "In how many ways can 8 people be seated in a row if two particular people must sit together?", solution: "Treat the two particular people as one block. Now there are 7 units to arrange: the block plus 6 others. These can be arranged in 7! ways. Inside the block, the two people can switch in 2! ways. Total = 7! x 2! = 10080.", answer: "10080 ways" },
            { question: "3 Quant books, 5 Reasoning books and 4 English books are arranged so books of the same subject stay together. Find arrangements.", solution: "Treat each subject as one block. The 3 subject blocks can be arranged in 3! ways. Inside the blocks, books can be arranged in 3!, 5! and 4! ways. Total = 3! x 3! x 5! x 4! = 103680.", answer: "103680 ways" },
            { question: "12 examination papers are arranged so the best and worst papers never come together. Find the expression.", solution: "Total arrangements = 12!. Together cases: treat best and worst as one block, so 11 units can be arranged in 11! ways, and the two papers inside the block in 2! ways. Required = 12! - 11! x 2!.", answer: "12! - 11! x 2!" },
            { question: "Arrange 7 boys and 5 girls in a row so no two girls are together.", solution: "Arrange boys first: 7! ways. Seven boys create 8 gaps including both ends. Choose and arrange 5 of these 8 gaps for girls: 8P5 ways. Total = 7! x 8P5.", answer: "7! x 8P5" },
            { question: "In how many ways can letters of ZAMBUCK be arranged so vowels are always together?", solution: "ZAMBUCK has 2 vowels A and U, and 5 consonants. Treat vowels as one block, so 6 units are arranged in 6! ways. Vowels inside the block can be arranged in 2! ways. Total = 6! x 2! = 1440.", answer: "1440 ways" }
          ]
        },
        {
          title: "Number Formation and Digit Restrictions",
          simpleConceptSteps: [
            "For number formation, fill the most restricted place first.",
            "If repetition is allowed, the same digit can be used again.",
            "If repetition is not allowed, choices reduce after each filled place.",
            "For even numbers, units digit must be even.",
            "For odd numbers, units digit must be odd.",
            "For numbers divisible by 5, units digit must be 0 or 5.",
            "For numbers divisible by 10, units digit must be 0."
          ],
          solved: [
            { question: "How many 4-digit numbers can be formed using 3, 2, 5, 7 and 9 if repetition is allowed?", solution: "There are 5 available digits and repetition is allowed. Each of the four places has 5 choices. Total = 5 x 5 x 5 x 5 = 625.", answer: "625 numbers" },
            { question: "How many 4-digit numbers can be formed from digits 1 to 9 without repetition?", solution: "Thousands place has 9 choices. Then hundreds, tens and units have 8, 7 and 6 choices. Total = 9 x 8 x 7 x 6 = 3024.", answer: "3024 numbers" },
            { question: "How many 4-digit even numbers can be formed from 1,2,3,4,5,6,7,8 without repetition?", solution: "Units place must be even: 2,4,6,8 gives 4 choices. After units is fixed, thousands, hundreds and tens places have 7, 6 and 5 choices. Total = 4 x 7 x 6 x 5 = 840.", answer: "840 numbers" },
            { question: "How many 3-digit numbers can be formed from 0,1,2,3,4 without repetition?", solution: "Hundreds place cannot be 0, so it has 4 choices: 1,2,3,4. After that, tens place has 4 remaining choices including 0, and units place has 3 choices. Total = 4 x 4 x 3 = 48.", answer: "48 numbers" },
            { question: "How many 4-digit numbers divisible by 5 can be formed from 0,1,2,3,4,5 without repetition?", solution: "Units digit must be 0 or 5. Case 1: units = 0. Thousands place has 5 choices and remaining two places have 4 and 3 choices: 5 x 4 x 3 = 60. Case 2: units = 5. Thousands place cannot be 0, so 4 choices; remaining two places have 4 and 3 choices: 4 x 4 x 3 = 48. Total = 108.", answer: "108 numbers" }
          ]
        },
        {
          title: "Word Arrangement and Repeated Letters",
          simpleConceptSteps: [
            "If all letters are different, arrangements = n!.",
            "If letters repeat, divide by factorials of repeated counts.",
            "For repeated letters, total arrangements = n!/(a!b!c!...).",
            "If a repeated letter is fixed at some positions, reduce the remaining letter count first.",
            "For vowels or consonants in fixed positions, arrange each group in its allowed positions.",
            "For no two consonants or vowels together, arrange the opposite group first and use gaps."
          ],
          solved: [
            { question: "Find the number of words using all letters of MONKEYS.", solution: "MONKEYS has 7 different letters. Number of arrangements = 7! = 5040.", answer: "5040 words" },
            { question: "Arrange letters of CREATION so consonants are always in even places.", solution: "CREATION has 8 letters, 4 vowels and 4 consonants. There are 4 even positions and 4 odd positions. Put 4 consonants in 4 even positions in 4! ways, and 4 vowels in odd positions in 4! ways. Total = 4! x 4! = 576.", answer: "576 ways" },
            { question: "Find total arrangements of ENGINEERING.", solution: "ENGINEERING has 11 letters. Repetitions: E appears 3 times, N appears 3 times, G appears 2 times, I appears 2 times. Total arrangements = 11!/(3!3!2!2!).", answer: "277200 ways" },
            { question: "In ENGINEERING, how many arrangements begin with N and end with N?", solution: "Fix N at first and last positions. One N remains. The remaining 9 letters have E repeated 3 times, G repeated 2 times, I repeated 2 times. Arrangements = 9!/(3!2!2!).", answer: "15120 ways" },
            { question: "In ENGINEERING, how many arrangements have all three Ns together?", solution: "Treat NNN as one block. Now arrange 9 units: NNN block plus the remaining 8 letters. Repetitions among remaining letters are E three times, G twice, I twice. Arrangements = 9!/(3!2!2!).", answer: "15120 ways" }
          ]
        },
        {
          title: "Circular Permutation, Committees and Word Rank",
          simpleConceptSteps: [
            "In circular arrangements, rotations are considered the same.",
            "Number of circular arrangements of n distinct objects = (n-1)!.",
            "For necklaces, clockwise and anticlockwise arrangements are also same, so divide by 2.",
            "Committee problems are selection problems, so use combinations.",
            "When selecting from groups, multiply the required group-wise combinations.",
            "For dictionary rank, count words formed by fixing smaller letters before the given letter at each position."
          ],
          solved: [
            { question: "In how many ways can 8 persons be seated at a round table?", solution: "For circular seating, fix one person to remove rotational repetition. Remaining 7 persons can be arranged in 7! ways.", answer: "5040 ways" },
            { question: "In how many ways can 10 different precious stones be set to form a necklace?", solution: "For a necklace, rotations and mirror images are considered the same. Circular arrangements = (10-1)! = 9!. Divide by 2 for clockwise and anticlockwise sameness. Total = 9!/2.", answer: "181440 ways" },
            { question: "A committee of 5 is chosen from 6 men and 4 women. How many committees have 3 men and 2 women?", solution: "Choose 3 men from 6 and 2 women from 4. Total = 6C3 x 4C2 = 20 x 6 = 120.", answer: "120 committees" },
            { question: "A committee of 5 is chosen from 6 men and 4 women. How many committees have only men?", solution: "Only men means choose all 5 members from 6 men. Ways = 6C5 = 6.", answer: "6 committees" },
            { question: "Find the dictionary rank of KUBER using all its letters.", solution: "Alphabetical order is B, E, K, R, U. Words before K at first place: B and E each give 4! words, so 2 x 24 = 48. Fix K. For second letter U, smaller remaining letters B, E, R give 3 x 3! = 18 words. After KU, the remaining BER is already in alphabetical order, so add 1 for KUBER itself. Rank = 48+18+1.", answer: "67" }
          ]
        }
      ],
      practicePlan: "For P&C, first decide whether the problem is arrangement or selection. Fill restricted places first, use blocks for together cases, use gaps for not-together cases, divide repeated letters by repeated factorials, and use combinations for committees or probability counting."
    },
    "Probability": {
      definition: "Probability measures how likely an event is. In aptitude questions, probability is usually favorable cases divided by total cases, where the cases are counted using basic counting, combinations, or complementary probability.",
      practiceSets: [
        {
          title: "Basics, Sample Space and Complements",
          simpleConceptSteps: [
            "Probability of an event = favorable outcomes / total possible outcomes.",
            "Probability always lies between 0 and 1.",
            "Probability 0 means impossible.",
            "Probability 1 means certain.",
            "Sample space is the set of all possible outcomes.",
            "Complement means not happening: P(not A) = 1 - P(A).",
            "For at least one, it is often easier to subtract none from 1."
          ],
          solved: [
            { question: "Two unbiased coins are tossed. Find probability of one head and one tail.", solution: "Sample space = {HH, HT, TH, TT}, so total outcomes = 4. Favorable outcomes are HT and TH, so favorable = 2. Probability = 2/4 = 1/2.", answer: "1/2" },
            { question: "Three unbiased coins are tossed. Find probability of at least one tail.", solution: "At least one tail is the complement of no tail. No tail means all heads: HHH, probability = 1/8. Therefore probability of at least one tail = 1 - 1/8 = 7/8.", answer: "7/8" },
            { question: "Six unbiased coins are tossed. Find probability that heads exceed tails.", solution: "With 6 coins, heads exceed tails when heads are 4, 5 or 6. Favorable outcomes = 6C4 + 6C5 + 6C6 = 15 + 6 + 1 = 22. Total outcomes = 2^6 = 64. Probability = 22/64 = 11/32.", answer: "11/32" },
            { question: "A number from 1 to 20 is selected. Find probability that it is divisible by 3 or 5.", solution: "Multiples of 3: 3,6,9,12,15,18 = 6. Multiples of 5: 5,10,15,20 = 4. Common multiple 15 counted twice, subtract 1. Favorable = 6+4-1 = 9. Total = 20. Probability = 9/20.", answer: "9/20" },
            { question: "One day is picked at random in July 2012. It is known to be Sunday. Find probability that it is 8 July.", solution: "July 2012 had Sundays on 1, 8, 15, 22 and 29. Given the day is Sunday, sample space has 5 Sundays. Only one is 8 July. Probability = 1/5.", answer: "1/5" }
          ]
        },
        {
          title: "Dice, Letters and Mutually Exclusive Events",
          simpleConceptSteps: [
            "Events are mutually exclusive if they cannot happen together.",
            "For mutually exclusive events, P(A or B) = P(A) + P(B).",
            "For two dice, total ordered outcomes = 6 x 6 = 36.",
            "For alphabet questions, decide whether order matters and whether letters are selected with replacement.",
            "When two letters are selected without replacement, total unordered selections = 26C2.",
            "If order matters, total ordered selections = 26 x 25."
          ],
          solved: [
            { question: "Two dice are thrown. Find probability that the sum is 6 or 9.", solution: "Sum 6 outcomes: (1,5),(2,4),(3,3),(4,2),(5,1), so 5 outcomes. Sum 9 outcomes: (3,6),(4,5),(5,4),(6,3), so 4 outcomes. These cannot happen together. Favorable = 5+4 = 9. Total = 36. Probability = 9/36 = 1/4.", answer: "1/4" },
            { question: "Two fair dice are thrown one after the other. Find probability that first die is greater than second die.", solution: "Total ordered outcomes = 36. Equal outcomes are 6: (1,1) to (6,6). The remaining 30 outcomes split equally between first greater and second greater. Favorable = 15. Probability = 15/36 = 5/12.", answer: "5/12" },
            { question: "Two dice are thrown. Find probability that sum is either 9 or 12.", solution: "Sum 9 has 4 outcomes: (3,6),(4,5),(5,4),(6,3). Sum 12 has 1 outcome: (6,6). Favorable = 5. Total = 36. Probability = 5/36.", answer: "5/36" },
            { question: "Two letters are selected from English alphabets. Find probability both are vowels.", solution: "There are 5 vowels and 26 letters. Without replacement and ignoring order, favorable = 5C2 = 10. Total = 26C2 = 325. Probability = 10/325 = 2/65.", answer: "2/65" },
            { question: "Two letters are selected from English alphabets. Find probability one is vowel and one is consonant.", solution: "Choose 1 vowel from 5 and 1 consonant from 21. Favorable = 5C1 x 21C1 = 105. Total = 26C2 = 325. Probability = 105/325 = 21/65.", answer: "21/65" }
          ]
        },
        {
          title: "Cards, Suits and Draws",
          simpleConceptSteps: [
            "A standard deck has 52 cards.",
            "There are 4 suits with 13 cards each.",
            "Hearts and diamonds are red; spades and clubs are black.",
            "Kings, queens and jacks are face cards.",
            "When cards are drawn together, use combinations.",
            "For either-or card cases, add favorable cases and subtract overlap if counted twice."
          ],
          solved: [
            { question: "Two cards are drawn. Find probability both are kings or both are queens.", solution: "Total ways = 52C2. Both kings = 4C2 = 6. Both queens = 4C2 = 6. These cases do not overlap. Favorable = 12. Probability = 12/1326 = 2/221.", answer: "2/221" },
            { question: "Two cards are drawn. Find probability both are kings or both are spades.", solution: "Total ways = 52C2. Both kings = 4C2 = 6. Both spades = 13C2 = 78. Overlap means both are king of spades, impossible with two cards because only one king of spades exists. Favorable = 84. Probability = 84/1326 = 14/221.", answer: "14/221" },
            { question: "Four cards are drawn. Find probability all are of the same suit.", solution: "Total ways = 52C4. Choose the suit in 4 ways and then choose 4 cards from that suit: 13C4. Favorable = 4 x 13C4. Probability = (4 x 13C4)/52C4.", answer: "2860/270725" },
            { question: "Four cards are drawn. Find probability all are of different suits.", solution: "Choose one card from each of the four suits. Favorable = 13 x 13 x 13 x 13 = 13^4. Total ways = 52C4. Probability = 13^4/52C4.", answer: "28561/270725" },
            { question: "Two cards are drawn. Find probability both are jacks or both are black.", solution: "Total = 52C2. Both jacks = 4C2 = 6. Both black = 26C2 = 325. Overlap: both black jacks means choosing both black jacks = 2C2 = 1. Favorable = 6+325-1 = 330. Probability = 330/1326 = 55/221.", answer: "55/221" }
          ]
        },
        {
          title: "Bags, Balls and Conditional Probability",
          simpleConceptSteps: [
            "For simultaneous draws, use combinations.",
            "For successive draws without replacement, reduce the total after each draw.",
            "For successive draws with replacement, totals remain the same.",
            "Independent events multiply directly: P(A and B) = P(A) x P(B).",
            "Dependent events multiply with changed second probability.",
            "Conditional probability uses the reduced sample space after information is given."
          ],
          solved: [
            { question: "A bag has 6 pink and 8 orange balls. Eight balls are drawn. Find probability that 5 are pink and 3 are orange.", solution: "Total balls = 14. Total ways = 14C8. Favorable ways = choose 5 pink from 6 and 3 orange from 8 = 6C5 x 8C3 = 6 x 56 = 336. Probability = 336/14C8 = 336/3003 = 16/143.", answer: "16/143" },
            { question: "A bag has 5 red and 7 green balls. Draw red then green without replacement. Find probability.", solution: "First red probability = 5/12. After red is drawn, 11 balls remain and 7 are green. Second probability = 7/11. Required probability = 5/12 x 7/11 = 35/132.", answer: "35/132" },
            { question: "A bag has 5 red and 7 green balls. Draw red then green with replacement. Find probability.", solution: "First red probability = 5/12. Since the ball is replaced, total remains 12 and green probability = 7/12. Probability = 5/12 x 7/12 = 35/144.", answer: "35/144" },
            { question: "An urn has 5 yellow, 4 white and 3 blue balls. Three balls are drawn. Find probability all are of different colours.", solution: "Total ways = 12C3. Favorable = choose 1 yellow, 1 white and 1 blue = 5C1 x 4C1 x 3C1 = 60. Probability = 60/220 = 3/11.", answer: "3/11" },
            { question: "From the same urn, find probability all three are of the same colour.", solution: "Favorable = 5C3 + 4C3 + 3C3 = 10 + 4 + 1 = 15. Total = 12C3 = 220. Probability = 15/220 = 3/44.", answer: "3/44" },
            { question: "From the same urn, find probability exactly two are of one colour and the third is different.", solution: "This is the remaining case after different colours and same colours. Probability = 1 - 3/11 - 3/44 = 1 - 12/44 - 3/44 = 29/44.", answer: "29/44" }
          ]
        },
        {
          title: "Independent Events, At Least One and Bayes-Type Selection",
          simpleConceptSteps: [
            "For independent events, multiply probabilities.",
            "For at least one success, use 1 - probability of no success.",
            "For exactly one success among several people, add the cases where each one alone succeeds.",
            "When one group or section is selected first, include the probability of selecting that group.",
            "If final information is given, use conditional probability: required favorable path divided by all paths matching the information."
          ],
          solved: [
            { question: "Three mountaineers have success probabilities 1/3, 1/5 and 1/4. Find probability all reach the summit.", solution: "Assuming independence, multiply probabilities: 1/3 x 1/5 x 1/4 = 1/60.", answer: "1/60" },
            { question: "Using the same data, find probability at least one reaches the summit.", solution: "Use complement. No one reaches = (1-1/3)(1-1/5)(1-1/4) = 2/3 x 4/5 x 3/4 = 2/5. At least one = 1 - 2/5 = 3/5.", answer: "3/5" },
            { question: "Using the same data, find probability exactly one reaches the summit.", solution: "Exactly Arvind succeeds: 1/3 x 4/5 x 3/4 = 1/5. Exactly Jayesh succeeds: 2/3 x 1/5 x 3/4 = 1/10. Exactly Mohit succeeds: 2/3 x 4/5 x 1/4 = 2/15. Total = 1/5+1/10+2/15 = 13/30.", answer: "13/30" },
            { question: "A natural number from 1 to 100 is selected and is known to be a multiple of 3. Find probability it is even.", solution: "Multiples of 3 from 1 to 100 are 33. Even multiples of 3 are multiples of 6, which are 16. Conditional probability = 16/33.", answer: "16/33" },
            { question: "Sections A, B, C, D have girls 20, 22, 15, 23 and total students 40, 40, 45, 45. A section is selected randomly, then a student. Given selected student is a girl, find probability she is from C.", solution: "Path probability for girl from C = 1/4 x 15/45 = 1/12. Total probability of selecting a girl = 1/4(20/40 + 22/40 + 15/45 + 23/45). This equals 1/4(1/2 + 11/20 + 1/3 + 23/45). Required probability = (1/12) divided by total girl probability = 60/341.", answer: "60/341" }
          ]
        },
        {
          title: "Arrangements and Derangement-Type Probability",
          simpleConceptSteps: [
            "When letters are placed into addressed envelopes, total assignments = n!.",
            "All correct has only one favorable arrangement.",
            "Exactly one wrong is impossible, because if one letter is wrong, at least one more letter must also be wrong.",
            "None correct is a derangement.",
            "For 6 objects, derangements = 265.",
            "Probability = favorable arrangements / total arrangements."
          ],
          solved: [
            { question: "Six letters are placed randomly into six addressed envelopes. Find probability all are correctly placed.", solution: "Total assignments = 6!. Only one assignment is fully correct. Probability = 1/6! = 1/720.", answer: "1/720" },
            { question: "Six letters are placed randomly. Find probability exactly one letter is wrongly addressed.", solution: "Exactly one wrong is impossible. If one letter goes to a wrong envelope, the letter meant for that envelope must also be displaced. So favorable cases = 0.", answer: "0" },
            { question: "Six letters are placed randomly. Find probability none goes to the correct envelope.", solution: "Number of derangements of 6 objects is 265. Total arrangements = 6! = 720. Probability = 265/720 = 53/144.", answer: "53/144" },
            { question: "A rectangle is selected from an 8 x 8 chessboard. Find probability it is a square.", solution: "An 8 x 8 board has 9 vertical and 9 horizontal grid lines. Total rectangles = 9C2 x 9C2 = 36 x 36 = 1296. Squares = 1^2 + 2^2 + ... + 8^2 = 204. Probability = 204/1296 = 17/108.", answer: "17/108" },
            { question: "A bag has 5 five-rupee coins, 8 two-rupee coins and 7 one-rupee coins. Four coins are drawn. Find odds in favour of maximum amount.", solution: "Maximum amount occurs only when all 4 coins are five-rupee coins. Favorable = 5C4 = 5. Total = 20C4 = 4845. Unfavorable = 4840. Odds in favour = favorable:unfavorable = 5:4840 = 1:968.", answer: "1:968" }
          ]
        }
      ],
      practicePlan: "For Probability, first write the sample space clearly. Use combinations for unordered selection, multiplication for step-by-step draws, complement for at least one, and conditional probability whenever extra information is given."
    },
    "Mensuration (2D & 3D)": {
      definition: "Mensuration deals with measurement of length, perimeter, area, surface area, and volume. In placement aptitude, most questions become easy after identifying the shape, writing the correct formula, and keeping units consistent.",
      practiceSets: [
        {
          title: "Rectangle, Square and Basic 2D Formulas",
          simpleConceptSteps: [
            "Area of rectangle = length x breadth.",
            "Perimeter of rectangle = 2(length + breadth).",
            "Diagonal of rectangle = square root of length^2 + breadth^2.",
            "Area of square = side^2.",
            "Perimeter of square = 4 x side.",
            "Diagonal of square = side x square root of 2.",
            "If ratio of length and breadth is given, write them as lx = ax and bx."
          ],
          solved: [
            { question: "The length and breadth of a field are 500 m and 350 m. Find its area.", solution: "Area of rectangle = length x breadth = 500 x 350 = 175000 square metres.", answer: "175000 m^2" },
            { question: "The length and breadth of a rectangle are 24 m and 18 m. Find its perimeter.", solution: "Perimeter = 2(length + breadth) = 2(24+18) = 2 x 42 = 84 m.", answer: "84 m" },
            { question: "The length and breadth of a ground are 40 m and 30 m. Find the diagonal.", solution: "Diagonal = square root of 40^2 + 30^2 = square root of 1600 + 900 = square root of 2500 = 50 m.", answer: "50 m" },
            { question: "One side of a square is 50 m. Find its area.", solution: "Area of square = side^2 = 50^2 = 2500 square metres.", answer: "2500 m^2" },
            { question: "The side of a square is 20 m. Find its diagonal.", solution: "Diagonal of square = side x square root of 2 = 20 x square root of 2.", answer: "20√2 m" },
            { question: "The perimeter of a rectangle is 60 m and length:breadth = 7:3. Find area.", solution: "Let length = 7x and breadth = 3x. Perimeter = 2(7x+3x)=20x. Given 20x=60, so x=3. Length=21 and breadth=9. Area=21 x 9 = 189.", answer: "189 m^2" }
          ]
        },
        {
          title: "Area Change, Equal Perimeter and Tiling",
          simpleConceptSteps: [
            "If both dimensions increase by x%, area multiplies by (1+x/100)^2.",
            "If length changes by a% and breadth changes by b%, new area factor = (1+a/100)(1+b/100).",
            "Equal perimeter does not mean equal area.",
            "For tiling exactly, tile side must divide both length and breadth.",
            "Maximum tile side is HCF of the two dimensions.",
            "Minimum number of square tiles = total area / area of one largest square tile."
          ],
          solved: [
            { question: "If each side of a rectangle is increased by 20%, find percentage increase in area.", solution: "New length factor = 1.2 and new breadth factor = 1.2. New area factor = 1.2 x 1.2 = 1.44. Increase = 44%.", answer: "44%" },
            { question: "A towel loses 20% length and 10% breadth after bleaching. Find percentage decrease in area.", solution: "New length factor = 0.8 and new breadth factor = 0.9. New area factor = 0.8 x 0.9 = 0.72. Area becomes 72% of original, so decrease = 28%.", answer: "28%" },
            { question: "Perimeters of a rectangle and square are equal. Rectangle length = 8 cm, breadth = 6 cm. Find square area.", solution: "Rectangle perimeter = 2(8+6)=28 cm. Square perimeter = 28 cm, so side = 28/4 = 7 cm. Area = 7^2 = 49 square cm.", answer: "49 cm^2" },
            { question: "A rectangle 3.78 m by 5.25 m is paved exactly with largest square tiles. Find minimum number of tiles.", solution: "Convert to cm: 378 cm and 525 cm. Largest square tile side = HCF(378,525)=21 cm. Number of tiles = (378/21) x (525/21) = 18 x 25 = 450.", answer: "450 tiles" },
            { question: "How many square plots of side 5 m can be cut from a square field of side 50 m?", solution: "Along one side, number of small plots = 50/5 = 10. Total plots = 10 x 10 = 100.", answer: "100 plots" },
            { question: "A rectangular garden area becomes 192 m^2 after length is increased by 20% and breadth reduced by 20%. Find original area.", solution: "New area factor = 1.2 x 0.8 = 0.96. New area = 0.96 x original area. Original area = 192/0.96 = 200.", answer: "200 m^2" }
          ]
        },
        {
          title: "Triangles, Circles and Composite 2D Figures",
          simpleConceptSteps: [
            "Area of triangle = 1/2 x base x height.",
            "Area of equilateral triangle = square root of 3 / 4 x side^2.",
            "Circumference of circle = 2 x pi x radius.",
            "Area of circle = pi x radius^2.",
            "Area of sector = central angle/360 x pi x radius^2.",
            "Distance covered by wheel in one revolution equals circumference.",
            "When wire is bent into another shape, perimeter remains the same."
          ],
          solved: [
            { question: "Find area of a right-angled triangle with perpendicular sides 3 cm and 4 cm.", solution: "Area = 1/2 x base x height = 1/2 x 3 x 4 = 6 square cm.", answer: "6 cm^2" },
            { question: "If base of a triangular cloth increases by 50% and height decreases by 50%, find effect on area.", solution: "Area factor = 1.5 x 0.5 = 0.75. New area is 75% of original, so area decreases by 25%.", answer: "25% decrease" },
            { question: "A circular wire of radius 42 cm is bent into a rectangle with side ratio 6:5. Find largest side.", solution: "Wire length = circumference = 2 x 22/7 x 42 = 264 cm. This is rectangle perimeter. Let sides be 6x and 5x. Perimeter = 2(11x)=22x. So 22x=264 and x=12. Largest side = 6x = 72 cm.", answer: "72 cm" },
            { question: "A wheel radius is 70 cm. How many revolutions per minute are needed for speed 66 km/h?", solution: "Circumference = 2 x 22/7 x 70 = 440 cm = 4.4 m. Speed 66 km/h = 66000 m/h = 1100 m/min. Revolutions per minute = 1100/4.4 = 250.", answer: "250 revolutions per minute" },
            { question: "A pizza slice has radius 7 inches and central angle 45 degrees. Find slice area.", solution: "Sector area = 45/360 x pi x 7^2 = 1/8 x 22/7 x 49 = 154/8 = 19.25 square inches.", answer: "19.25 in^2" },
            { question: "A square and equilateral triangle have equal perimeter. Square diagonal is 10√2 cm. Find area of equilateral triangle.", solution: "Square diagonal = side x √2, so square side = 10 cm. Square perimeter = 40 cm. Equilateral triangle side = 40/3 cm. Area = √3/4 x (40/3)^2 = 400√3/9.", answer: "400√3/9 cm^2" }
          ]
        },
        {
          title: "Algebraic Mensuration and Boundary Problems",
          simpleConceptSteps: [
            "When dimensions are changed and area change is given, form equations using old length and breadth.",
            "For boundary around a rectangle, outer dimensions increase by twice the boundary width.",
            "Area of boundary = outer area - inner area.",
            "When area of rectangle equals area of square, use the square area first.",
            "If difference between length and breadth is given, solve using sum and product.",
            "For ratios that change after adding the same number, write original dimensions as ratio variables."
          ],
          solved: [
            { question: "A rectangular window's length and breadth are increased by 1 m each, area increases by 21. If length increases by 1 and breadth decreases by 1, area decreases by 5. Find perimeter.", solution: "Let original length = l and breadth = b. First condition: (l+1)(b+1)-lb = l+b+1 = 21, so l+b=20. Second condition: (l+1)(b-1)-lb = b-l-1 = -5, so l-b=4. Perimeter = 2(l+b)=40.", answer: "40 m" },
            { question: "Perimeter of a rectangular yard is 340 m. Find cost of 1 m broad boundary around it at Rs.10 per m^2.", solution: "Let length + breadth = 170. Outer dimensions become l+2 and b+2. Boundary area = (l+2)(b+2)-lb = 2l+2b+4 = 2(l+b)+4 = 344 square m. Cost = 344 x 10.", answer: "Rs.3440" },
            { question: "Area of rectangle equals area of square whose diagonal is 12√6 m. Rectangle length and breadth differ by 6 m. Find perimeter.", solution: "Square area = diagonal^2/2 = (12√6)^2/2 = 864/2 = 432. Let rectangle length and breadth be l and b. lb=432 and l-b=6. Factor pair 24 and 18 satisfies both. Perimeter = 2(24+18)=84.", answer: "84 m" },
            { question: "Length:breadth of a rectangular portion is 3:2. If each increases by 3 m, ratio becomes 10:7. Find original area.", solution: "Let length=3x and breadth=2x. After increase: (3x+3)/(2x+3)=10/7. Cross multiply: 21x+21 = 20x+30, so x=9. Original dimensions are 27 and 18. Area = 27 x 18.", answer: "486 m^2" },
            { question: "A rectangular iron sheet of thickness 0.5 cm is made from a cube of side 10 cm. Sheet sides are in ratio 1:5. Find largest side.", solution: "Volume remains same. Cube volume = 10^3 = 1000 cm^3. Sheet volume = length x breadth x thickness. Let sheet sides be x and 5x. Then x x 5x x 0.5 = 1000, so 2.5x^2=1000 and x^2=400. x=20. Largest side = 5x = 100 cm.", answer: "100 cm" }
          ]
        },
        {
          title: "3D Solids: Cube, Cylinder, Cone and Sphere",
          simpleConceptSteps: [
            "Volume of cube = side^3.",
            "Surface area of cube = 6 x side^2.",
            "Volume of cylinder = pi x radius^2 x height.",
            "Curved surface area of cylinder = 2 x pi x radius x height.",
            "Total surface area of cylinder = 2 x pi x radius x (radius + height).",
            "Volume of cone = 1/3 x pi x radius^2 x height.",
            "Curved surface area of cone = pi x radius x slant height.",
            "Slant height of cone = square root of radius^2 + height^2.",
            "Volume of sphere = 4/3 x pi x radius^3."
          ],
          solved: [
            { question: "A cylinder and cone have equal base and equal height. Radius:height = 5:12. Find ratio of TSA of cylinder to cone.", solution: "Let radius = 5x and height = 12x. Cone slant height = square root of (5x)^2+(12x)^2 = 13x. Cylinder TSA = 2πr(r+h)=2π(5x)(17x)=170πx^2. Cone TSA = πr(l+r)=π(5x)(18x)=90πx^2. Ratio = 170:90 = 17:9.", answer: "17:9" },
            { question: "A cone of radius 12 cm and height 5 cm is mounted on a cylinder of radius 12 cm and height 19 cm. Find total surface area.", solution: "Cone slant height = square root of 12^2+5^2 = 13 cm. Exposed area = curved area of cone + curved area of cylinder + bottom circular base. Area = πrl + 2πrh + πr^2 = π(12)(13) + 2π(12)(19) + π(12^2) = π(156+456+144)=756π. Using π=22/7, area = 2376.", answer: "2376 cm^2" },
            { question: "How many spherical balls of radius half that of a cylinder can be formed from a cylindrical rod whose height is eight times its radius?", solution: "Let cylinder radius = r, height = 8r. Cylinder volume = πr^2 x 8r = 8πr^3. Each ball radius = r/2, so sphere volume = 4/3π(r/2)^3 = πr^3/6. Number of balls = 8πr^3 / (πr^3/6) = 48.", answer: "48 balls" },
            { question: "Find percentage increase in surface area of cube if side increases by 50%.", solution: "Surface area is proportional to side^2. New side factor = 1.5. New surface area factor = 1.5^2 = 2.25. Increase = 125%.", answer: "125%" },
            { question: "A sphere of radius 10 cm is melted into 8 equal spherical balls. Find radius of each ball.", solution: "Volume is conserved. If each small radius is r, then 8 x 4/3πr^3 = 4/3π x 10^3. So 8r^3 = 1000, r^3 = 125, r = 5.", answer: "5 cm" },
            { question: "If wire volume remains same but radius becomes one-third, how many times does length become?", solution: "Volume of wire = πr^2l. If radius becomes r/3, area becomes 1/9 of original. To keep volume same, length must become 9 times.", answer: "9 times" }
          ]
        }
      ],
      practicePlan: "For Mensuration, write the formula before substituting values. In 2D, focus on area, perimeter, diagonal, sector and boundary. In 3D, separate curved surface area, total surface area and volume. For melting, hammering or wire questions, use volume conservation."
    },
    "Data Interpretation": {
      definition: "Data Interpretation is the skill of reading tables, bar graphs, line graphs, pie charts, and mixed charts to calculate ratios, averages, percentages, changes, and comparisons quickly.",
      practiceSets: [
        {
          title: "DI Basics: Ratio, Average, Percentage and Approximation",
          simpleConceptSteps: [
            "First understand what each row, column, axis, legend, or sector represents.",
            "Ratio compares two quantities of the same kind by division.",
            "Average = sum of observations / number of observations.",
            "Percentage = actual value / total value x 100.",
            "Percentage change = change / original value x 100.",
            "Approximation is useful when answer options are far apart.",
            "In DI, do not calculate more precision than the options require."
          ],
          solved: [
            { question: "A table shows showroom D laptop sales from 2006 to 2010 as 167, 95, 176, 225 and 284. Find average sales.", solution: "Average = total sales / number of years. Total = 167+95+176+225+284 = 947. Number of years = 5. Average = 947/5 = 189.4.", answer: "189.4" },
            { question: "In 2007, showroom sales are A=178, B=272, C=269, D=95, E=379, F=198. Find average sales.", solution: "Total = 178+272+269+95+379+198 = 1391. There are 6 showrooms. Average = 1391/6 = 231.83, approximately 232.", answer: "About 232" },
            { question: "Laptops sold by E in 2008 are 239 and by A in 2010 are 278. By what percent is E 2008 less than A 2010?", solution: "Difference = 278-239 = 39. Base is A 2010 because E is compared as less than A. Percent less = 39/278 x 100 = 14.03%.", answer: "About 14%" },
            { question: "A sold 278 laptops in 2010 and F sold 198 in 2007. A 2010 is how much more percent than F 2007?", solution: "Difference = 278-198 = 80. Base is F 2007. Percent more = 80/198 x 100 = 40.40%.", answer: "40.40%" },
            { question: "Find ratio of total laptops sold by B and C in 2007 to laptops sold by D and E in 2010. Values: B=272, C=269, D=284, E=293.", solution: "B+C in 2007 = 272+269 = 541. D+E in 2010 = 284+293 = 577. Required ratio = 541:577.", answer: "541:577" }
          ]
        },
        {
          title: "Tables and Expenditure DI",
          simpleConceptSteps: [
            "In table DI, identify whether the question asks row total, column total, average, ratio, or percentage.",
            "For average over years, add the values of the same item and divide by number of years.",
            "For total expenditure, add all given items in that year.",
            "For percentage comparison, always identify the correct base.",
            "For approximate percentage questions, round after summing, not before.",
            "For ratios, reduce only if it is easy or if options require it."
          ],
          solved: [
            { question: "Interest on loans from 1998 to 2001 is 23.4, 32.5, 41.6 and 36.4 lakh. Find average interest.", solution: "Total interest = 23.4+32.5+41.6+36.4 = 133.9 lakh. Average = 133.9/4 = 33.475 lakh.", answer: "Rs.33.475 lakh" },
            { question: "Bonus values are 3.00, 2.52, 3.84, 3.68 and 3.96. Fuel and transport values are 98, 112, 101, 133 and 142. Bonus is approximately what percent of fuel?", solution: "Total bonus = 17. Total fuel = 586. Percentage = 17/586 x 100 = 2.90%, which is approximately 3%.", answer: "About 3%" },
            { question: "Find total expenditure in 2001 if salary=336, fuel=133, bonus=3.68, interest=36.4 and taxes=88.", solution: "Total expenditure = 336+133+3.68+36.4+88 = 597.08 lakh.", answer: "Rs.597.08 lakh" },
            { question: "Find approximate percent of total expenditure in 1999 with respect to 2002. 1999 total values: 342,112,2.52,32.5,108. 2002 values: 420,142,3.96,49.4,98.", solution: "1999 total = 342+112+2.52+32.5+108 = 597.02. 2002 total = 420+142+3.96+49.4+98 = 713.36. Percentage = 597.02/713.36 x 100 = 83.69%.", answer: "About 84%" },
            { question: "Find ratio of total taxes to total fuel and transport over five years. Taxes: 83,108,74,88,98. Fuel: 98,112,101,133,142.", solution: "Total taxes = 83+108+74+88+98 = 451. Total fuel = 98+112+101+133+142 = 586. Ratio = 451:586, approximately 10:13.", answer: "About 10:13" }
          ]
        },
        {
          title: "Chart-Based and Mixed DI",
          simpleConceptSteps: [
            "For bar graphs, compare bar heights by reading exact or approximate values.",
            "For line graphs, track change over time or across categories.",
            "For pie charts, convert angle or percent into actual value using total.",
            "For mixed DI, extract data from each chart before combining them.",
            "If total = part A + part B + others, write an equation before solving.",
            "For defective/non-defective questions, total item = defective + non-defective."
          ],
          solved: [
            { question: "In a pie chart, total production is 3600 kg and factory P has 20% share. Find production of P.", solution: "Production of P = 20% of 3600 = 20/100 x 3600 = 720 kg.", answer: "720 kg" },
            { question: "If factory O sells 60% of its 900 kg production and profit per kg is 20% of Rs.45, find total profit.", solution: "Profit per kg = 20% of 45 = Rs.9. Quantity sold = 60% of 900 = 540 kg. Total profit = 540 x 9 = Rs.4860.", answer: "Rs.4860" },
            { question: "A shop has AC:Others = 1:3 and non-defective AC = 40. If defective AC = x, express total AC.", solution: "Total AC = defective AC + non-defective AC = x + 40. Since AC:Others = 1:3, Others = 3(x+40). This equation can then be connected with total items from the graph.", answer: "AC = x+40, Others = 3x+120" },
            { question: "If average AC sold by six shops is 140, find total AC sold.", solution: "Average = total / number. Total AC = 140 x 6 = 840.", answer: "840 ACs" },
            { question: "If total number of items in a shop is 500 and 10% are others, how many are coolers plus AC?", solution: "Others = 10% of 500 = 50. Therefore Coolers + AC = 500 - 50 = 450.", answer: "450 items" }
          ]
        }
      ],
      practicePlan: "For DI, spend the first few seconds understanding the chart before calculating. Mark the base for every percentage, use totals for averages, reduce ratios only when needed, and use approximation when options are not close."
    },
    "Logarithms": {
      definition: "A logarithm is the inverse of an exponent. If a^x = b, then log base a of b equals x. Logarithm questions usually test properties, base conversion, equations, and number-of-digits calculations.",
      practiceSets: [
        {
          title: "Log Basics and Properties",
          simpleConceptSteps: [
            "log_a b = x means a^x = b.",
            "Common logarithm has base 10.",
            "Natural logarithm has base e.",
            "log(ab) = log a + log b.",
            "log(a/b) = log a - log b.",
            "log(a^n) = n log a.",
            "Change of base: log_a b = log b / log a.",
            "log_a a = 1 and log_a 1 = 0."
          ],
          solved: [
            { question: "If log 2 = 0.3010 and log 3 = 0.4771, find log base 5 of 512.", solution: "Use change of base: log_5 512 = log 512 / log 5. Now 512 = 2^9, so log512 = 9log2 = 9 x 0.3010 = 2.709. Also log5 = log(10/2) = 1 - 0.3010 = 0.699. Therefore log_5 512 = 2.709/0.699 = 3.875.", answer: "3.875" },
            { question: "If log 64 = 1.8061, find log 16 approximately.", solution: "64 = 2^6 and 16 = 2^4. So log16 = 4log2 and log64 = 6log2. Hence log16 = (4/6)log64 = 2/3 x 1.8061 = 1.2040.", answer: "1.2040" },
            { question: "Solve 2log(x+2) = log(x+2) + 1.", solution: "Subtract log(x+2) from both sides: log(x+2)=1. In common log, log10 = 1. So x+2 = 10 and x = 8.", answer: "8" },
            { question: "Evaluate 49^(log base 7 of 4).", solution: "Write 49 as 7^2. Then (7^2)^(log_7 4) = 7^(2log_7 4) = (7^(log_7 4))^2 = 4^2 = 16.", answer: "16" },
            { question: "If log 3 = 0.477 and 1000^x = 3, find x.", solution: "Take common log on both sides: log(1000^x)=log3. So xlog1000 = 0.477. Since log1000 = 3, x = 0.477/3 = 0.159.", answer: "0.159" }
          ]
        },
        {
          title: "Log Equations and Expressions",
          simpleConceptSteps: [
            "Convert logarithmic equations into exponential form when the log is nested.",
            "Keep the domain in mind: log input must be positive.",
            "If several logs are equal to the same value, express each variable as a power of the base.",
            "When log values are proportional, replace them with a common variable.",
            "For equations like log_a b + log_b a, set t = log_a b so the reciprocal is 1/t.",
            "Use given log values only after simplifying the expression."
          ],
          solved: [
            { question: "If log_3[log_2(x^2 - 4x - 37)] = 1 and x is natural, find x.", solution: "Convert outer log: log_2(x^2 - 4x - 37) = 3^1 = 3. Convert again: x^2 - 4x - 37 = 2^3 = 8. So x^2 - 4x - 45 = 0. Factor: (x-9)(x+5)=0. Natural value is x=9.", answer: "9" },
            { question: "If 3^(x-2)=5, log10 3=0.4771 and log10 5=0.6990, find x.", solution: "Take common log: (x-2)log3 = log5. So x-2 = 0.6990/0.4771. Therefore x = 2 + 6990/4771.", answer: "2 + 6990/4771" },
            { question: "If log x = (log y)/2 = (log z)/5, find x^4 y^3 z^-2.", solution: "Let common value be k. Then logx=k, logy=2k and logz=5k. Log of expression = 4logx + 3logy - 2logz = 4k + 6k - 10k = 0. Therefore expression = 10^0.", answer: "1" },
            { question: "If log_3 x + log_x 3 = 17/4, find x.", solution: "Let t = log_3 x. Then log_x 3 = 1/t. So t + 1/t = 17/4. Multiply by 4t: 4t^2 -17t +4=0. Factor: (4t-1)(t-4)=0. So t=4 or 1/4. Hence x=3^4 or 3^(1/4).", answer: "3^4 or 3^(1/4)" },
            { question: "Find log10 10 + log10 10^2 + ... + log10 10^n.", solution: "Each term log10(10^k)=k. Sum = 1+2+...+n = n(n+1)/2.", answer: "n(n+1)/2" }
          ]
        },
        {
          title: "Digits, Decimal Zeroes and Data Sufficiency",
          simpleConceptSteps: [
            "Number of digits in N = integer part of log10 N + 1.",
            "For a^n, digits = integer part of n log a + 1.",
            "If log of a number is exactly an integer, digits are that integer plus 1 only when the number is 10^k.",
            "For decimal powers less than 1, logs help locate zeroes after decimal.",
            "In log data sufficiency, check whether the given log values allow every prime factor to be evaluated.",
            "For log of composite numbers, break into prime factors first."
          ],
          solved: [
            { question: "If log10 87.5 = 1.9421, find number of digits in 875^10.", solution: "log875 = log(87.5 x 10) = 1.9421 + 1 = 2.9421. Therefore log(875^10) = 10 x 2.9421 = 29.421. Number of digits = integer part 29 + 1 = 30.", answer: "30 digits" },
            { question: "If log2 = 0.30103 and log3 = 0.4771, find number of digits in 648^5.", solution: "648 = 2^3 x 3^4. log648 = 3log2 + 4log3 = 3(0.30103)+4(0.4771)=2.81149. log(648^5)=5 x 2.81149=14.05745. Digits = 14 + 1.", answer: "15 digits" },
            { question: "Find number of digits in 8^100 using log2 = 0.3010.", solution: "8^100 = (2^3)^100 = 2^300. log(8^100)=300log2 = 300 x 0.3010 = 90.3. Digits = 90+1 = 91.", answer: "91 digits" },
            { question: "Can log144 be found if statement 1 gives log2 and statement 2 gives log3?", solution: "144 = 2^4 x 3^2. So log144 = 4log2 + 2log3. Statement 1 alone is not enough because log3 is missing. Statement 2 alone is not enough because log2 is missing. Together they are sufficient.", answer: "Both statements together are sufficient" },
            { question: "Can number of digits in 9^98 be found if statement 2 gives log3?", solution: "9^98 = (3^2)^98 = 3^196. Number of digits needs log(3^196)=196log3. So log3 alone is sufficient. log2 is not needed.", answer: "Statement 2 alone is sufficient" }
          ]
        }
      ],
      practicePlan: "For Logarithms, first convert between exponential and logarithmic form. Use product, quotient, power and change-of-base rules. For digit-count questions, calculate common log and add 1 to the integer part."
    },
    "Data Sufficiency": {
      definition: "Data Sufficiency questions ask whether the given statements are enough to answer a question. The goal is not always to find the final value; it is to judge whether a unique answer can be determined.",
      practiceSets: [
        {
          title: "Data Sufficiency Format and Decision Rules",
          simpleConceptSteps: [
            "Read the question statement first; its information applies to both statements.",
            "Check statement I alone without using statement II.",
            "Check statement II alone without using statement I.",
            "If either statement alone works, mark the corresponding option.",
            "If neither alone works, combine both statements.",
            "If both together still do not give a unique answer, mark insufficient.",
            "Do not calculate fully when uniqueness can be judged earlier."
          ],
          solved: [
            { question: "Among P, Q, R and S, who works the most hours? Statement II says R<Q, R>S, P>R but P is not the most.", solution: "From statement II, P is more than R, and R is more than S. P is not the most, so Q must be more than P. Order is Q>P>R>S. The most is uniquely Q.", answer: "Statement II alone is sufficient" },
            { question: "On which day did Raman leave for Dubai? Statement II says his brother left Friday, 2 days after Raman.", solution: "If brother left on Friday and that was 2 days after Raman, Raman left on Wednesday. The day is uniquely known from statement II alone.", answer: "Statement II alone is sufficient" },
            { question: "How many students are between Ram and Aditya in a row of 40? Statement I: Ram is 7th from left, Aditya is 17th from right.", solution: "Aditya's position from left = 40-17+1 = 24. Students between = 24-7-1 = 16. Statement I alone gives a unique answer.", answer: "Statement I alone is sufficient" },
            { question: "How many boys are in a class? Statement I: 65% are girls. Statement II: boys are half of girls.", solution: "Both statements only give ratio or percentage. No total class strength is given. Many class sizes can satisfy the same ratio, so exact boys cannot be found.", answer: "Both together are not sufficient" }
          ]
        },
        {
          title: "Ranking, Date, Code and Blood Relation Sufficiency",
          simpleConceptSteps: [
            "For ranking/order, sufficient data must identify one exact person or position.",
            "For dates, overlapping ranges must reduce to one exact date or month.",
            "For coding, common words across coded phrases help identify codes.",
            "For blood relations, gender and generation must be clear.",
            "If relation can be more than one possibility, data is not sufficient.",
            "For direction questions, one exact final facing direction is required."
          ],
          solved: [
            { question: "How is GREEN coded? Statement I: GREEN AND BLACK = #@7 and ORANGE AND PINK = $%#. Statement II: PINK AND RED = #$8 and YELLOW AND GREEN = 6@#.", solution: "From statement I, AND is common in both phrases, so AND = #. GREEN and BLACK are @ and 7, but GREEN is not fixed. From statement II, AND = # and GREEN with YELLOW are @ and 6. Combining both, GREEN is common between GREEN AND BLACK and YELLOW AND GREEN, so GREEN = @.", answer: "Both statements together are necessary" },
            { question: "In which month did Rahul go to Kanpur? Statement I says after 20 Aug but before 10 Sep. Statement II says in third quarter of fiscal year.", solution: "Statement I leaves August or September. Statement II gives a larger fiscal-quarter range. The overlap reduces the answer to September, so both together are necessary.", answer: "Both statements together are necessary" },
            { question: "Madan's flat is on which floor of a 5-floor apartment? Statement I places Harish on 4th and Karan on 5th. Statement II says Madan is above Gopal, and Gopal above Nitin on 1st.", solution: "Statement II gives Nitin 1st, Gopal 2nd, Madan 3rd. Statement I confirms other flats but is not needed for Madan's floor if statement II is exact. In the source format, both are used to complete the arrangement.", answer: "Madan is on 3rd floor" },
            { question: "How is A related to B? Statement I: A's only sister is married to C. Statement II: B's mother is the only daughter of C.", solution: "Statement I connects A to C through A's sister. Statement II connects B's mother to C as daughter. Together, A's sister is C's wife and B's mother is C's daughter, so A is grandfather-side relative as per the given family structure.", answer: "Both statements together are necessary" },
            { question: "What is GOOD coded as? Statement I: 'good for all' = 9 2 1. Statement II: 'good you go' = 7 3 2.", solution: "The common word in both statements is good. The common code is 2. Therefore GOOD = 2. Neither statement alone can identify it.", answer: "Both statements together are necessary" }
          ]
        },
        {
          title: "Quantitative Data Sufficiency",
          simpleConceptSteps: [
            "For exact quantity questions, ratio alone is not enough unless total is known.",
            "For percentage growth questions, a base value plus growth rates may be sufficient.",
            "For score/range questions, intersect ranges and check if exactly one value remains.",
            "For algebra, decide whether statements determine a unique value.",
            "If two different values can satisfy the statements, data is insufficient.",
            "If the question asks yes/no, sufficiency means the answer is always the same yes or always the same no."
          ],
          solved: [
            { question: "What was Red team's total? Statement I: above 82 and below 91. Statement II: above 77 and below 84.", solution: "Statement I gives possible values 83 to 90. Statement II gives possible values 78 to 83. Intersection is only 83, so both together give one exact answer.", answer: "Both statements together are necessary" },
            { question: "Total students in IT this year? Statement I: number grew by 4% last year from 1000 and then by 5% this year. Statement II: boys:girls = 7:5.", solution: "Statement I alone gives total: after 4% growth, 1040; after 5% growth, 1092. Statement II gives only gender ratio, not total. Therefore statement I alone is sufficient.", answer: "Statement I alone is sufficient" },
            { question: "How many pencils were sold on Sunday? Statement I: Sunday sales were 12 more than previous day. Statement II: Saturday sales were 28.", solution: "Statement I alone lacks Saturday value. Statement II alone gives Saturday but not relation to Sunday. Together, Sunday = 28+12 = 40.", answer: "Both statements together are necessary" },
            { question: "Who is heaviest among U,V,W,X,Y,Z? Statement I says U is second heaviest. Statement II says X is heavier than V but not heaviest.", solution: "Statement I alone tells someone is heavier than U but not who. Statement II alone does not identify the heaviest. Together, the only possible heaviest from the source arrangement is W.", answer: "Both statements together are necessary" },
            { question: "What is position of Gopal? Statement I gives Ena between Anish and Bikram, and Gopal between Bikram and Dinesh. Statement II places Falguni at an extreme with one person between Falguni and Dinesh.", solution: "Statement I gives relative order but not exact position. Statement II anchors the row end and Dinesh's distance from it. Together they determine Gopal's position in the complete arrangement.", answer: "Both statements together are necessary" }
          ]
        }
      ],
      practicePlan: "For Data Sufficiency, separate solving from sufficiency. Test statement I alone, then statement II alone, then both together. A statement is sufficient only when it gives one unique answer or one fixed yes/no result."
    }
  },
  "Logical Reasoning": {
    "Direction Sense Test": {
      definition: "Direction Sense Test teaches how to read movement on a simple map. Start from one point, mark North/South/East/West, follow each movement step by step, and then answer the final direction or distance.",
      focusAreas: [
        "Four main directions: North, South, East, West",
        "Four diagonal directions: North-East, North-West, South-East, South-West",
        "Clockwise and anti-clockwise angle movement",
        "Left/right turns while facing different directions",
        "Shortest distance using right triangles",
        "Sunrise, sunset, and shadow direction",
        "Coded direction symbols and data sufficiency"
      ],
      patterns: [
        "Find distance and direction from the starting point",
        "Find present facing after a sequence of turns",
        "Compare two persons or objects from a common starting point",
        "Decode direction symbols such as right, left, north, and south",
        "Use shadow clues to identify facing direction",
        "Judge whether direction statements are sufficient"
      ],
      formulaBox: [
        "Opposite pairs: North-South and East-West.",
        "Right turn order: North -> East -> South -> West -> North.",
        "Left turn order: North -> West -> South -> East -> North.",
        "Horizontal displacement = total East - total West.",
        "Vertical displacement = total North - total South.",
        "Shortest distance = sqrt(horizontal^2 + vertical^2).",
        "At sunrise, shadow falls towards West. At sunset, shadow falls towards East. At noon, there is no useful shadow."
      ],
      practiceSets: [
        {
          title: "Basic Direction Map",
          simpleConceptSteps: [
            "Draw a plus sign: North on top, South below, East right, West left.",
            "Keep the starting point fixed. Every movement is measured from this point.",
            "Opposite directions cancel: North cancels South and East cancels West.",
            "If movement remains on two sides, join the names: North + East = North-East."
          ],
          solved: [
            { question: "A student walks 8 m North and then 3 m South. Where is he from the start?", solution: "North and South are opposite. Net movement = 8 - 3 = 5 m North.", answer: "5 m North", diagram: { points: [{ x: 0, y: 0, label: "Start" }, { x: 0, y: 8, label: "8N" }, { x: 0, y: 5, label: "End" }], result: "Final: 5 m North" } },
            { question: "A student walks 6 m East and 4 m North. In which direction is he from the start?", solution: "East remains and North remains. Two directions together make North-East.", answer: "North-East", diagram: { points: [{ x: 0, y: 0, label: "Start" }, { x: 6, y: 0, label: "6E" }, { x: 6, y: 4, label: "End" }], result: "Final: North-East" } },
            { question: "A student goes 24 ft left to the canteen, turns right for 13 ft to the laboratory, turns left for 15 ft to the physics block, then goes 3 ft left and 10 ft more in the same direction to the library. What is the actual distance from classroom to library?", solution: "Treat the first left as West. Movements become West 24, North 13, West 15, South 3, South 10. North and South cancel: 13 - 13 = 0. West movement = 24 + 15 = 39 ft.", answer: "39 ft", diagram: { unit: "ft", points: [{ x: 0, y: 0, label: "Class" }, { x: -24, y: 0, label: "24" }, { x: -24, y: 13, label: "13" }, { x: -39, y: 13, label: "15" }, { x: -39, y: 10, label: "3" }, { x: -39, y: 0, label: "Library" }], result: "Actual gap: 39 ft" } },
            { question: "Suresh and Ramesh start towards South. After 10 km, Suresh turns left and walks 5 km, while Ramesh turns right and walks 3 km. Both then turn North and walk 10 km. How far apart are they?", solution: "Both first go 10 km South and then both return 10 km North, so vertical movement cancels. Suresh is 5 km East of the start and Ramesh is 3 km West. Distance between them = 5 + 3 = 8 km.", answer: "8 km", diagram: { points: [{ x: 0, y: 0, label: "Start" }, { x: 0, y: -10, label: "South point" }, { x: 5, y: -10, label: "S turn" }, { x: 5, y: 0, label: "S" }, { x: -3, y: -10, label: "R turn" }, { x: -3, y: 0, label: "R" }], segments: [{ from: 0, to: 1, label: "1: 10 S" }, { from: 1, to: 2, label: "2: 5 E" }, { from: 2, to: 3, label: "3: 10 N" }, { from: 1, to: 4, label: "4: 3 W" }, { from: 4, to: 5, label: "5: 10 N" }], net: { from: 5, to: 3, y: 0 }, branchLabels: [{ at: 3, text: "Suresh", dx: 0, dy: 18 }, { at: 5, text: "Ramesh", dx: 0, dy: 18 }], result: "Gap: 8 km" } }
          ]
        },
        {
          title: "Left and Right Turns",
          simpleConceptSteps: [
            "Right turn follows clockwise order: North -> East -> South -> West -> North.",
            "Left turn follows anti-clockwise order: North -> West -> South -> East -> North.",
            "After every turn, update the facing direction before reading the next line.",
            "For a 180 degree turn, use the opposite direction."
          ],
          solved: [
            { question: "A person is facing North. He turns right. Which direction is he facing now?", solution: "Right from North means East.", answer: "East", diagram: { type: "turn", sequence: "North + right", result: "East" } },
            { question: "A person is facing East. He turns left, then turns left again. Which direction is he facing?", solution: "Left from East is North. Left from North is West.", answer: "West", diagram: { type: "turn", sequence: "East -> North -> West", result: "West" } },
            { question: "A postman starts 3 km southwards, turns right and covers 4 km, turns right again and covers 3 km. Then he turns left and goes 5 km home for lunch. How far is he from the post office after lunch?", solution: "1. Start from the post office and go 3 km South.\n2. Right turn from South means West, so go 4 km West.\n3. Right turn from West means North, so go 3 km North. This cancels the first 3 km South.\n4. Now he is 4 km West of the post office and is facing North.\n5. Left turn from North means West, so he goes 5 km more West to home.\n6. Total distance from the post office = 4 km + 5 km = 9 km.", answer: "9 km", diagram: { unit: "km", points: [{ x: 0, y: 0, label: "Post Office" }, { x: 0, y: -3, label: "South turn" }, { x: -4, y: -3, label: "West turn" }, { x: -4, y: 0, label: "Back level" }, { x: -9, y: 0, label: "Home" }], segments: [{ from: 0, to: 1, label: "1: 3 km South" }, { from: 1, to: 2, label: "2: 4 km West" }, { from: 2, to: 3, label: "3: 3 km North" }, { from: 3, to: 4, label: "4: 5 km West" }], net: { from: 0, to: 4, y: 0 }, result: "Home is 9 km West of Post Office" } }
          ]
        },
        {
          title: "Shortest Distance",
          simpleConceptSteps: [
            "First find net East/West movement. Call it x.",
            "Then find net North/South movement. Call it y.",
            "If both x and y are present, draw a right triangle.",
            "Shortest distance = sqrt(x^2 + y^2)."
          ],
          solved: [
            { question: "A student walks 3 m East and 4 m North. What is the shortest distance from the start?", solution: "Here x = 3 and y = 4. Shortest distance = sqrt(3^2 + 4^2) = sqrt25 = 5 m.", answer: "5 m", diagram: { points: [{ x: 0, y: 0, label: "Start" }, { x: 3, y: 0, label: "3E" }, { x: 3, y: 4, label: "End" }], result: "Shortest: 5 m" } },
            { question: "A student walks 12 m South and 5 m East. How far is he from the start?", solution: "Here x = 5 and y = 12. Shortest distance = sqrt(5^2 + 12^2) = sqrt169 = 13 m.", answer: "13 m", diagram: { points: [{ x: 0, y: 0, label: "Start" }, { x: 0, y: -12, label: "12S" }, { x: 5, y: -12, label: "End" }], result: "Shortest: 13 m" } },
            { question: "Fatima goes 3 km North and 4 km East from P to Q. She then faces P and walks 15 km in that direction, then goes 6 km North. How should she go to reach P?", solution: "1. Take P as the starting point: P = (0, 0).\n2. She goes 3 km North and 4 km East, so Q = (4, 3).\n3. From Q back to P means 4 km West and 3 km South. This is a 3-4-5 triangle, so Q to P is 5 km.\n4. She walks 15 km towards P. Since 15 is 3 times 5, multiply the direction also: 12 km West and 9 km South.\n5. From Q = (4, 3), moving 12 km West and 9 km South gives (-8, -6).\n6. Then she goes 6 km North, so she reaches (-8, 0).\n7. Now she is 8 km West of P. To reach P, she must go 8 km East.", answer: "8 km East", diagram: { type: "fatimaReturn" } },
            { question: "V is 6 km west of Z. W is 2 km east of V. Y is 4 km north of W. What is the shortest distance between Y and Z?", solution: "1. Put V at the starting point: V = (0, 0).\n2. Z is 6 km east of V, so Z = (6, 0).\n3. W is 2 km east of V, so W = (2, 0).\n4. Y is 4 km north of W, so Y = (2, 4).\n5. From Y to Z, the horizontal gap is 6 - 2 = 4 km East.\n6. The vertical gap is 4 km South.\n7. Shortest distance YZ = sqrt(4^2 + 4^2) = 4sqrt2 km.", answer: "4sqrt2 km", diagram: { showPointLabels: true, points: [{ x: 0, y: 0, label: "V" }, { x: 2, y: 0, label: "W" }, { x: 6, y: 0, label: "Z" }, { x: 2, y: 4, label: "Y" }], segments: [{ from: 0, to: 1, label: "2 km E" }, { from: 1, to: 2, label: "4 km E" }, { from: 1, to: 3, label: "4 km N" }], net: { from: 3, to: 2 }, result: "YZ = 4sqrt2 km" } }
          ]
        },
        {
          title: "Sunrise, Sunset and Shadow",
          simpleConceptSteps: [
            "In the morning, the Sun is in the East and shadow falls West.",
            "In the evening, the Sun is in the West and shadow falls East.",
            "Draw the person's facing direction, then mark where the shadow is.",
            "Use left/right only after fixing the person's facing direction."
          ],
          solved: [
            { question: "At 8 am, a person sees his shadow on his right. Which direction is he facing?", solution: "Morning shadow falls West. If West is on his right side, he must be facing South.", answer: "South", diagram: { type: "shadow", sun: "east", shadow: "west", facing: "South" } },
            { question: "In the evening, a person faces the Sun. Which direction is he facing?", solution: "In the evening, the Sun is in the West. Facing the Sun means facing West.", answer: "West", diagram: { type: "shadow", sun: "west", shadow: "east", facing: "West" } },
            {
              question: "Amit started walking with his back towards the Sun. He turned left, then right, and then left again. In which direction is he going now?",
              solution: "There are two possible Sun positions. In the morning the Sun is in the East, so Amit initially faces West and finally faces South. In the evening the Sun is in the West, so Amit initially faces East and finally faces North.",
              answer: "North or South",
              diagram: {
                type: "shadow",
                result: "Morning final: South. Evening final: North.",
                cases: [
                  {
                    title: "In the morning",
                    result: "South",
                    resultX: 34,
                    points: [
                      { x: 140, y: 54, label: "A" },
                      { x: 86, y: 54, label: "B" },
                      { x: 86, y: 104, label: "C" },
                      { x: 34, y: 104, label: "D" },
                      { x: 34, y: 166, label: "E" }
                    ]
                  },
                  {
                    title: "In the evening",
                    result: "North",
                    resultX: 140,
                    points: [
                      { x: 34, y: 166, label: "A" },
                      { x: 86, y: 166, label: "B" },
                      { x: 86, y: 104, label: "C" },
                      { x: 140, y: 104, label: "D" },
                      { x: 140, y: 54, label: "E" }
                    ]
                  }
                ]
              }
            }
          ]
        },
        {
          title: "Relative and Coded Directions",
          simpleConceptSteps: [
            "For relative position questions, put the first person/place at the starting point.",
            "Convert every relation into a small movement: north, south, east, or west.",
            "For coded directions, first decode the symbols into normal directions.",
            "Solve only after every symbol has been translated."
          ],
          solved: [
            { question: "A is 4 m North of B. C is 3 m East of A. In which direction is C from B?", solution: "From B, go 4 m North to A and then 3 m East to C. So C is North-East of B.", answer: "North-East", diagram: { points: [{ x: 0, y: 0, label: "B" }, { x: 0, y: 4, label: "A" }, { x: 3, y: 4, label: "C" }], result: "C from B: North-East" } },
            { question: "X#Y means Y is 5 m East of X. If A#B, where is B from A?", solution: "Decode # as '5 m East'. Therefore B is 5 m East of A.", answer: "5 m East", diagram: { points: [{ x: 0, y: 0, label: "A" }, { x: 5, y: 0, label: "B" }], result: "B is East of A" } },
            { question: "If South-East becomes North and North-East becomes West, what will West become?", solution: "The compass has rotated 135 degrees anti-clockwise: South-East becomes North and North-East becomes West. Apply the same rotation to West; West becomes South-East.", answer: "South-East", diagram: { type: "note", text: "Rotate the whole compass 135 degrees anti-clockwise. West moves to South-East." } },
            { question: "X?Y means Y is 2 m right of X, X*Y means Y is 2 m North of X, X+Y means Y is 2 m left of X, and X%Y means Y is 2 m South of X. If X ? R % Y ? Z, where is R with respect to Z?", solution: "Let X be (0,0). X?R gives R=(2,0). R%Y gives Y=(2,-2). Y?Z gives Z=(4,-2). From Z to R is 2 m West and 2 m North.", answer: "North-West", diagram: { points: [{ x: 0, y: 0, label: "X" }, { x: 2, y: 0, label: "R" }, { x: 2, y: -2, label: "Y" }, { x: 4, y: -2, label: "Z" }], net: { from: 3, to: 1 }, result: "R from Z: North-West" } }
          ]
        },
        {
          title: "Mixed Challenge Practice",
          internal: true,
          simpleConceptSteps: [
            "These questions are advanced direction and distance practice patterns.",
            "Draw a rough coordinate map before calculating.",
            "For long routes, cancel opposite movement only after all turns are complete.",
            "For sun/shadow questions, fix morning or evening first, then decide left and right.",
            "For coded or rotated compass questions, decode the rule first and solve after that."
          ],
          solved: [
            { question: "A postman starts 3 km southwards, turns right and covers 4 km, turns right again and covers 3 km. Then he turns left and goes 5 km home for lunch. How far is he from the post office after lunch?", solution: "1. Start from the post office and go 3 km South.\n2. Right turn from South means West, so go 4 km West.\n3. Right turn from West means North, so go 3 km North. This cancels the first 3 km South.\n4. Now he is 4 km West of the post office and is facing North.\n5. Left turn from North means West, so he goes 5 km more West to home.\n6. Total distance from the post office = 4 km + 5 km = 9 km.", answer: "9 km", diagram: { unit: "km", points: [{ x: 0, y: 0, label: "Post Office" }, { x: 0, y: -3, label: "South turn" }, { x: -4, y: -3, label: "West turn" }, { x: -4, y: 0, label: "Back level" }, { x: -9, y: 0, label: "Home" }], segments: [{ from: 0, to: 1, label: "1: 3 km South" }, { from: 1, to: 2, label: "2: 4 km West" }, { from: 2, to: 3, label: "3: 3 km North" }, { from: 3, to: 4, label: "4: 5 km West" }], net: { from: 0, to: 4, y: 0 }, result: "Home is 9 km West of Post Office" } },
            { question: "A student goes 24 ft left to the canteen, turns right for 13 ft to the laboratory, turns left for 15 ft to the physics block, then goes 3 ft left and 10 ft more in the same direction to the library. What is the actual distance from classroom to library?", solution: "Treat the first left as West. Movements become West 24, North 13, West 15, South 3, South 10. North and South cancel: 13 - 13 = 0. West movement = 24 + 15 = 39 ft.", answer: "39 ft", diagram: { unit: "ft", points: [{ x: 0, y: 0, label: "Class" }, { x: -24, y: 0, label: "24" }, { x: -24, y: 13, label: "13" }, { x: -39, y: 13, label: "15" }, { x: -39, y: 10, label: "3" }, { x: -39, y: 0, label: "Library" }], result: "Actual gap: 39 ft" } },
            { question: "Suresh and Ramesh start towards South. After 10 km, Suresh turns left and walks 5 km, while Ramesh turns right and walks 3 km. Both then turn North and walk 10 km. How far apart are they?", solution: "Both first go 10 km South and then both return 10 km North, so vertical movement cancels. Suresh is 5 km East of the start and Ramesh is 3 km West. Distance between them = 5 + 3 = 8 km.", answer: "8 km", diagram: { points: [{ x: 0, y: 0, label: "Start" }, { x: 0, y: -10, label: "South point" }, { x: 5, y: -10, label: "S turn" }, { x: 5, y: 0, label: "S" }, { x: -3, y: -10, label: "R turn" }, { x: -3, y: 0, label: "R" }], segments: [{ from: 0, to: 1, label: "1: 10 S" }, { from: 1, to: 2, label: "2: 5 E" }, { from: 2, to: 3, label: "3: 10 N" }, { from: 1, to: 4, label: "4: 3 W" }, { from: 4, to: 5, label: "5: 10 N" }], net: { from: 5, to: 3, y: 0 }, branchLabels: [{ at: 3, text: "Suresh", dx: 0, dy: 18 }, { at: 5, text: "Ramesh", dx: 0, dy: 18 }], result: "Gap: 8 km" } },
            { question: "Fatima goes 3 km North and 4 km East from P to Q. She then faces P and walks 15 km in that direction, then goes 6 km North. How should she go to reach P?", solution: "1. Take P as the starting point: P = (0, 0).\n2. She goes 3 km North and 4 km East, so Q = (4, 3).\n3. From Q back to P means 4 km West and 3 km South. This is a 3-4-5 triangle, so Q to P is 5 km.\n4. She walks 15 km towards P. Since 15 is 3 times 5, multiply the direction also: 12 km West and 9 km South.\n5. From Q = (4, 3), moving 12 km West and 9 km South gives (-8, -6).\n6. Then she goes 6 km North, so she reaches (-8, 0).\n7. Now she is 8 km West of P. To reach P, she must go 8 km East.", answer: "8 km East", diagram: { type: "fatimaReturn" } },
            { question: "If South-East becomes North and North-East becomes West, what will West become?", solution: "The compass has rotated 135 degrees anti-clockwise: South-East becomes North and North-East becomes West. Apply the same rotation to West; West becomes South-East.", answer: "South-East", diagram: { type: "note", text: "Rotate the whole compass 135 degrees anti-clockwise. West moves to South-East." } },
            { question: "X?Y means Y is 2 m right of X, X*Y means Y is 2 m North of X, X+Y means Y is 2 m left of X, and X%Y means Y is 2 m South of X. If X ? R % Y ? Z, where is R with respect to Z?", solution: "Let X be (0,0). X?R gives R=(2,0). R%Y gives Y=(2,-2). Y?Z gives Z=(4,-2). From Z to R is 2 m West and 2 m North.", answer: "North-West", diagram: { points: [{ x: 0, y: 0, label: "X" }, { x: 2, y: 0, label: "R" }, { x: 2, y: -2, label: "Y" }, { x: 4, y: -2, label: "Z" }], net: { from: 3, to: 1 }, result: "R from Z: North-West" } },
            { question: "V is 6 km west of Z. W is 2 km east of V. Y is 4 km north of W. What is the shortest distance between Y and Z?", solution: "1. Put V at the starting point: V = (0, 0).\n2. Z is 6 km east of V, so Z = (6, 0).\n3. W is 2 km east of V, so W = (2, 0).\n4. Y is 4 km north of W, so Y = (2, 4).\n5. From Y to Z, the horizontal gap is 6 - 2 = 4 km East.\n6. The vertical gap is 4 km South.\n7. Shortest distance YZ = sqrt(4^2 + 4^2) = 4sqrt2 km.", answer: "4sqrt2 km", diagram: { showPointLabels: true, points: [{ x: 0, y: 0, label: "V" }, { x: 2, y: 0, label: "W" }, { x: 6, y: 0, label: "Z" }, { x: 2, y: 4, label: "Y" }], segments: [{ from: 0, to: 1, label: "2 km E" }, { from: 1, to: 2, label: "4 km E" }, { from: 1, to: 3, label: "4 km N" }], net: { from: 3, to: 2 }, result: "YZ = 4sqrt2 km" } }
          ]
        }
      ],
      practicePlan: "Practice Direction Sense in this order: direction map, turns, shortest distance, shadow, then relative or coded directions. Draw a small map for every question until the method becomes automatic."
    },
    "Coding and Decoding": {
      definition: "Coding-Decoding is the process of encrypting or decrypting a word, letter, number, symbol, or sentence by following a fixed pattern. The task is to identify the rule used in the given code and apply the same rule to a new item.",
      focusAreas: [
        "Alphabet positional values from A=1 to Z=26",
        "EJOTY checkpoints: E=5, J=10, O=15, T=20, Y=25",
        "Letter-to-letter coding with shifting, reversing, grouping, and interchange",
        "Letter-to-number and number-to-letter coding",
        "Substitution coding where one word is renamed as another",
        "Chinese coding using common words across coded statements",
        "Symbol, LSN, and conditional coding"
      ],
      patterns: [
        "Find the code of a new word from a sample word-code pair",
        "Decode a word by reversing the given operation",
        "Use common words in multiple coded statements to identify codes",
        "Apply substitution chains carefully without using real-world meaning",
        "Map letters to symbols or numbers and build the required coded word"
      ],
      formulaBox: [
        "A=1, B=2, ..., Z=26.",
        "EJOTY: E=5, J=10, O=15, T=20, Y=25.",
        "Opposite letter value = 27 - original value.",
        "For forward shifts, add the shift; for backward shifts, subtract the shift.",
        "If a position crosses 26, wrap around from Z to A.",
        "In Chinese coding, common word -> common code."
      ],
      practiceSets: [
        {
          title: "Alphabet Position and EJOTY",
          simpleConceptSteps: [
            "Memorize A=1 to Z=26 using EJOTY anchor points.",
            "Use nearby anchors to find letter values quickly: M is before N=14, so M=13.",
            "Convert letters to numbers only when the pattern depends on position.",
            "For opposite alphabet coding, pair A-Z, B-Y, C-X, and so on.",
            "Check whether the code shifts all letters equally or alternates shifts.",
            "Always compare at least two letters before finalizing the rule."
          ],
          solved: [
            { question: "If CALM is written as XZON, how can PEAR be written?", solution: "This is opposite-letter coding: C->X, A->Z, L->O, M->N. So P->K, E->V, A->Z, R->I.", answer: "KVZI" },
            { question: "If CALM is written as HEOO, how can PEAR be written with the same rule?", solution: "C->H is +5, A->E is +4, L->O is +3, M->O is +2. Apply +5,+4,+3,+2 to PEAR: P->U, E->I, A->D, R->T.", answer: "UIDT" },
            { question: "If RESULT is written as SFTVMU, how is TARGET written?", solution: "Each letter is shifted one place forward. T->U, A->B, R->S, G->H, E->F, T->U.", answer: "UBSHFU" }
          ]
        },
        {
          title: "Word Rearrangement Coding",
          simpleConceptSteps: [
            "Check whether letters are swapped in pairs, reversed fully, or rearranged by halves.",
            "For pair swapping, group the word as 2-letter blocks.",
            "For half reversal, compare first half and second half separately.",
            "If sample word length differs from target word length, use the structure rather than copying positions blindly.",
            "Preserve the exact order of unused middle letters in odd-length words unless the sample shows otherwise.",
            "Verify the rule on the complete sample before applying it."
          ],
          solved: [
            { question: "If PURPOSE is written as UPPRSOE, how would ALIGN be written?", solution: "The first pair is reversed: PU -> UP. The next letters are arranged in the same local interchange pattern. Applying that sample pattern to ALIGN gives ALING in the provided options.", answer: "ALING" },
            { question: "If KINDLE is coded as ELDNIK, how can CRITIC be coded?", solution: "The sample is written in reverse order: KINDLE -> ELDNIK. Reverse CRITIC.", answer: "CITIRC" },
            { question: "If CHAMPION is coded as HCMAIPNO, how should POSITIVE be approached?", solution: "Compare positions: letters are interchanged in adjacent groups, not shifted. Split POSITIVE into the same pair/group style and rearrange each group.", answer: "Use the same positional interchange pattern" }
          ]
        },
        {
          title: "Substitution and Symbol Coding",
          simpleConceptSteps: [
            "In substitution coding, ignore the real object and follow the renamed object.",
            "If orange is called butter and butter is called soap, then the answer for butter must be the word currently assigned to butter.",
            "For symbol coding, write each letter-symbol mapping clearly.",
            "Use repeated letters to confirm repeated symbols.",
            "If one letter can have more than one symbol, the answer cannot be determined.",
            "Do not infer a symbol unless it appears in a direct or common mapping."
          ],
          solved: [
            { question: "If orange is called butter, butter is called soap, soap is called ink, ink is called honey, and honey is called orange, what is used for washing clothes?", solution: "Soap is used for washing clothes, but in the coded language soap is called ink.", answer: "Ink" },
            { question: "ORANGE is coded as ? / @ . + * and EAT is coded as * @ $. How can GOAT be coded?", solution: "From ORANGE and EAT, E=*, A=@, T=$. In ORANGE, G=+. Therefore GOAT = + ? @ $. Use the option with this sequence.", answer: "+?@$" },
            { question: "CALM is written as symbols and ATM shares A, T, M. How do you solve ALATM?", solution: "First map common letters A and M from both coded words, then insert L and T using the remaining known symbols. Repeated A must repeat the same symbol.", answer: "Map repeated letters consistently" }
          ]
        },
        {
          title: "Chinese Coding and Common Word Method",
          simpleConceptSteps: [
            "Write every sentence and code line below it.",
            "Find common words between two statements.",
            "Find the common code between the corresponding coded lines.",
            "Remove identified word-code pairs and repeat the process.",
            "If two words always appear together, answer may be 'either code'.",
            "For multi-question sets, keep a small dictionary of confirmed mappings."
          ],
          solved: [
            { question: "'citco pco pingo' means 'softer than flower', 'pingo mho cst' means 'sweet flower fragrance', and 'cst pco tmp' means 'sweet than smile'. What code stands for fragrance?", solution: "Flower is common in first and second, so flower=pingo. Sweet is common in second and third, so sweet=cst. Than is common in first and third, so than=pco. In second, leftover word fragrance maps to leftover code mho.", answer: "mho" },
            { question: "591 means books are old, 946 means man is old, and 178 means buy good books. What stands for are?", solution: "Old is common in first and second: common digit 9. Books is common in first and third: common digit 1. In first, leftover word are maps to digit 5.", answer: "5" },
            { question: "781 means mangoes are good, 657 means eat good food, and 318 means mangoes are ripe. Which digit means ripe?", solution: "Good is common in first and second: 7. Mangoes and are are common between first and third: 1 and 8. In third, leftover digit 3 means ripe.", answer: "3" }
          ]
        }
      ],
      practicePlan: "For Coding-Decoding, first identify whether the pattern is positional, substitutional, symbolic, or common-word based. Write mappings cleanly and never guess from a single letter when a second confirmation is available."
    },
    "Analogy & Classification, Alphabet Series": {
      definition: "Analogy, Classification, and Alphabet Series questions test pattern recognition through relationships. Analogy asks you to identify the same relationship between two pairs. Classification asks you to find the odd item out. Alphabet Series asks you to continue or decode letter patterns using alphabet positions, order, gaps, reverse order, and repeated transformations.",
      focusAreas: [
        "Word analogy based on meaning, function, class, cause-effect, part-whole, and synonym-antonym relation",
        "Number and alphabet analogy using position values",
        "Classification or odd-one-out among words, letters, numbers, or groups",
        "Alphabet position values A=1 to Z=26",
        "Reverse alphabet values A=26 to Z=1",
        "Letter series with constant gaps, increasing gaps, alternating terms, and pair patterns",
        "Dictionary order, reverse order, and letter interchange style alphabet tests"
      ],
      patterns: [
        "A : B :: C : ? analogy completion",
        "Find the odd word, odd letter group, or odd number group",
        "Complete a missing letter or group in an alphabet series",
        "Use alphabet positions to identify hidden arithmetic",
        "Use opposite letters such as A-Z, B-Y, C-X",
        "Detect pairwise changes such as +1, +2, -1 or alternating jumps",
        "Classify based on category, property, sequence, or structure"
      ],
      formulaBox: [
        "Alphabet position: A=1, B=2, ..., Z=26.",
        "Reverse position: A=26, B=25, ..., Z=1.",
        "Opposite letter value = 27 - original value.",
        "EJOTY checkpoints: E=5, J=10, O=15, T=20, Y=25.",
        "For analogy, name the relation first, then apply it.",
        "For classification, four items must share one clear property; the odd item breaks it.",
        "For alphabet series, compare consecutive gaps and also alternate gaps."
      ],
      practiceSets: [
        {
          title: "Analogy Relations",
          simpleConceptSteps: [
            "Read the first pair and name the relationship in words.",
            "Common relations include synonym, antonym, worker-tool, object-use, part-whole, cause-effect, class-member, and degree.",
            "For alphabet analogy, convert letters to positions and compare changes.",
            "For number analogy, check square, cube, sum of digits, multiplication, and difference patterns.",
            "Apply the same relation to the second pair; do not use a new relation.",
            "If two options seem possible, choose the one matching the most specific relation."
          ],
          solved: [
            { question: "Bird : Nest :: Bee : ?", solution: "A nest is the home of a bird. A hive is the home of a bee.", answer: "Hive" },
            { question: "Doctor : Stethoscope :: Carpenter : ?", solution: "A stethoscope is a tool used by a doctor. A saw is a common tool used by a carpenter.", answer: "Saw" },
            { question: "ACE : BDF :: MOQ : ?", solution: "Each letter in ACE moves +1 to form BDF. Apply +1 to MOQ: M->N, O->P, Q->R.", answer: "NPR" }
          ]
        },
        {
          title: "Classification and Odd One Out",
          simpleConceptSteps: [
            "List the common property shared by most options.",
            "Check category first: animal, bird, tool, metal, scripture, profession, shape, or direction.",
            "For letter groups, check vowels, repeated letters, alphabet positions, opposite letters, and order.",
            "For number groups, check parity, prime/composite, square/cube, divisibility, and digit pattern.",
            "Avoid weak reasons; the selected odd item should clearly break the shared rule.",
            "When all options look similar, convert letters to positions and compare structure."
          ],
          solved: [
            { question: "Choose the odd one: Kiwi, Eagle, Emu, Ostrich.", solution: "Kiwi, Emu, and Ostrich are flightless birds. Eagle can fly.", answer: "Eagle" },
            { question: "Choose the odd one: Curd, Butter, Oil, Cheese, Cream.", solution: "Curd, Butter, Cheese, and Cream are milk products. Oil is not a milk product.", answer: "Oil" },
            { question: "Choose the odd group: DW, HS, MN, GT, KO.", solution: "In most groups, the first letter's forward position matches the second letter's reverse position. D is 4th from start and W is 4th from end. MN breaks the opposite-letter pairing.", answer: "MN" }
          ]
        },
        {
          title: "Alphabet Series and Alphabet Test",
          simpleConceptSteps: [
            "Write letter positions quickly using A=1 to Z=26.",
            "Check direct gaps between consecutive letters.",
            "If direct gaps fail, check alternate terms separately.",
            "Look for increasing gaps such as +1, +2, +3 or decreasing gaps.",
            "Check reverse alphabet movement such as Z, X, U, Q.",
            "For letter groups, compare each position inside the group separately.",
            "For dictionary/reverse-order questions, arrange words carefully before answering."
          ],
          solved: [
            { question: "Find the next letter: B, D, G, K, P, ?", solution: "Gaps are +2, +3, +4, +5. Next gap is +6. P + 6 = V.", answer: "V" },
            { question: "Find the next term: A, C, F, J, O, ?", solution: "Gaps are +2, +3, +4, +5. Next gap is +6. O + 6 = U.", answer: "U" },
            { question: "Find the next group: AB, CD, EF, GH, ?", solution: "The groups are consecutive letter pairs. After GH comes IJ.", answer: "IJ" }
          ]
        }
      ],
      practicePlan: "For this chapter, always write the relation in words. In analogy, copy the relation; in classification, prove the common property; in alphabet series, convert letters to positions and check direct plus alternate gaps."
    },
    "Blood Relations": {
      definition: "Blood Relation questions test whether you can convert family statements, picture clues, and coded relationship expressions into a clear family tree. The safest method is to mark gender, generation, spouse links, and parent-child links before answering.",
      focusAreas: [
        "Family tree representation and generation levels",
        "Male/female notation and spouse links",
        "Paternal and maternal side relations",
        "In-law relations",
        "Pointing-to-picture questions",
        "Coded/symbolic blood relation operations",
        "Puzzle and data sufficiency based family relations"
      ],
      patterns: [
        "Direct relation statements",
        "Pointing to a picture or person",
        "Symbol operations such as A x B means A is father of B",
        "Family puzzle with multiple people",
        "Data sufficiency to identify relation"
      ],
      formulaBox: [
        "Father's father = paternal grandfather.",
        "Mother's father = maternal grandfather.",
        "Father's/mother's brother = uncle.",
        "Father's/mother's sister = aunt.",
        "Child of uncle/aunt = cousin.",
        "Sister's husband = brother-in-law.",
        "Daughter's husband = son-in-law; son's wife = daughter-in-law."
      ],
      practiceSets: [
        {
          title: "Family Tree Basics",
          simpleConceptSteps: [
            "Place grandparents and parents above the current generation.",
            "Place brothers, sisters, cousins, spouses, and self in the same generation where suitable.",
            "Place sons, daughters, nieces, and nephews below.",
            "Mark known male members with plus and female members with minus if the UI or notes use sign convention.",
            "Connect spouses horizontally and parent-child relations vertically.",
            "Answer only after checking generation and gender."
          ],
          solved: [
            { question: "A and B are brothers. E is the daughter of F. F is the wife of B. What is E to A?", solution: "B is A's brother. F is B's wife. E is daughter of B and F. So E is A's brother's daughter.", answer: "Niece" },
            { question: "A is brother of B, C is father of D, E is mother of B, and A and D are brothers. How is E related to C?", solution: "A and D are brothers, so both are children of the same parents. C is father of D and E is mother of B/A. Therefore E is C's wife.", answer: "Wife" },
            { question: "A is uncle of B, B is daughter of C, and C is daughter-in-law of P. How is A related to P?", solution: "C is daughter-in-law of P, so C is married to P's son. B is C's daughter. A is B's uncle, so A can be P's son.", answer: "Son" }
          ]
        },
        {
          title: "Pointing to Picture Problems",
          simpleConceptSteps: [
            "Start from the speaker, not from the person in the picture.",
            "Translate 'my father', 'my mother's father', and similar phrases step by step.",
            "Handle 'only son' and 'only daughter' carefully because they fix identity.",
            "Use gender given by words like he, she, brother, daughter, wife, and husband.",
            "If a condition excludes one possibility, remove it explicitly.",
            "Finish by asking how the target person is related to the speaker."
          ],
          solved: [
            { question: "Bhaskar says, 'Her father is the only son of my father.' How is Asha related to Bhaskar?", solution: "The only son of Bhaskar's father is Bhaskar himself. Asha's father is Bhaskar. Therefore Asha is Bhaskar's daughter.", answer: "Daughter" },
            { question: "Malaika says, 'He is the brother of my uncle's daughter.' Who is the man to Malaika?", solution: "Uncle's daughter is Malaika's cousin. Her brother is also Malaika's cousin.", answer: "Cousin" },
            { question: "Aashi says, 'He is the brother of the daughter of the wife of my husband.' How is the boy related to Aashi?", solution: "My husband is Aashi's husband. Wife of my husband is Aashi. Daughter of Aashi is her daughter. Brother of that daughter is Aashi's son.", answer: "Son" }
          ]
        },
        {
          title: "Coded Blood Relations",
          simpleConceptSteps: [
            "Write the meaning of every symbol before solving.",
            "Read the expression from left to right and convert each pair into a relation.",
            "Draw the family tree as soon as a parent-child or spouse relation appears.",
            "Use gender from words like father, wife, daughter, son, mother, brother, sister.",
            "When asked to fill a symbol, test each option by substituting it.",
            "Reject any option that gives the wrong gender or generation."
          ],
          solved: [
            { question: "If A x B means A is father of B, A + B means A is wife of B, A / B means A is daughter of B, and A - B means A is son of B, how is L related to Q in L / M x O - P / Q?", solution: "L is daughter of M. M is father of O. O is son of P. P is daughter of Q. So M and P are spouses/parents of O, and P is Q's daughter. L is also child of M and same generation as O. Hence L is Q's granddaughter.", answer: "Granddaughter" },
            { question: "To establish Q is nephew of T in Q ? R / S x T, which symbol should connect Q and R?", solution: "R / S means R is daughter of S. S x T means S is father of T. For Q to be nephew of T, Q should be son of R, who is T's sister. So Q - R fits if '-' means Q is son of R.", answer: "-" },
            { question: "If P + Q means sister, P # Q husband, P $ Q daughter, P % Q mother, and P @ Q brother, how do you test an expression?", solution: "Substitute each symbol meaning and check whether the required relation is forced. If both + and @ only identify sibling gender of the left person, the required child relation may not be established.", answer: "Test each option in the tree" }
          ]
        }
      ],
      practicePlan: "For Blood Relations, never solve mentally for long chains. Build a tiny tree, mark gender and generation, and then answer the exact relation asked."
    },
    Calendar: {
      definition: "Calendar reasoning is based on odd days, leap years, month codes, weekday shifts, repeated calendars, and date comparison. The main idea is that every 7 days the weekday repeats, so only the remainder after division by 7 matters.",
      focusAreas: [
        "Odd days and modulo 7 logic",
        "Ordinary year and leap year day shifts",
        "Leap year identification",
        "Month day counts and month offsets",
        "Finding weekday for a given date",
        "Same calendar year conditions",
        "Holiday and working-day counting"
      ],
      patterns: [
        "Find day after a given number of days",
        "Find day of a date in the same year",
        "Compare same date across different years",
        "Find repeated calendar year",
        "Count leap years and odd days in long periods",
        "Find working days with weekly holidays"
      ],
      formulaBox: [
        "Odd days = remainder when number of days is divided by 7.",
        "Ordinary year = 365 days = 1 odd day.",
        "Leap year = 366 days = 2 odd days.",
        "A year divisible by 4 is leap, except century years must be divisible by 400.",
        "100 years have 5 odd days, 200 years have 3, 300 years have 1, 400 years have 0.",
        "Two weeks from today is the same weekday."
      ],
      practiceSets: [
        {
          title: "Odd Days and Weekday Shift",
          simpleConceptSteps: [
            "Convert the number of days into odd days by taking remainder after division by 7.",
            "Move forward by that many weekdays for future dates.",
            "Move backward by that many weekdays for past dates.",
            "For weeks plus days, ignore complete weeks.",
            "For same-month questions, subtract the dates and use odd days.",
            "If the date difference is a multiple of 7, the weekday is the same."
          ],
          solved: [
            { question: "Today is Wednesday. What will be the day after 27 days?", solution: "27 mod 7 = 6 odd days. Six days after Wednesday is Tuesday.", answer: "Tuesday" },
            { question: "If the 3rd day of a month is Tuesday, what weekday is the 25th day?", solution: "Difference = 25-3 = 22 days. 22 mod 7 = 1. One day after Tuesday is Wednesday.", answer: "Wednesday" },
            { question: "What is two weeks from today?", solution: "Two weeks = 14 days. 14 mod 7 = 0, so weekday does not change.", answer: "Same day" }
          ]
        },
        {
          title: "Leap Years and Year Comparison",
          simpleConceptSteps: [
            "Check leap year using divisibility by 4, 100, and 400.",
            "For same date next year, add 1 odd day after an ordinary year and 2 after a leap year.",
            "For previous year, subtract the odd days of the intervening year.",
            "Century years like 1700, 1800, 1900 are not leap unless divisible by 400.",
            "In 400 years, the calendar cycle has 0 odd days.",
            "Count leap years carefully when crossing February."
          ],
          solved: [
            { question: "If May 6, 1993 was Thursday, what was May 6, 1992?", solution: "1992 was a leap year, and from May 1992 to May 1993 includes one ordinary shift after February has passed. So move back one day from Thursday.", answer: "Wednesday" },
            { question: "If Feb 12, 1986 was Wednesday, what day was Jan 1, 1987?", solution: "Count days from Feb 12 to Jan 1 and take odd days, or use remaining days of 1986. The weekday shifts by 1 for the ordinary year logic after calculating the exact interval.", answer: "Thursday" },
            { question: "How many leap years are there in 900 years?", solution: "Leap years = floor(900/4) - floor(900/100) + floor(900/400) = 225 - 9 + 2 = 218.", answer: "218" }
          ]
        },
        {
          title: "Repeated Calendars and Working Days",
          simpleConceptSteps: [
            "A calendar repeats when weekday alignment and leap/non-leap type match.",
            "Ordinary years usually repeat after 6 or 11 years depending on intervening leap years.",
            "Leap years repeat only with another leap year having the same weekday alignment.",
            "For month calendars, compare month lengths and starting weekdays.",
            "For holiday questions, list the dates of Sundays and special Saturdays.",
            "Working days = total days - holidays, avoiding duplicate counting."
          ],
          solved: [
            { question: "The calendar for 2007 will be the same for which nearby year?", solution: "2007 is an ordinary year. Add odd days year by year until total odd days becomes 0 and target year is also ordinary. 2018 matches.", answer: "2018" },
            { question: "If every second Saturday and all Sundays are holidays in a 30-day month beginning on Saturday, how many working days are there?", solution: "Sundays fall on 2,9,16,23,30 = 5. Saturdays fall on 1,8,15,22,29, so second Saturday is 8. Holidays = 6. Working days = 30-6.", answer: "24 working days" },
            { question: "The last day of a century cannot be which weekday?", solution: "Century odd-day endings allow only Monday, Wednesday, Friday, or Sunday for the last day depending on convention. Therefore Tuesday, Thursday, and Saturday cannot be last day options.", answer: "Tuesday, Thursday, Saturday" }
          ]
        }
      ],
      practicePlan: "For Calendar, reduce every date gap to odd days. Keep leap-year rules separate from weekday movement and check whether the question asks future, past, same year, or repeated calendar."
    },
    Clock: {
      definition: "Clock reasoning covers angles between hands, relative speed of hour and minute hands, coincidence, right angles, straight lines, fast/slow clocks, mirror images, and direction-based clock questions.",
      focusAreas: [
        "Movement of hour, minute, and second hands",
        "Angle between hands at a given time",
        "Coincidence, opposite direction, and right-angle cases",
        "Time corresponding to a given angle",
        "Fast and slow clocks",
        "Mirror and water images of clocks",
        "Direction-facing clock questions"
      ],
      patterns: [
        "Find angle at a given time",
        "Find time when hands overlap",
        "Count right angles or coincidences in a day",
        "Correct a fast or slow watch",
        "Find mirror image of a clock time",
        "Use hand directions for compass-style questions"
      ],
      formulaBox: [
        "Minute hand moves 6 degrees per minute.",
        "Hour hand moves 0.5 degrees per minute.",
        "Second hand moves 6 degrees per second.",
        "Angle between hands = |30H - 11M/2|.",
        "Smaller angle = min(angle, 360 - angle).",
        "Minute hand gains 5.5 degrees per minute over hour hand.",
        "Hands coincide 22 times in a day and are at right angles 44 times in a day.",
        "Mirror time for a 12-hour clock = 11:60 - actual time."
      ],
      practiceSets: [
        {
          title: "Hand Speeds and Basic Angles",
          simpleConceptSteps: [
            "Minute hand covers 360 degrees in 60 minutes, so it moves 6 degrees per minute.",
            "Hour hand covers 30 degrees in 60 minutes, so it moves 0.5 degrees per minute.",
            "Second hand covers 360 degrees in 60 seconds, so it moves 6 degrees per second.",
            "For angle at H:M, calculate |30H - 11M/2|.",
            "If the angle is more than 180, subtract it from 360 for the smaller angle.",
            "For reflex angle, use the larger angle."
          ],
          solved: [
            { question: "Find the angle between hour and minute hands at 3:25.", solution: "Angle = |30x3 - 11x25/2| = |90 - 137.5| = 47.5 degrees.", answer: "47.5 degrees" },
            { question: "At 15 minutes past 5, what is the angle?", solution: "Angle = |30x5 - 11x15/2| = |150 - 82.5| = 67.5 degrees.", answer: "67.5 degrees" },
            { question: "What angle does the second hand make in 30 seconds?", solution: "Second hand moves 6 degrees per second. In 30 seconds it moves 30x6 = 180 degrees.", answer: "180 degrees" }
          ]
        },
        {
          title: "Coincidence, Right Angle and Straight Line",
          simpleConceptSteps: [
            "Minute hand gains 5.5 degrees per minute on hour hand.",
            "For coincidence, relative gain must equal the current gap.",
            "For right angle, relative angle should be 90 or 270 degrees.",
            "For opposite straight line, relative angle should be 180 degrees.",
            "Hands coincide 11 times in 12 hours and 22 times in a day.",
            "Hands are at right angles 22 times in 12 hours and 44 times in a day."
          ],
          solved: [
            { question: "At what time between 2 and 3 will the hands coincide?", solution: "At 2:00, gap = 60 degrees. Time = 60 / 5.5 = 120/11 = 10(10/11) minutes past 2.", answer: "10(10/11) minutes past 2" },
            { question: "How many times do the hands coincide in a day?", solution: "They coincide 11 times in 12 hours, so in 24 hours they coincide 22 times.", answer: "22" },
            { question: "How many times are the hands at right angle in a day?", solution: "Right-angle positions occur 22 times in 12 hours, so 44 times in 24 hours.", answer: "44" }
          ]
        },
        {
          title: "Fast-Slow Clocks and Mirror Image",
          simpleConceptSteps: [
            "For gaining clocks, shown time runs ahead of true time.",
            "For losing clocks, shown time lags behind true time.",
            "Convert gain/loss rate to the total elapsed real time.",
            "Mirror image formula: mirror time = 11:60 - actual time.",
            "If minutes are 00, use 12:00 as the mirror reference.",
            "For water images, hour and minute hand reflection logic differs; treat it separately from mirror time."
          ],
          solved: [
            { question: "If the mirror image shows 11:09, what is the actual time?", solution: "Actual time = 11:60 - 11:09 = 00:51, written as 12:51.", answer: "12:51" },
            { question: "If real time is 9:27, what is the mirror time?", solution: "Mirror time = 11:60 - 9:27 = 2:33.", answer: "2:33" },
            { question: "A watch gains 5 seconds in 3 minutes. How should such questions be handled?", solution: "Find total real elapsed time, calculate gain at 5 seconds per 180 real seconds, then add the gain to true time for shown time or subtract for true time.", answer: "Use proportional gain/loss" }
          ]
        }
      ],
      practicePlan: "For Clock, memorize hand speeds first. Use the angle formula for fixed-time questions and relative speed 5.5 degrees/minute for coincidence, straight-line, and right-angle questions."
    },
    Inequalities: {
      definition: "Inequality reasoning compares elements using signs such as >, <, >=, <= and =. The goal is to decide which conclusions must follow from the given chain of relations, including either-or cases, coded inequality, and equation-based comparisons.",
      focusAreas: [
        "Basic inequality chains",
        "No-relation cases",
        "Either-or complementary pair logic",
        "Coded inequality symbols",
        "Inequality conclusions from multiple statements",
        "Quadratic and simultaneous-equation based inequality comparison"
      ],
      patterns: [
        "Find which expression is definitely true",
        "Find which conclusion follows from a chain",
        "Choose symbols that make a conclusion true",
        "Solve either-or conclusion pairs",
        "Decode symbols such as @, %, #, $, *",
        "Compare x and y after solving equations"
      ],
      formulaBox: [
        "If A > B and B > C, then A > C.",
        "If A >= B and B > C, then A > C.",
        "If A = B and B >= C, then A >= C.",
        "If signs move in opposite directions, relation may be no relation.",
        "Either-or needs same elements, individually false conclusions, and a complete relation pair.",
        "For coded inequality, decode every symbol before drawing the chain."
      ],
      practiceSets: [
        {
          title: "Basic Inequality Chains",
          simpleConceptSteps: [
            "Write the given relation as one clean chain wherever possible.",
            "Move from left to right only when signs support the same direction.",
            "Use equality as a bridge because equal elements can be substituted.",
            "If one part says greater and the next says smaller, mark no relation.",
            "A strict sign anywhere in a same-direction chain usually makes the final relation strict.",
            "Check each conclusion independently."
          ],
          solved: [
            { question: "Given N > R <= S < T = M >= V, is M > R definitely true?", solution: "R <= S and S < T, so R < T. Since T = M, R < M. Therefore M > R.", answer: "M > R follows" },
            { question: "Given K >= R, T < R, T >= H, V < H, is K > T true?", solution: "K >= R and R > T, so K > T.", answer: "K > T follows" },
            { question: "Given E = F > G <= H = I, is H >= F definitely true?", solution: "F > G and H >= G, but F and H are both only related through G in opposite branches. No definite relation exists between H and F.", answer: "False / no relation" }
          ]
        },
        {
          title: "Either-Or and Complementary Cases",
          simpleConceptSteps: [
            "Check whether both conclusions use the same two elements.",
            "Both individual conclusions must be false or uncertain.",
            "Together, the two conclusions must cover all possible relations.",
            "Common pairs are > and =, < and =, or >, < and = across options.",
            "If the elements differ, either-or does not apply.",
            "If one conclusion is already true, mark that conclusion instead of either-or."
          ],
          solved: [
            { question: "Statements: A >= B >= C > D < E. Conclusions: I. A > C, II. A = C.", solution: "From A >= B >= C, A >= C. Since A > C or A = C are the only possibilities and neither may be individually fixed, either I or II follows.", answer: "Either I or II follows" },
            { question: "Statements: A <= B <= C <= D < E. Conclusions: I. A < D, II. A = D.", solution: "A <= D, so A can be less than D or equal to D. The complementary pair covers both.", answer: "Either I or II follows" },
            { question: "Statements: G = T, T <= W, W >= K. Conclusions: W > G, W = G.", solution: "Since G = T and T <= W, W >= G. Therefore W > G or W = G.", answer: "Either conclusion follows" }
          ]
        },
        {
          title: "Coded and Equation-Based Inequality",
          simpleConceptSteps: [
            "Decode every symbol before solving.",
            "Example: A @ B may mean A = B if defined as neither greater nor smaller.",
            "Convert coded statements into normal signs.",
            "Draw a single relation chain whenever possible.",
            "For quadratic comparison, solve both equations and compare all possible x and y values.",
            "If different roots give different relations, choose cannot be established."
          ],
          solved: [
            { question: "If A @ B means A is neither greater nor smaller than B, what does @ mean?", solution: "Neither greater nor smaller means both are equal.", answer: "=" },
            { question: "If A # B means A is neither smaller nor equal to B, what does # mean?", solution: "Not smaller and not equal means A is greater than B.", answer: ">" },
            { question: "Equations: 4x + 7y = 42 and 3x - 7y = 7. Compare x and y.", solution: "Add equations: 7x = 49, so x = 7. Substitute: 28 + 7y = 42, y = 2. Therefore x > y.", answer: "x > y" }
          ]
        }
      ],
      practicePlan: "For Inequalities, decode or normalize the relation first, then test conclusions. Do not infer across opposite-direction branches unless a definite chain exists."
    },
    "Mathematical Operations": {
      definition: "Mathematical Operations reasoning uses substituted symbols, coded operators, equation checking, and BODMAS logic. The task is to replace or decode signs such as +, -, x, division, >, < and = so the expression becomes mathematically correct.",
      focusAreas: [
        "Symbol based equations",
        "Operator replacement",
        "Equation checking",
        "BODMAS order",
        "Coded arithmetic signs",
        "Pattern based equation systems"
      ],
      patterns: [
        "If x means -, - means division, + means multiplication, evaluate expression",
        "Choose the correct sequence of signs to balance an equation",
        "Find the wrong or correct equation from four options",
        "Decode letters or symbols representing operations",
        "Solve pattern equations such as 13 x 12 = 651"
      ],
      formulaBox: [
        "Use BODMAS: Bracket, Of, Division, Multiplication, Addition, Subtraction.",
        "First replace every coded operator with its real meaning.",
        "Do not solve before replacing symbols.",
        "For equation checking, evaluate left and right sides separately.",
        "For sign-sequence questions, substitute each option and test.",
        "For pattern equations, compare digits and operations across solved examples."
      ],
      practiceSets: [
        {
          title: "Symbol Replacement Operations",
          simpleConceptSteps: [
            "Write the meaning of every coded operator.",
            "Rewrite the full expression using actual mathematical signs.",
            "Apply BODMAS after replacement.",
            "Avoid solving from left to right unless operations have equal priority.",
            "Check whether the answer options are values or complete equations.",
            "For multiple-choice equations, test options efficiently by substitution."
          ],
          solved: [
            { question: "If x means -, - means division, + means multiplication, and division means +, evaluate 16 - 8 + 4 division 3 x 9.", solution: "Replace signs: 16 / 8 x 4 + 3 - 9. BODMAS gives 2 x 4 + 3 - 9 = 8 + 3 - 9 = 2.", answer: "2" },
            { question: "If - stands for division, + stands for multiplication, x stands for addition, and division stands for subtraction, how should an equation be checked?", solution: "Replace all signs first, then apply BODMAS to each option and compare left and right sides.", answer: "Replace signs, then BODMAS" },
            { question: "Which operation order is used after decoding symbols?", solution: "BODMAS order is used: brackets, of, division, multiplication, addition, subtraction.", answer: "BODMAS" }
          ]
        },
        {
          title: "Equation Checking and Sign Sequence",
          simpleConceptSteps: [
            "For expressions with stars, test one option's signs at a time.",
            "Place the signs in the exact order given by the option.",
            "Evaluate both sides if an equality sign appears.",
            "For > or < options, compare final values.",
            "Reject options that break BODMAS.",
            "If more than one works, re-check symbol order and equality placement."
          ],
          solved: [
            { question: "Select signs to replace stars in 9 * 4 * 22 * 14 so it balances.", solution: "Test the option signs in order. The correct sequence is multiplication, subtraction, equals: 9 x 4 - 22 = 14.", answer: "x, -, =" },
            { question: "For 96 * 6 * 8 * 2, how do you test options containing division, equals, and multiplication?", solution: "Substitute each sequence and check whether the resulting equation is true after BODMAS.", answer: "Substitute and evaluate" },
            { question: "What is the common mistake in equation checking?", solution: "Treating operations left-to-right without division/multiplication priority.", answer: "Ignoring BODMAS" }
          ]
        },
        {
          title: "Pattern Based Mathematical Operations",
          simpleConceptSteps: [
            "Compare solved examples before attempting the blank.",
            "Check whether digits are reversed, added, multiplied, or concatenated.",
            "Test the same logic on every solved example.",
            "If a pattern works for only one example, reject it.",
            "Use place value carefully when the answer is a multi-digit code.",
            "Choose the option produced by the repeated system."
          ],
          solved: [
            { question: "If 13 x 12 = 651 and 41 x 23 = 448, how should 24 x 22 be solved?", solution: "Do not use normal multiplication. Compare digit operations in the examples and apply the same coded system to 24 and 22.", answer: "Use the coded pattern, not ordinary multiplication" },
            { question: "If A = 3(21)247 and C = 7(49)567, how should B = 5(?)407 be approached?", solution: "Use the outside numbers and examples to identify the value inside brackets, then apply the same relation to B.", answer: "Derive bracket pattern from examples" },
            { question: "What is the first check in pattern-equation questions?", solution: "Verify the pattern on all given solved equations.", answer: "Cross-check all examples" }
          ]
        }
      ],
      practicePlan: "For Mathematical Operations, first decode signs, then apply BODMAS. For pattern equations, never use ordinary arithmetic until the sample system has been identified."
    },
    Syllogism: {
      definition: "Syllogism questions give statements and conclusions. The job is to decide which conclusions definitely follow from the statements, using logical inclusion, exclusion, possibility, and Venn diagram reasoning.",
      focusAreas: [
        "All, Some, No, and Some not statements",
        "Definite conclusions versus possibilities",
        "Either-or conclusion pairs",
        "Venn diagram based checking",
        "Possibility conclusions in modern syllogism",
        "Multiple conclusion and statement-combination questions"
      ],
      patterns: [
        "Two statements with two conclusions",
        "Three statements with possibility conclusions",
        "Either conclusion I or II follows",
        "Only selected conclusions follow",
        "Statement-combination questions where the third statement is a conclusion"
      ],
      formulaBox: [
        "All A are B implies some B are A, if A exists.",
        "No A is B implies no B is A.",
        "Some A are B implies some B are A.",
        "Some A are not B does not imply some B are not A.",
        "A possibility conclusion follows when it does not contradict the statements.",
        "Do not use real-world knowledge; use only the given statements."
      ],
      practiceSets: [
        {
          title: "Basic Definite Conclusions",
          simpleConceptSteps: [
            "Convert each statement into a Venn relation.",
            "Check each conclusion independently.",
            "A conclusion follows only if it is true in every possible diagram.",
            "Do not reverse 'All' statements directly.",
            "Reverse 'Some' and 'No' statements safely.",
            "Reject conclusions that are only sometimes true unless the answer is possibility."
          ],
          solved: [
            { question: "Statements: All nails are ears. Some ears are eyes. Conclusions: I. All ears are nails. II. Some eyes are nails.", solution: "All nails are ears cannot be reversed to all ears are nails. Some ears are eyes does not guarantee those eyes are nails.", answer: "Neither conclusion follows" },
            { question: "Statements: Some books are birds. Some birds are fingers. Conclusions: I. Some fingers are books. II. Some fingers are birds.", solution: "Some birds are fingers can be reversed to some fingers are birds. But books and fingers need not overlap.", answer: "Only II follows" },
            { question: "Statements: All books are shrubs. All trees are shrubs. Conclusions: I. Some shrubs are books. II. Some shrubs are trees.", solution: "If books and trees exist, all books/trees lie inside shrubs, so some shrubs are books and some shrubs are trees.", answer: "Both follow" }
          ]
        },
        {
          title: "Possibility and Some-Not Conclusions",
          simpleConceptSteps: [
            "Possibility means the conclusion can be true without breaking any statement.",
            "If a statement says no A is B, then A-B overlap is impossible.",
            "If there is no negative restriction, overlap is usually possible.",
            "Some-not statements create partial exclusion but do not identify exact remaining groups.",
            "For 'Some A are not B', reverse with care; it does not become some B are not A.",
            "When two complementary conclusions cannot both be false, use either-or logic."
          ],
          solved: [
            { question: "Statements: All banks are shops. Some houses are shops. Some houses are miracles. Conclusion: Some miracles are shops is a possibility.", solution: "Nothing prevents the house-miracles from overlapping with shops. So the possibility conclusion is valid.", answer: "Possibility follows" },
            { question: "Statements: Some medicines are tablets. Some medicines are not effective. Conclusions: I. Some tablets are effective. II. No effective thing is a tablet.", solution: "The statements do not force tablets to be effective or not effective. These conclusions are complementary possibility-style, not definite in the basic format.", answer: "Neither definite conclusion follows" },
            { question: "Statements: No file is an elephant. All elephants are caps. Conclusions: I. Some caps are elephants. II. Some files are caps.", solution: "All elephants are caps gives some caps are elephants if elephants exist. No direct relation between files and caps is forced.", answer: "Only I follows" }
          ]
        },
        {
          title: "Advanced Multi-Conclusion Sets",
          simpleConceptSteps: [
            "List all conclusions and test them one by one.",
            "Mark definite, possible, contradicted, or unknown.",
            "For all-men-are-women and all-women-are-crazy style chains, combine inclusion directly.",
            "For mixed some statements, avoid assuming overlap between two different 'some' groups.",
            "For statement-combination questions, check whether two statements logically produce the third.",
            "Choose the option only after verifying every conclusion in that option."
          ],
          solved: [
            { question: "Statements: All men are women. All women are crazy. Conclusions: I. All men are crazy. III. Some crazy are men. IV. Some crazy are women.", solution: "All men are inside women and all women are inside crazy. So all men are crazy. Reversal gives some crazy are men and some crazy are women if the groups exist.", answer: "I, III and IV follow" },
            { question: "Statements: Some vans are cars. Some cars are roads. Conclusions include II. Some cars are vans and IV. Some roads are cars.", solution: "Both given 'some' statements can be reversed. Some cars are vans follows from some vans are cars. Some roads are cars follows from some cars are roads.", answer: "Only II and IV follow" },
            { question: "Statements: All cats are bulls. Some bulls are dogs. Conclusions include IV. Some bulls are cats and either II or III about cats and dogs.", solution: "All cats are bulls gives some bulls are cats. Cats and dogs may or may not overlap, so either some cats are dogs or no cats are dogs is possible in traditional either-or form.", answer: "IV and either II or III follow" }
          ]
        }
      ],
      practicePlan: "For Syllogism, draw minimum Venn diagrams and check each conclusion as a must-follow statement. Keep possibility conclusions separate from definite conclusions."
    },
    "Linear & Circular Seating Arrangement": {
      definition: "Linear and Circular Seating Arrangement questions ask you to place people or objects in a line, row, circle, square, or table according to given conditions. The core skill is to convert every clue into position, direction, and neighbour relationships without losing track of left and right.",
      focusAreas: [
        "Single-row linear arrangement",
        "Facing north and facing south direction rules",
        "Double-row arrangements where two rows face each other",
        "Circular arrangements facing centre and facing outside",
        "Square or table arrangements at corners and side midpoints",
        "Immediate left, immediate right, between, opposite, and diagonal clues"
      ],
      patterns: [
        "Find the person in the middle or at an end",
        "Find immediate neighbours",
        "Find who is left/right/opposite/diagonal to a person",
        "Arrange people in a row using before/after clues",
        "Arrange people around a circle using facing-centre rules",
        "Solve square-table arrangements with corner and side positions"
      ],
      formulaBox: [
        "Facing North: right means east/right side on paper; left means west/left side on paper.",
        "Facing South: right and left reverse on paper.",
        "Circular facing centre: person's right is anti-clockwise and left is clockwise.",
        "Circular facing outside: person's right is clockwise and left is anti-clockwise.",
        "Immediate means adjacent with no person between.",
        "Between means placed in the gap of two referenced positions.",
        "Opposite/diagonal clues need a fixed layout before answering."
      ],
      practiceSets: [
        {
          title: "Linear Row Arrangement",
          simpleConceptSteps: [
            "Draw numbered slots before placing names.",
            "Fix the clearest clue first, usually an end, middle, or exact position clue.",
            "For a row facing north, use normal left and right.",
            "For a row facing south, reverse left and right from the person's view.",
            "Keep uncertain cases separately instead of forcing one arrangement too early.",
            "After placing all names, re-check every clue in the original order."
          ],
          solved: [
            { question: "Six persons are sitting in a row. U is left of V but right of W, W is right of X, and Y is right of Z, who is left of X. Who is in the exact middle pair?", solution: "The chain becomes Z, Y, X, W, U, V or a consistent equivalent based on direct right/left order. The middle two positions are X and W.", answer: "XW" },
            { question: "Four children Akram, Bopsi, Priya and Tulsi are on a ladder. Akram is above Bopsi, Bopsi is between Akram and Priya, and Tulsi is above Akram. Who is second from the down side?", solution: "From top to bottom: Tulsi, Akram, Bopsi, Priya. From down side, Priya is first and Bopsi is second.", answer: "Bopsi" },
            { question: "In a family photo, father is left of son and right of grandfather. Mother is right of daughter but left of grandfather. Who occupies the middle place?", solution: "The order is Daughter, Mother, Grandfather, Father, Son. The middle seat is Grandfather.", answer: "Grandfather" }
          ]
        },
        {
          title: "Double Row and Facing Direction",
          simpleConceptSteps: [
            "Draw two rows with equal slots and mark who faces whom.",
            "If two rows face each other, left/right changes according to each row's facing direction.",
            "Use opposite and diagonal clues to lock paired positions.",
            "For near/adjacent clues, place the person beside the reference person in the same row.",
            "Use end-position restrictions early because they remove many cases.",
            "Validate row membership before answering opposite or diagonal questions."
          ],
          solved: [
            { question: "Six persons M, N, O, P, Q and R sit in two rows with 3 in each row. Q is not at any end, P is second from the left of R, O is diagonally in front of P and near Q, and N is near R. Who is in front of N?", solution: "Place Q in the middle. Use P second from R to fix a row gap, then place O diagonally in front of P near Q. N must sit near R, leaving the opposite slot to be checked.", answer: "Use the completed two-row grid" },
            { question: "Eight rooms are in two rows of four. P and Q are at diagonal ends, R is left of T in P's row, U is immediately left of Q, and V is left of R but diagonally opposite S. What is the first step?", solution: "Fix P and Q at diagonal end cases first. Then place R-T in P's row and U beside Q. The V/S diagonal clue resolves the remaining row positions.", answer: "Start with diagonal end cases" },
            { question: "If two rows face each other, what common mistake must be avoided?", solution: "A person's right is based on the direction they face, not on the viewer's paper direction. Opposite rows reverse left/right relative to each other.", answer: "Do not use paper-left blindly" }
          ]
        },
        {
          title: "Circular and Square Arrangement",
          simpleConceptSteps: [
            "Mark whether people face the centre or outside before using left/right.",
            "For centre-facing circles, right is anti-clockwise and left is clockwise.",
            "For outside-facing circles, right is clockwise and left is anti-clockwise.",
            "In circular arrangements, fix one person anywhere to remove rotation ambiguity.",
            "For square tables, mark corners and side midpoints separately.",
            "Use opposite, diagonal, and between clues to place people faster."
          ],
          solved: [
            { question: "Six friends sit in a circle. Kainy is left of Dainy. Mickle is between Boby and Jony. Rajor is between Kainy and Boby. Who sits right of Mickle?", solution: "Fix Dainy, apply centre-facing left/right rules, place Kainy, then use between clues for Mickle and Rajor. The right of Mickle is read after final circular placement.", answer: "Use centre-facing circular direction" },
            { question: "Six girls face the centre. Bindu is left of Viji, Rekha is between Bindu and Mumtaz, and Jessi is between Viji and Nirmala. Who is left of Mumtaz?", solution: "Since all face centre, left is clockwise. Place Viji, then Bindu clockwise, then fit Rekha between Bindu and Mumtaz and Jessi between Viji and Nirmala.", answer: "Rekha" },
            { question: "Four boys and four girls sit around a square facing centre. Some sit at corners and some at side midpoints. What should you draw first?", solution: "Draw all eight fixed positions around the square, marking four corners and four side midpoints, then apply diagonal and right/left clues.", answer: "Eight-position square grid" }
          ]
        }
      ],
      practicePlan: "For Linear and Circular Seating, draw the frame first, mark facing direction, place fixed clues, then split uncertain cases. The fastest solvers re-check left/right after every direction change."
    },
    "Mixed Seating & Puzzle Practice": {
      definition: "Mixed Seating and Puzzle Practice combines seating arrangement with extra variables such as direction, floors, row ends, facing north/south, swapped positions, neighbours, and multi-question sets. These questions are longer and require clean case tracking.",
      focusAreas: [
        "Long linear puzzle sets with 7 to 11 people",
        "Circular sets with neighbour and interchange conditions",
        "Facing north/south mixed-direction rows",
        "Wall or row arrangements using north/south end references",
        "Seating combined with floors or attributes",
        "Multi-question puzzle sets from one arrangement"
      ],
      patterns: [
        "Read one arrangement and answer 5 linked questions",
        "Find centre, extreme ends, neighbours, and relative positions",
        "Evaluate true/false statements about the arrangement",
        "Handle people facing different directions in the same row",
        "Combine seating position with floor number or another variable",
        "Apply interchange and re-evaluate positions"
      ],
      formulaBox: [
        "For long puzzles, create a slot table and a clue checklist.",
        "Use fixed-end clues first: 'at one of the ends', 'extreme end', 'third from south end'.",
        "For mixed directions, left/right depends on each person's facing direction.",
        "For circular puzzles facing centre, use anti-clockwise as right.",
        "When a clue says exactly two people between, count positions not gaps loosely.",
        "For floor-plus-seat puzzles, maintain two linked tables: seat order and floor number."
      ],
      practiceSets: [
        {
          title: "Long Linear Puzzle Sets",
          simpleConceptSteps: [
            "Create numbered slots equal to the number of people.",
            "Mark end clues immediately.",
            "Convert 'third to the right' and 'second to the left' into exact slot movement.",
            "Use neighbour clues only after possible positions are narrowed.",
            "For centre questions, identify the middle slot after the full row is fixed.",
            "For interchange questions, swap only the named pairs and then answer again."
          ],
          solved: [
            { question: "Eleven friends sit in a stadium row. Q is at one end, M is second to the right of Q, V neighbours M and N, P is second to the right of O, R is next right of P, and T is immediate left of P and third right of U. What should be solved first?", solution: "Start with Q at an end and test the two end cases. The chain O-P-R and U-...-T-P then fixes a large block, after which V-M-N placement resolves the row.", answer: "Start with Q end cases and fixed blocks" },
            { question: "In a row, if Q and P, O and N, M and T, and W and R interchange positions, how do you answer end-pair questions?", solution: "Complete the original row first. Then swap only the four named pairs in the final row and read the end slots.", answer: "Solve first, then swap pairs" },
            { question: "If Sarah is 24th from the left and only 17 persons are to her right, what is total strength?", solution: "Total = left position + persons to right = 24 + 17.", answer: "41" }
          ]
        },
        {
          title: "Circular Puzzle Sets",
          simpleConceptSteps: [
            "Fix one person as a reference to remove circular rotation.",
            "Mark all people as facing centre or outside before applying left/right.",
            "Use second-left, third-right, and neighbour clues to build blocks.",
            "If a person is not a neighbour of someone, cross out adjacent slots.",
            "For interchange questions, swap final positions and then re-answer.",
            "For pair questions, read immediate right/left only after final orientation is set."
          ],
          solved: [
            { question: "P, Q, R, S, T, U and V sit in a circle facing centre. V is second left of S and neighbour of T and U; S is not neighbour of R or T; P is neighbour of Q and R. What is the solving anchor?", solution: "Fix S anywhere, place V second to S's left using centre-facing direction, then place T and U beside V. S's non-neighbour restrictions and P-Q-R block complete the circle.", answer: "Fix S and place V first" },
            { question: "A, B, C, D, E, F and G face the centre. G is second left of C, C is immediate left of F, A is third left of E, and B is between D and E. How do you test a statement like 'F is third right of D'?", solution: "Complete the circle using centre-facing left/right. Then count three seats to D's right and check whether F occupies that position.", answer: "Complete first, then count" },
            { question: "What is the usual mistake in circular centre-facing questions?", solution: "Using clockwise as right. For centre-facing people, right is anti-clockwise.", answer: "Right is anti-clockwise" }
          ]
        },
        {
          title: "Mixed Direction, Wall and Attribute Puzzles",
          simpleConceptSteps: [
            "For wall/line questions, define the north and south ends before placing people.",
            "For people facing East or West, translate right/left based on their face direction.",
            "When some face north and some south, write each person's facing below their slot.",
            "For attribute puzzles, keep seating and attribute tables side by side.",
            "Use constraints like 'not an immediate neighbour' and 'same direction' to eliminate cases.",
            "For floor puzzles, never assume seat position equals floor number; map them separately."
          ],
          solved: [
            { question: "P, Q, R, S, T, U and V sit on a wall facing East. R is immediate right of S, Q is at an extreme end with T as neighbour, V is between T and U, and S is third from the south end. What is crucial?", solution: "Since all face East, identify how right/left maps to north/south on the wall before placing R beside S and fixing Q's end case.", answer: "Map East-facing right/left first" },
            { question: "Seven people sit in a straight line, some facing North and some South. B is immediate left of E, E faces North, A and C face same direction, and neighbours of C face same direction. What should be tracked?", solution: "Track both slot position and facing direction. A clue like 'left of' depends on the person's facing, so record direction under each name.", answer: "Position plus facing direction" },
            { question: "P, Q, R, S, T, V and W sit in a line and live on floors 1 to 7. What table is needed?", solution: "Use one table for line positions and another for floor numbers. Link each person's seat to their floor only when a clue gives that relation.", answer: "Two linked tables" }
          ]
        }
      ],
      practicePlan: "For Mixed Seating puzzles, use a grid, a facing row, and a clue checklist. Finish one complete arrangement before answering the linked questions, especially after swaps or attribute conditions."
    },
    "Figure Completion, Figure Series & Pattern Recognition": {
      definition: "This chapter covers visual reasoning questions where figures continue a series, complete a missing part, or follow a common pattern. The key is to detect rotation, reflection, shading, position change, repetition, symmetry, and shape-count logic.",
      focusAreas: [
        "Non-verbal series completion",
        "Choosing the next term in a figure series",
        "Choosing a missing figure in a series",
        "Completion of figures using missing parts",
        "Pattern recognition through rotation, reflection, shading, and position",
        "Odd-one-out and grouping of figures"
      ],
      patterns: [
        "Find the figure that continues the given series",
        "Find the missing figure at the question mark",
        "Complete a pattern using rotational symmetry",
        "Use diagonally opposite or adjacent inverted parts",
        "Identify the odd figure based on one visual property",
        "Group figures by common orientation, shape, or shading"
      ],
      formulaBox: [
        "Track one visual property at a time: shape, position, shading, direction, count.",
        "For series, compare figure 1 to 2, then 2 to 3, before choosing the answer.",
        "For completion, check symmetry across vertical, horizontal, and diagonal axes.",
        "A 90 degree rotation moves top -> right -> bottom -> left.",
        "Diagonally opposite parts may be identical or 180 degree rotations.",
        "Odd-one-out can be based on reflection symmetry, overlap, shading, or number of parts."
      ],
      practiceSets: [
        {
          title: "Figure Series Completion",
          simpleConceptSteps: [
            "Observe the change from one figure to the next.",
            "Track movement direction, rotation angle, size, and shading separately.",
            "Check whether two figures form a pair and the next two repeat the pair.",
            "Look for diagonal movement of elements while the central element stays fixed.",
            "If figures have multiple parts, identify which part changes and which remains constant.",
            "Select the option that continues all active changes together."
          ],
          solved: [
            { question: "A series shows an element changing position diagonally while the central figure remains same. What should the next figure preserve?", solution: "The central figure must remain unchanged and the moving element must continue the same diagonal movement pattern.", answer: "Same centre, next diagonal position" },
            { question: "In a series, the first two figures are doubled in the next two figures but the position remains the same. What is the rule?", solution: "The visual count changes by duplication while placement remains constant. Apply the same duplication to the next figure.", answer: "Duplicate elements without changing position" },
            { question: "What should be checked first in non-verbal series?", solution: "Check whether the figure changes by rotation, reflection, shading, count, or position before comparing answer options.", answer: "Identify the transformation type" }
          ]
        },
        {
          title: "Completion of Figures",
          simpleConceptSteps: [
            "Mentally divide the figure into equal regions if the pattern is sectional.",
            "Check whether missing part is a 90 degree rotation of an existing part.",
            "Check whether diagonally opposite parts are similar.",
            "Check whether adjacent parts are lateral or vertical inversions.",
            "If lines repeat in alternate rows, copy the missing row/line pattern.",
            "Reject options that break symmetry or line continuity."
          ],
          solved: [
            { question: "A missing quarter follows rotational symmetry through 90 degrees. How is the answer found?", solution: "Rotate the known part by 90 degrees in the required direction and choose the option matching the rotated design.", answer: "Use 90 degree rotation" },
            { question: "If diagonally opposite parts are similar, how should a missing diagonal part be selected?", solution: "Compare the part diagonally opposite to the missing region and select the option matching it, often after a 180 degree rotation.", answer: "Match the diagonal opposite part" },
            { question: "If upper adjacent parts are lateral inversions, what should the lower missing part be?", solution: "It should be the lateral inversion of the adjacent lower known part.", answer: "Lateral inverted counterpart" }
          ]
        },
        {
          title: "Pattern Recognition and Odd One Out",
          simpleConceptSteps: [
            "List common properties shared by most figures.",
            "Check reflection symmetry, number of shapes, shading direction, and overlap.",
            "For nested figures, check whether inner and outer shapes match.",
            "For arrows or ovals, check adjacency and alternating colours.",
            "For grouping, classify figures by one strong shared property.",
            "Avoid choosing by appearance alone; name the exact property."
          ],
          solved: [
            { question: "Four shapes are regular polygons with horizontal shading, but one lacks reflection symmetry. Which is odd?", solution: "The odd figure is the one without reflection symmetry because all others share symmetry.", answer: "The non-symmetric figure" },
            { question: "Figures have a large shape with a smaller shape inside. In one option, the smaller shape touches two sides; others touch one side. Which is odd?", solution: "The option where the smaller shape touches two sides breaks the common property.", answer: "The two-side-touching figure" },
            { question: "How are grouping questions solved?", solution: "Group figures by consistent properties such as orientation, number of shaded circles, inner-shape style, or divisions.", answer: "Classify by shared visual property" }
          ]
        }
      ],
      practicePlan: "For figure series and completion, write the transformation in words before choosing an option. Train your eye to separate rotation, reflection, movement, count, and shading."
    },
    "Mirror Images & Water Images": {
      definition: "Mirror and Water Image questions test whether you can visualize reflection. Mirror image usually reflects left-right across a vertical mirror line, while water image reflects top-bottom across a horizontal water line.",
      focusAreas: [
        "Vertical mirror images",
        "Mirror placed on a marked line such as MN",
        "Water images along a horizontal line such as XY",
        "Letters, numbers, symbols, and shape reflection",
        "Distinguishing mirror image from rotation",
        "Preserving distance from the reflection line"
      ],
      patterns: [
        "Choose the closest mirror image of a figure",
        "Choose the correct image when mirror is placed on line MN",
        "Choose the water image when water is along XY",
        "Identify incorrect options with swapped orientation",
        "Reflect combinations of shapes or symbols"
      ],
      formulaBox: [
        "Mirror image across a vertical line reverses left and right.",
        "Water image across a horizontal line reverses top and bottom.",
        "Reflection does not change distance from the mirror/water line.",
        "Reflection is not rotation; do not turn the full figure unless the rule says so.",
        "For letters/numbers, check which strokes move to the opposite side.",
        "For arrows, direction changes according to the reflection axis."
      ],
      practiceSets: [
        {
          title: "Mirror Image Method",
          simpleConceptSteps: [
            "Identify the mirror line first.",
            "Reverse left and right positions around that line.",
            "Keep top and bottom positions unchanged for a vertical mirror.",
            "Check asymmetric details such as arrows, letters, and shaded portions.",
            "Reject options that rotate the figure instead of reflecting it.",
            "If mirror is on MN, reflect only across MN."
          ],
          solved: [
            { question: "A mirror is placed on vertical line MN. What changes in the image?", solution: "Left and right swap across MN, while top and bottom remain in the same vertical order.", answer: "Left-right reversal" },
            { question: "If a shape has a small mark near its left edge, where should the mark appear in the mirror image?", solution: "It appears near the right edge at the same height and same distance from the mirror line.", answer: "Right edge at same height" },
            { question: "What common wrong option appears in mirror-image questions?", solution: "A rotated figure, because rotation changes more than a reflection does.", answer: "Rotated figure" }
          ]
        },
        {
          title: "Water Image Method",
          simpleConceptSteps: [
            "Identify the water line, usually horizontal.",
            "Reverse top and bottom positions across the line.",
            "Keep left and right positions unchanged.",
            "Check the vertical order of every part.",
            "For letters and symbols, imagine flipping vertically.",
            "Do not use mirror-image rules unless the question says mirror."
          ],
          solved: [
            { question: "If water is along XY below a figure, what happens to the top part of the figure?", solution: "The top part appears at the bottom in the water image, at the same horizontal position.", answer: "Top becomes bottom" },
            { question: "A mark is on the upper-right of a figure. Where is it in the water image?", solution: "Water image reverses up-down but not left-right, so upper-right becomes lower-right.", answer: "Lower-right" },
            { question: "What is the difference between mirror and water image?", solution: "Mirror normally swaps left-right; water swaps top-bottom.", answer: "Mirror = left/right, water = top/bottom" }
          ]
        }
      ],
      practicePlan: "For mirror and water images, draw the reflection axis mentally and move each part perpendicular to that axis. Avoid rotating the figure."
    },
    "Embedded & Counting Figures": {
      definition: "Embedded Figures ask you to find a smaller figure hidden inside a larger figure, while Counting Figures asks you to count triangles, squares, rectangles, or lines formed by overlapping shapes.",
      focusAreas: [
        "Finding a question figure embedded in an answer figure",
        "Finding an answer figure hidden inside a question figure",
        "Counting triangles",
        "Counting squares and rectangles",
        "Counting minimum straight lines",
        "Avoiding duplicate or missed composite figures"
      ],
      patterns: [
        "Select the option containing figure X as part",
        "Select the hidden figure inside a complex figure",
        "Count all small and large triangles",
        "Count all possible squares or rectangles",
        "Count straight lines needed to form a figure",
        "Count combined triangles and squares"
      ],
      formulaBox: [
        "Embedded figure may be rotated, but its line structure must remain exact.",
        "Do not change proportions unless the question allows it.",
        "For counting, count smallest figures first, then combinations.",
        "For grids, rectangles = choose 2 vertical lines x choose 2 horizontal lines.",
        "For n x n square grids, total squares = 1^2 + 2^2 + ... + n^2.",
        "Mark counted regions systematically to avoid double counting."
      ],
      practiceSets: [
        {
          title: "Embedded Figure Search",
          simpleConceptSteps: [
            "Identify unique corners, bends, and line directions in the target figure.",
            "Search for the longest line segment first.",
            "Allow rotation if options are not orientation-fixed.",
            "Do not allow mirror reversal unless the question permits it.",
            "Check every line of the target figure is present in the larger figure.",
            "Ignore extra lines in the larger figure if the target is fully present."
          ],
          solved: [
            { question: "A question figure X is hidden in one answer option. What must be preserved?", solution: "The exact line relationships, angles, and connections of X must appear in the option, even if extra lines are present.", answer: "Exact structure of X" },
            { question: "Can an embedded figure have extra surrounding lines?", solution: "Yes. The larger figure may contain extra lines as long as the target figure is fully embedded.", answer: "Yes, extra lines are allowed" },
            { question: "What is the fastest first check?", solution: "Find the most distinctive bend or longest segment of the target figure.", answer: "Distinctive segment check" }
          ]
        },
        {
          title: "Counting Triangles, Squares and Rectangles",
          simpleConceptSteps: [
            "Count single smallest figures first.",
            "Then count figures made by combining two, three, or more small regions.",
            "Use symmetry to avoid recounting identical zones.",
            "For squares, count by size: 1x1, 2x2, 3x3, and so on.",
            "For rectangles, choose pairs of vertical and horizontal boundaries.",
            "Keep a tick-mark or numbering system for complex diagrams."
          ],
          solved: [
            { question: "How should triangle counting start in a complex figure?", solution: "Start with smallest triangles, then count larger triangles formed by combining adjacent smaller triangles.", answer: "Small to large" },
            { question: "How many squares are in a 3x3 grid?", solution: "Total squares = 1^2 + 2^2 + 3^2 = 1 + 4 + 9 = 14.", answer: "14" },
            { question: "How do you count rectangles in a rectangular grid?", solution: "Choose any two vertical lines and any two horizontal lines. Their intersection forms a rectangle.", answer: "C(vertical,2) x C(horizontal,2)" }
          ]
        }
      ],
      practicePlan: "For embedded figures, preserve exact structure. For counting figures, count by size and combination level instead of scanning randomly."
    },
    "Paper Folding & Paper Cutting": {
      definition: "Paper Folding and Cutting questions show a paper folded along one or more dotted lines, cut or punched, and then ask how it appears when unfolded. The key is to reverse the folds in the opposite order and mirror every cut across each fold line.",
      focusAreas: [
        "Selecting unfolded pattern from folded and punched paper",
        "Selecting folded/punched pattern from an unfolded pattern",
        "Single-fold and multiple-fold cases",
        "Dotted line as fold reference",
        "Arrow direction as fold direction",
        "Symmetric replication of cuts after unfolding"
      ],
      patterns: [
        "Find the unfolded form of figure Z",
        "Track cuts after one fold",
        "Track cuts after two or more folds",
        "Reverse-engineer a folded paper from the opened pattern",
        "Identify options with missing or extra punched holes"
      ],
      formulaBox: [
        "Unfold in reverse order of folding.",
        "Every cut reflects across the fold line when unfolded.",
        "One fold doubles the cut pattern; two folds can create four copies.",
        "Distance from fold line is preserved after unfolding.",
        "A cut on the fold line may open into a symmetric larger cut.",
        "Do not rotate the paper unless the fold sequence implies it."
      ],
      practiceSets: [
        {
          title: "Unfolded Pattern from Folded Paper",
          simpleConceptSteps: [
            "Read the folding sequence X -> Y -> Z.",
            "Identify the final folded size and the visible cut/punch.",
            "Undo the last fold first.",
            "Mirror each cut across the fold line.",
            "Undo the earlier fold and mirror the complete pattern again.",
            "Compare number, position, and symmetry of cuts with the options."
          ],
          solved: [
            { question: "A paper is folded upper half to lower half, then left to right, and a cut is made. How many reflected regions can appear after unfolding?", solution: "Two folds can replicate the cut into up to four symmetric positions, depending on whether the cut lies on a fold line.", answer: "Up to four regions" },
            { question: "If a cut is near the final folded corner, where will copies appear?", solution: "Copies appear symmetrically across each fold line at equal distances.", answer: "Symmetric equal-distance positions" },
            { question: "What is the common error in paper folding questions?", solution: "Opening folds in the original order instead of reverse order.", answer: "Unfolding in wrong order" }
          ]
        },
        {
          title: "Folded Pattern from Opened Paper",
          simpleConceptSteps: [
            "Start from the opened pattern and fold mentally along the given lines.",
            "Overlay matching holes or cuts after every fold.",
            "Check whether all punched marks can be produced by one final cut.",
            "Remove options that place cuts on wrong sides of the fold.",
            "Use symmetry to verify the final folded layer.",
            "If multiple folds are used, combine mirrored marks step by step."
          ],
          solved: [
            { question: "Given an unfolded pattern, how do you find the folded-punched option?", solution: "Fold the opened sheet along the given lines and see where all cuts overlap in the final folded piece.", answer: "Overlay cuts by folding" },
            { question: "If unfolded holes are not symmetric around the fold line, can they come from one fold and one punch?", solution: "No. A one-fold punch must produce symmetric holes around the fold line unless the punch is on the fold.", answer: "No" },
            { question: "What feature confirms a valid paper-folding answer?", solution: "All holes/cuts match the fold symmetry and appear at equal reflected distances.", answer: "Correct fold symmetry" }
          ]
        }
      ],
      practicePlan: "For paper folding, always unfold in reverse and reflect cuts across fold lines. Use symmetry and cut count to eliminate wrong options quickly."
    },
    "Matrix Reasoning & Logical Venn Diagram": {
      definition: "Matrix Reasoning asks you to complete a grid of figures by finding row-wise, column-wise, or diagonal rules. Logical Venn Diagram questions ask you to choose or interpret diagrams showing relationships between classes.",
      focusAreas: [
        "Figure matrix completion",
        "Row-wise and column-wise visual rules",
        "Addition, subtraction, rotation, and shading logic in matrices",
        "Venn diagrams for overlapping classes",
        "Class relation diagrams such as professor-author-infants",
        "Reading numbered regions in Venn diagrams"
      ],
      patterns: [
        "Select the figure that completes a 2x2 or 3x3 matrix",
        "Use the same relation across every row",
        "Use the same relation down every column",
        "Find a region representing A and C but not B",
        "Choose the best Venn relation between three word classes",
        "Calculate a total from a Venn diagram region"
      ],
      formulaBox: [
        "Matrix rule may work row-wise, column-wise, or both.",
        "Compare first two cells to get the third cell rule.",
        "Track shape, number, shading, direction, and position separately.",
        "In Venn diagrams, intersection means common members.",
        "A and B but not C = overlap of A and B excluding C.",
        "No overlap means mutually exclusive classes."
      ],
      practiceSets: [
        {
          title: "Figure Matrix Completion",
          simpleConceptSteps: [
            "Compare figures across the first row.",
            "Check whether the same change appears across the second row.",
            "Compare down columns if row logic is unclear.",
            "Track each visual feature separately: shape, fill, count, and rotation.",
            "For 3x3 matrices, the third cell may be the combination or difference of the first two.",
            "Choose the option satisfying both row and column logic."
          ],
          solved: [
            { question: "A matrix row combines two shapes into the third cell. What should be checked in the next row?", solution: "The same combination rule should create the missing figure from the first two figures of that row.", answer: "Apply same row rule" },
            { question: "If shapes rotate 90 degrees down each column, how should the missing cell be found?", solution: "Continue the 90 degree rotation pattern in the column containing the missing cell.", answer: "Column rotation rule" },
            { question: "What if row and column rules give different options?", solution: "Prefer the option that satisfies both; if only one works across all visible rows/columns, choose it.", answer: "Cross-check both directions" }
          ]
        },
        {
          title: "Logical Venn Diagrams",
          simpleConceptSteps: [
            "Translate each word group into a set.",
            "Decide whether sets are separate, overlapping, or one inside another.",
            "For profession/class examples, use only logical possibility, not personal assumptions.",
            "For numbered Venn diagrams, identify the exact required region.",
            "Exclude unwanted sets when the question says 'but not'.",
            "Add only the required regions for total-count questions."
          ],
          solved: [
            { question: "In a diagram, circle A is Physics, B is Chemistry, and C is Mathematics. Which region represents Physics and Mathematics but not Chemistry?", solution: "Choose the intersection of A and C that lies outside B.", answer: "A and C overlap excluding B" },
            { question: "What Venn relation best represents Professor, Author, and Infants?", solution: "Professor and Author may overlap, but Infants are separate from both in normal logical classification.", answer: "Professor-author overlap, infants separate" },
            { question: "How do you find non-athletic and disciplined boys in a Venn diagram?", solution: "Select the region inside disciplined and boys, but outside athletic, then add all numbers in that region.", answer: "Disciplined boys excluding athletic" }
          ]
        }
      ],
      practicePlan: "For matrix reasoning, test row and column logic before choosing. For Venn diagrams, translate words into sets and isolate the exact required region."
    },
    "Cube and Dice": {
      definition: "Cube and Dice reasoning covers cubes, painted-cube counting, dice construction from open nets, opposite faces, adjacent faces, and matching possible dice positions.",
      focusAreas: [
        "Definition and properties of a cube",
        "Painted cube cutting formulas",
        "Dice as a numbered or symbol-marked cube",
        "Single dice and multiple dice position questions",
        "Open and closed dice construction",
        "Opposite and adjacent face identification",
        "Standard dice where opposite faces sum to 7"
      ],
      patterns: [
        "Find the face opposite a given number or symbol",
        "Choose which cube can be formed from a net",
        "Choose which dice position cannot be formed",
        "Find bottom face when top face is given",
        "Count smaller cubes with 0, 1, 2, or 3 painted faces",
        "Use standard dice opposite pairs"
      ],
      formulaBox: [
        "Cube has 6 faces, 12 edges, and 8 corners.",
        "Three painted faces after cutting: 8 corner cubes.",
        "Two painted faces: 12 x (n - 2).",
        "One painted face: 6 x (n - 2)^2.",
        "No painted face: (n - 2)^3.",
        "For a standard dice, opposite faces sum to 7: 1-6, 2-5, 3-4.",
        "Faces visible together in one dice position are adjacent, not opposite."
      ],
      practiceSets: [
        {
          title: "Cube Basics and Painted Cubes",
          simpleConceptSteps: [
            "Find n, the number of divisions along one edge of the big cube.",
            "Corner cubes always have three painted faces.",
            "Edge cubes excluding corners have two painted faces.",
            "Face-interior cubes have one painted face.",
            "Interior cubes have no painted face.",
            "Use formulas only after confirming all faces are painted."
          ],
          solved: [
            { question: "A painted cube is cut into 2744 identical pieces. How many smaller cubes have exactly two painted faces?", solution: "Since 2744 = 14^3, n = 14. Two painted faces = 12 x (n - 2) = 12 x 12 = 144.", answer: "144" },
            { question: "A cube of side 17 cm is cut into 1 cm cubes after painting all faces. How many cubes have no face painted?", solution: "n = 17. No painted face = (17 - 2)^3 = 15^3 = 3375.", answer: "3375" },
            { question: "A cube of side 12 cm is cut into cubes of side 3 cm. What is n?", solution: "n is divisions per edge = 12 / 3 = 4.", answer: "4" }
          ]
        },
        {
          title: "Dice Opposite and Adjacent Faces",
          simpleConceptSteps: [
            "If two faces appear together in one view, they are adjacent.",
            "A face that appears with four different faces has the remaining face opposite it.",
            "Compare common faces across two dice positions to rotate mentally.",
            "For standard dice, use opposite sum 7.",
            "For symbol dice, treat every symbol like a face label.",
            "Do not mark visible adjacent faces as opposite."
          ],
          solved: [
            { question: "In a standard dice, what is opposite 2?", solution: "Opposite faces sum to 7, so 2 is opposite 5.", answer: "5" },
            { question: "If 2 is opposite 3 and adjacent to 4 and 6, what kind of conclusion is safe?", solution: "2 cannot be opposite to 4 or 6 because they are adjacent. Remaining faces must be placed according to the given opposite relation.", answer: "Adjacent faces are not opposite" },
            { question: "If three positions of a dice are shown, what is the first thing to compare?", solution: "Find common faces between positions, then rotate around the common face to identify opposites.", answer: "Common visible face" }
          ]
        },
        {
          title: "Open Dice Nets and Folded Boxes",
          simpleConceptSteps: [
            "Identify the central face in the net.",
            "Faces sharing an edge in the net are adjacent after folding.",
            "Faces on opposite arms of a straight line may become opposite.",
            "Test options by checking whether shown faces can meet at one corner.",
            "Reject an option if it shows opposite faces adjacent.",
            "For known net forms, memorize opposite pairs from the given construction."
          ],
          solved: [
            { question: "In one common net form, opposite pairs are 1-5, 2-4, and 3-6. Can 1 and 5 appear adjacent in a folded dice?", solution: "No. Opposite faces cannot appear adjacent in the same dice view.", answer: "No" },
            { question: "In another form, opposite pairs are 1-6, 2-4, and 3-5. What is opposite 6?", solution: "From the pair 1-6, face 1 is opposite 6.", answer: "1" },
            { question: "How do you choose which box can be formed from a sheet?", solution: "Fold the net mentally and ensure no pair of opposite faces is shown touching in the candidate box.", answer: "Check adjacency and opposite pairs" }
          ]
        }
      ],
      practicePlan: "For Cube and Dice, separate counting-cube formulas from dice-face logic. In dice questions, visible together means adjacent; in painted cubes, identify n first."
    }
  }
};

export function getAccuracyStatus(accuracy) {
  const value = Number(accuracy);

  if (!Number.isFinite(value)) return "Attempt a quiz to unlock guidance";
  if (value < 60) return "Recommended Revision";
  if (value > 80) return "Ready for Next Level";
  return "Keep Practicing";
}

export const aptitudeRoadmap = [
  {
    module: "Module 1",
    title: "Arithmetic Foundations",
    hours: 14,
    difficulty: "Beginner",
    completion: 72,
    topics: [
      { name: "Number System", hours: 7, quizzes: "3-6 Quizzes" },
      { name: "Surds and Indices", hours: 1, quizzes: "1 Quiz" },
      { name: "Percentages", hours: 4, quizzes: "3-5 Quizzes" },
      { name: "Average", hours: 2, quizzes: "2-3 Quizzes" }
    ],
    revision: {
      title: "Arithmetic Foundations Module Test",
      duration: "45 mins",
      questions: 25,
      targetAccuracy: "75%",
      difficulty: "Moderate"
    }
  },
  {
    module: "Module 2",
    title: "Ratio-Based Arithmetic & Series",
    hours: 10,
    difficulty: "Beginner to Moderate",
    completion: 44,
    topics: [
      { name: "Ratio and Proportion", hours: 3, quizzes: "2-4 Quizzes" },
      { name: "Partnership", hours: 1, quizzes: "1 Quiz" },
      { name: "Mixture and Allegation", hours: 3, quizzes: "2-4 Quizzes" },
      { name: "Problems on Ages", hours: 1, quizzes: "1 Quiz" },
      { name: "Number Series", hours: 2, quizzes: "3-6 Quizzes" }
    ],
    revision: {
      title: "Ratio and Series Module Test",
      duration: "40 mins",
      questions: 22,
      targetAccuracy: "72%",
      difficulty: "Moderate"
    }
  },
  {
    module: "Module 3",
    title: "Commercial Mathematics",
    hours: 7,
    difficulty: "Moderate",
    completion: 35,
    topics: [
      { name: "Profit and Loss", hours: 4, quizzes: "3-6 Quizzes" },
      { name: "Simple Interest & Compound Interest", hours: 3, quizzes: "3-5 Quizzes" }
    ],
    revision: {
      title: "Commercial Mathematics Module Test",
      duration: "35 mins",
      questions: 20,
      targetAccuracy: "75%",
      difficulty: "Moderate"
    }
  },
  {
    module: "Module 4",
    title: "Work, Speed & Motion",
    hours: 10,
    difficulty: "Moderate",
    completion: 22,
    topics: [
      { name: "Time, Speed and Distance", hours: 6, quizzes: "4-6 Quizzes" },
      { name: "Time and Work", hours: 4, quizzes: "3-5 Quizzes" }
    ],
    revision: {
      title: "Work, Speed & Motion Module Test",
      duration: "45 mins",
      questions: 25,
      targetAccuracy: "75%",
      difficulty: "Moderate"
    }
  },
  {
    module: "Module 5",
    title: "Advanced Quantitative Aptitude",
    hours: 17,
    difficulty: "Advanced",
    completion: 10,
    topics: [
      { name: "Set Theory", hours: 1.5, quizzes: "1-2 Quizzes" },
      { name: "Permutation and Combination", hours: 4, quizzes: "3-6 Quizzes" },
      { name: "Probability", hours: 3, quizzes: "3-5 Quizzes" },
      { name: "Mensuration (2D & 3D)", hours: 1.5, quizzes: "1 Quiz" },
      { name: "Data Interpretation", hours: 4, quizzes: "4-8 Quizzes" },
      { name: "Logarithms", hours: 1, quizzes: "1 Quiz" },
      { name: "Data Sufficiency", hours: 2, quizzes: "2-4 Quizzes" }
    ],
    revision: {
      title: "Advanced Quant Module Test",
      duration: "60 mins",
      questions: 30,
      targetAccuracy: "70%",
      difficulty: "Difficult"
    }
  },
  {
    module: "Module 6",
    title: "Full Placement Mock Tests & Analytics",
    hours: 18,
    difficulty: "Placement Ready",
    completion: 0,
    topics: [
      { name: "Quantitative Aptitude Full Mocks", hours: 4, quizzes: "6-10 Quizzes" },
      { name: "TCS Mock Test", hours: 2, quizzes: "2-3 Quizzes" },
      { name: "Infosys Mock Test", hours: 2, quizzes: "2-3 Quizzes" },
      { name: "Wipro Mock Test", hours: 2, quizzes: "2-3 Quizzes" },
      { name: "Accenture Mock Test", hours: 2, quizzes: "2-3 Quizzes" },
      { name: "Cognizant Mock Test", hours: 2, quizzes: "2-3 Quizzes" },
      { name: "4 Revision Tests - Full Mock Metrics", hours: 4, quizzes: "4 Full Mocks" }
    ],
    revision: {
      title: "Placement Mock Readiness Test",
      duration: "60 mins",
      questions: 35,
      targetAccuracy: "78%",
      difficulty: "Placement"
    }
  }
];

export const reasoningRoadmap = [
  {
    module: "Module 1",
    title: "Directional, Coding & Relationship Foundations",
    hours: 8,
    difficulty: "Beginner",
    completion: 66,
    topics: [
      { name: "Direction Sense Test", hours: 1, quizzes: "1-2 Quizzes" },
      { name: "Coding and Decoding", hours: 2, quizzes: "2-4 Quizzes" },
      { name: "Analogy & Classification, Alphabet Series", hours: 2, quizzes: "2-4 Quizzes" },
      { name: "Blood Relations", hours: 1.5, quizzes: "2-4 Quizzes" }
    ],
    revision: {
      title: "Directional, Coding & Relationship Module Test",
      duration: "35 mins",
      questions: 25,
      targetAccuracy: "78%",
      difficulty: "Moderate"
    }
  },
  {
    module: "Module 2",
    title: "Logical & Sequential Reasoning",
    hours: 8,
    difficulty: "Easy to Moderate",
    completion: 48,
    topics: [
      { name: "Calendar", hours: 2, quizzes: "2-4 Quizzes" },
      { name: "Clock", hours: 2, quizzes: "2-4 Quizzes" },
      { name: "Syllogism", hours: 3, quizzes: "3-5 Quizzes" },
      { name: "Inequalities", hours: 0.5, quizzes: "1-2 Quizzes" },
      { name: "Mathematical Operations", hours: 0.5, quizzes: "1-2 Quizzes" }
    ],
    revision: {
      title: "Logical & Sequential Reasoning Module Test",
      duration: "40 mins",
      questions: 25,
      targetAccuracy: "75%",
      difficulty: "Moderate"
    }
  },
  {
    module: "Module 3",
    title: "Ranking, Arrangement & Data Sufficiency",
    hours: 9,
    difficulty: "Moderate to Difficult",
    completion: 32,
    topics: [
      { name: "Order and Ranking", hours: 1, quizzes: "2-4 Quizzes" },
      { name: "Linear & Circular Seating Arrangement", hours: 2, quizzes: "2-4 Quizzes" },
      { name: "Mixed Seating & Puzzle Practice", hours: 3, quizzes: "2-5 Quizzes" },
      { name: "Data Sufficiency", hours: 2, quizzes: "1-3 Quizzes" }
    ],
    revision: {
      title: "Ranking, Arrangement & Data Sufficiency Module Test",
      duration: "40 mins",
      questions: 25,
      targetAccuracy: "72%",
      difficulty: "Moderate"
    }
  },
  {
    module: "Module 4",
    title: "Non-Verbal & Spatial Reasoning",
    hours: 4.5,
    difficulty: "Easy to Moderate",
    completion: 18,
    topics: [
      { name: "Figure Completion, Figure Series & Pattern Recognition", hours: 1, quizzes: "1-2 Quizzes" },
      { name: "Mirror Images & Water Images", hours: 0.5, quizzes: "1-2 Quizzes" },
      { name: "Embedded & Counting Figures", hours: 0.5, quizzes: "1-2 Quizzes" },
      { name: "Paper Folding & Paper Cutting", hours: 0.5, quizzes: "1-2 Quizzes" },
      { name: "Matrix Reasoning & Logical Venn Diagram", hours: 0.5, quizzes: "1-2 Quizzes" },
      { name: "Cube and Dice", hours: 1.5, quizzes: "1-2 Quizzes" }
    ],
    revision: {
      title: "Non-Verbal & Spatial Reasoning Module Test",
      duration: "30 mins",
      questions: 25,
      targetAccuracy: "75%",
      difficulty: "Moderate"
    }
  },
  {
    module: "Module 5",
    title: "Full Reasoning Mock Tests & Analytics",
    hours: 8,
    difficulty: "Advanced",
    completion: 8,
    topics: [
      { name: "Logical Reasoning Full Mocks", hours: 4, quizzes: "5-10 Full Mocks" },
      { name: "TCS/Infosys/Wipro Mock Tests", hours: 2, quizzes: "3-5 Full Mocks" },
      { name: "Speed & Accuracy Analysis", hours: 2, quizzes: "2-4 Full Mocks" }
    ],
    revision: {
      title: "Full Reasoning Mock & Analytics Module Test",
      duration: "60 mins",
      questions: 35,
      targetAccuracy: "78%",
      difficulty: "Advanced"
    }
  }
];

export const verbalRoadmap = [
  {
    module: "Module 1",
    title: "Grammar Foundations",
    hours: 10,
    difficulty: "Beginner",
    completion: 62,
    topics: [
      { name: "Basic Grammar (Nouns, Pronouns, Verbs, Adjectives, Adverbs, Modifiers, Conjunctions, Articles, Prepositions, Tenses, Subject Verb Agreement)", hours: 5, quizzes: "5-10 Quizzes" },
      { name: "Active and Passive Voice", hours: 2, quizzes: "2-4 Quizzes" },
      { name: "Direct and Indirect Speech", hours: 2, quizzes: "2-4 Quizzes" },
      { name: "Error Detection and Sentence Correction", hours: 1, quizzes: "2-4 Quizzes" }
    ],
    revision: {
      title: "Grammar Foundations Module Test",
      duration: "40 mins",
      questions: 25,
      targetAccuracy: "78%",
      difficulty: "Moderate"
    }
  },
  {
    module: "Module 2",
    title: "Vocabulary, Usage & Contextual English",
    hours: 7,
    difficulty: "Easy to Moderate",
    completion: 44,
    topics: [
      { name: "Vocabulary (Synonyms, Antonyms, Word Usage, Contextual Vocabulary, Spelling Correction)", hours: 3, quizzes: "3-6 Quizzes" },
      { name: "One Word Substitution", hours: 1, quizzes: "1-3 Quizzes" },
      { name: "Idioms and Phrases", hours: 1, quizzes: "1-3 Quizzes" },
      { name: "Fill in the Blanks and Sentence Completion", hours: 2, quizzes: "2-4 Quizzes" }
    ],
    revision: {
      title: "Vocabulary & Contextual English Module Test",
      duration: "35 mins",
      questions: 25,
      targetAccuracy: "75%",
      difficulty: "Moderate"
    }
  },
  {
    module: "Module 3",
    title: "Sentence Structure & Verbal Logic",
    hours: 7,
    difficulty: "Moderate",
    completion: 28,
    topics: [
      { name: "Sentence Improvement", hours: 2, quizzes: "2-4 Quizzes" },
      { name: "Sentence Arrangement and Para Jumbles", hours: 3, quizzes: "3-5 Quizzes" },
      { name: "Para Completion and Passage Completion", hours: 2, quizzes: "2-4 Quizzes" }
    ],
    revision: {
      title: "Sentence Structure & Verbal Logic Module Test",
      duration: "35 mins",
      questions: 22,
      targetAccuracy: "72%",
      difficulty: "Moderate"
    }
  },
  {
    module: "Module 4",
    title: "Reading Comprehension & Critical Reasoning",
    hours: 8,
    difficulty: "Moderate to Difficult",
    completion: 16,
    topics: [
      { name: "Reading Comprehension and Reading Speed Accuracy", hours: 5, quizzes: "5-10 Quizzes" },
      { name: "Critical Reasoning (Statement and Conclusion, Statement and Assumption, Theme Detection, Verbal Analogies, Odd One Out)", hours: 3, quizzes: "3-6 Quizzes" }
    ],
    revision: {
      title: "Reading & Critical Reasoning Module Test",
      duration: "45 mins",
      questions: 25,
      targetAccuracy: "70%",
      difficulty: "Difficult"
    }
  },
  {
    module: "Module 5",
    title: "Full Verbal Ability Mock Tests & Analytics",
    hours: 8,
    difficulty: "Advanced",
    completion: 6,
    topics: [
      { name: "Verbal Ability Full Mocks", hours: 4, quizzes: "5-10 Full Mocks" },
      { name: "TCS/Infosys/Wipro Verbal Mocks", hours: 2, quizzes: "3-5 Full Mocks" },
      { name: "Speed Reading & Accuracy Analysis", hours: 2, quizzes: "2-4 Full Mocks" }
    ],
    revision: {
      title: "Full Verbal Mock & Analytics Module Test",
      duration: "60 mins",
      questions: 35,
      targetAccuracy: "78%",
      difficulty: "Advanced"
    }
  }
];

export const syllabusRoadmaps = [
  {
    section: "Quantitative Aptitude",
    description: "Formula-driven arithmetic, commercial mathematics, speed, and advanced problem solving.",
    accent: "from-blue-500 to-cyan-500",
    roadmap: aptitudeRoadmap
  },
  {
    section: "Reasoning Ability",
    description: "Pattern recognition, logic, arrangements, puzzles, and company-style reasoning drills.",
    accent: "from-emerald-500 to-teal-500",
    roadmap: reasoningRoadmap
  },
  {
    section: "Verbal Ability",
    description: "Grammar accuracy, vocabulary, sentence logic, reading comprehension, and verbal mock analytics.",
    accent: "from-orange-500 to-amber-400",
    roadmap: verbalRoadmap
  }
];

export const studyPaths = [
  {
    title: "Beginner Path",
    hours: 31,
    difficulty: "Beginner",
    modules: ["Arithmetic Foundations", "Ratio-Based Arithmetic & Series", "Commercial Mathematics"],
    quizzes: 38,
    progress: 58
  },
  {
    title: "Placement Fast Track",
    hours: 45,
    difficulty: "Intermediate",
    modules: ["Arithmetic Foundations", "Work, Speed & Motion", "Full Placement Mock Tests"],
    quizzes: 52,
    progress: 36
  },
  {
    title: "Advanced Company Prep",
    hours: 61,
    difficulty: "Advanced",
    modules: ["Advanced Quantitative Aptitude", "Company Mocks", "Analytics Review"],
    quizzes: 72,
    progress: 18
  }
];

export const companyPrep = [
  {
    company: "TCS",
    overview: "Foundation aptitude, reasoning, verbal, and speed-focused screening.",
    difficulty: "Moderate",
    questions: 12,
    duration: "30 mins",
    topics: ["Quant", "Reasoning", "Verbal"]
  },
  {
    company: "Infosys",
    overview: "Problem solving with arithmetic, logical puzzles, and verbal accuracy.",
    difficulty: "Moderate",
    questions: 12,
    duration: "35 mins",
    topics: ["Quant", "Reasoning", "Verbal"]
  },
  {
    company: "Wipro",
    overview: "Balanced aptitude round with quant basics and communication checks.",
    difficulty: "Easy to Moderate",
    questions: 12,
    duration: "30 mins",
    topics: ["Quant", "Reasoning", "Verbal"]
  },
  {
    company: "Accenture",
    overview: "Timed cognitive and technical screening with strong accuracy pressure.",
    difficulty: "Moderate",
    questions: 12,
    duration: "35 mins",
    topics: ["Quant", "Reasoning", "Verbal"]
  },
  {
    company: "Cognizant",
    overview: "Sectional aptitude tests with attention to time and consistency.",
    difficulty: "Moderate",
    questions: 12,
    duration: "30 mins",
    topics: ["Quant", "Reasoning", "Verbal"]
  },
  {
    company: "Capgemini",
    overview: "Game-based and aptitude-style practice across core placement sections.",
    difficulty: "Moderate",
    questions: 12,
    duration: "35 mins",
    topics: ["Quant", "Reasoning", "Verbal"]
  },
  {
    company: "Deloitte",
    overview: "Analytical aptitude, communication, and reasoning-focused PYQ practice.",
    difficulty: "Moderate to Difficult",
    questions: 12,
    duration: "40 mins",
    topics: ["Quant", "Reasoning", "Verbal"]
  }
];
