
export type QuestionCategory = 'Aptitude' | 'Technical' | 'HR' | 'Puzzle';

export interface Question {
  id: number;
  category: QuestionCategory;
  question: string;
  answer: string;
}

export const questions: Question[] = [
  // Aptitude
  {
    id: 1,
    category: 'Aptitude',
    question: 'A train running at the speed of 60 km/hr crosses a pole in 9 seconds. What is the length of the train?',
    answer: 'Speed = 60 * (5/18) m/sec = 50/3 m/sec. Length of the train = (Speed * Time) = (50/3) * 9 m = 150 m.',
  },
  {
    id: 2,
    category: 'Aptitude',
    question: 'The sum of ages of 5 children born at the intervals of 3 years each is 50 years. What is the age of the youngest child?',
    answer: 'Let the ages be x, x+3, x+6, x+9, x+12. The sum is 5x + 30 = 50. So, 5x = 20, and x = 4. The age of the youngest child is 4 years.',
  },
  {
    id: 3,
    category: 'Aptitude',
    question: 'A can do a piece of work in 25 days and B can do it in 20 days. They work together for 5 days and then A leaves. In how many days will B finish the remaining work?',
    answer: 'A\'s 1-day work = 1/25. B\'s 1-day work = 1/20. (A+B)\'s 5-day work = 5 * (1/25 + 1/20) = 9/20. Remaining work = 11/20. B will finish the remaining work in (11/20) / (1/20) = 11 days.',
  },
  {
    id: 16,
    category: 'Aptitude',
    question: 'A grocer has a sale of Rs. 6435, Rs. 6927, Rs. 6855, Rs. 7230 and Rs. 6562 for 5 consecutive months. How much sale must he have in the sixth month so that he gets an average sale of Rs. 6500?',
    answer: 'Total sale for 5 months = 6435 + 6927 + 6855 + 7230 + 6562 = 34009. Required total sale for 6 months = 6500 * 6 = 39000. Sale in the 6th month = 39000 - 34009 = Rs. 4991.',
  },

  // Technical
  {
    id: 4,
    category: 'Technical',
    question: 'What is the difference between a process and a thread?',
    answer: 'A process is an independent program execution with its own memory space. A thread is the smallest unit of a process that can be scheduled for execution. Multiple threads can exist within a single process and share its memory space.',
  },
  {
    id: 5,
    category: 'Technical',
    question: 'Explain the four main principles of Object-Oriented Programming (OOP).',
    answer: 'The four main principles of OOP are: Encapsulation (bundling data and methods together), Abstraction (hiding complex implementation details), Inheritance (allowing a new class to adopt properties of another), and Polymorphism (allowing an object to take many forms).',
  },
  {
    id: 6,
    category: 'Technical',
    question: 'What is a Primary Key in a database?',
    answer: 'A Primary Key is a constraint that uniquely identifies each record in a database table. It must contain unique values and cannot contain NULL values.',
  },
  {
    id: 7,
    category: 'Technical',
    question: 'What is the difference between `let`, `const`, and `var` in JavaScript?',
    answer: '`var` is function-scoped and hoisted. `let` and `const` are block-scoped. `let` allows reassignment, while `const` does not (for primitive values, and for object references it prevents re-assigning the reference).',
  },
  {
    id: 8,
    category: 'Technical',
    question: 'What is the purpose of a `finally` block in a try-catch statement?',
    answer: 'The `finally` block executes regardless of whether an exception was thrown or caught. It is typically used for cleanup code, such as closing files or database connections.',
  },
  {
    id: 17,
    category: 'Technical',
    question: 'What is SQL injection and how can it be prevented?',
    answer: 'SQL injection is a code injection technique used to attack data-driven applications, in which malicious SQL statements are inserted into an entry field for execution. It can be prevented by using prepared statements (with parameterized queries), input validation, and escaping user-supplied input.',
  },

  // HR
  {
    id: 9,
    category: 'HR',
    question: 'Tell me about yourself.',
    answer: 'Structure your answer in three parts: Present (what you are currently doing), Past (what you have done that is relevant to the role), and Future (what you are looking to do and why you are interested in this company). Keep it concise and professional.',
  },
  {
    id: 10,
    category: 'HR',
    question: 'What are your greatest strengths and weaknesses?',
    answer: 'For strengths, choose qualities that are relevant to the job and provide examples. For weaknesses, be honest but choose a real weakness you are actively working on improving. Show self-awareness and a growth mindset.',
  },
  {
    id: 11,
    category: 'HR',
    question: 'Where do you see yourself in 5 years?',
    answer: 'Show that you have career ambitions that align with the company. Talk about wanting to grow your skills, take on more responsibility, and become a valuable member of the team. It shows you are looking for a long-term role.',
  },
  {
    id: 12,
    category: 'HR',
    question: 'Why do you want to work for this company?',
    answer: 'Research the company\'s values, mission, products, and recent achievements. Mention specific things that excite you and connect them to your own skills and career goals. Show genuine interest.',
  },
  {
    id: 18,
    category: 'HR',
    question: 'Describe a time you had to work with a difficult team member.',
    answer: 'Use the STAR method (Situation, Task, Action, Result). Describe the situation and the task, focus on the professional actions you took to resolve the conflict (e.g., direct communication, finding common ground), and explain the positive result of your actions for the team and project.',
  },

  // Puzzles
  {
    id: 13,
    category: 'Puzzle',
    question: 'You have two ropes that each take exactly one hour to burn from end to end. They do not burn at a consistent rate. How can you measure 45 minutes?',
    answer: '1. Light one end of Rope A and both ends of Rope B simultaneously. 2. Rope B will finish burning in 30 minutes. 3. At the exact moment Rope B burns out, light the other end of Rope A. 4. Since 30 minutes have passed, Rope A has 30 minutes of burn time left. By lighting the other end, this remaining time is halved. 5. Rope A will finish burning in another 15 minutes. Total time measured: 30 + 15 = 45 minutes.',
  },
  {
    id: 14,
    category: 'Puzzle',
    question: 'You are standing before two doors. One leads to your destination and the other to ruin. Before each door stands a guard. One guard always tells the truth, the other always lies. You can only ask one question to one guard. What question do you ask?',
    answer: 'Ask one guard: "If I were to ask the other guard which door leads to the destination, what would he say?" Both guards will point to the door of ruin. The liar would lie about what the truthful guard would say (pointing to the wrong door). The truthful guard would truthfully report that the liar would lie (pointing to the wrong door). Therefore, you choose the opposite door.',
  },
  {
    id: 15,
    category: 'Puzzle',
    question: 'You have a 3-gallon jug and a 5-gallon jug. How do you measure out exactly 4 gallons of water?',
    answer: '1. Fill the 5-gallon jug completely. 2. Pour water from the 5-gallon jug into the 3-gallon jug until it is full. You now have 2 gallons left in the 5-gallon jug. 3. Empty the 3-gallon jug. 4. Pour the 2 gallons from the 5-gallon jug into the 3-gallon jug. 5. Fill the 5-gallon jug completely again. 6. Carefully pour water from the 5-gallon jug into the 3-gallon jug (which already has 2 gallons) until it is full. This will use exactly 1 gallon from the 5-gallon jug. 7. You are now left with exactly 4 gallons in the 5-gallon jug.',
  },
  {
    id: 19,
    category: 'Puzzle',
    question: 'There are three light switches outside a room, but only one controls the light bulb inside. You can flip the switches as much as you want, but you can only enter the room once. How do you determine which switch controls the light?',
    answer: '1. Flip the first switch on and leave it on for a few minutes. 2. Turn the first switch off and turn the second switch on. 3. Leave the third switch off. 4. Enter the room. If the light is on, it\'s the second switch. If the light is off but the bulb is warm, it\'s the first switch. If the light is off and the bulb is cold, it\'s the third switch.',
  },
];
