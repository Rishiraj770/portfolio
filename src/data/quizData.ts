
export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  category: string;
}

export const quizQuestions: Question[] = [
  {
    id: 1,
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Tech Modern Language",
      "Home Tool Markup Language",
      "Hyperlink and Text Markup Language"
    ],
    correctAnswer: 0,
    explanation: "HTML stands for Hyper Text Markup Language, which is the standard markup language for creating web pages.",
    category: "Web Development"
  },
  {
    id: 2,
    question: "Which of the following is NOT a JavaScript data type?",
    options: [
      "String",
      "Boolean",
      "Float",
      "Undefined"
    ],
    correctAnswer: 2,
    explanation: "JavaScript doesn't have a specific 'Float' data type. Numbers in JavaScript are represented as the 'Number' type.",
    category: "JavaScript"
  },
  {
    id: 3,
    question: "What is the correct way to declare a variable in JavaScript (ES6+)?",
    options: [
      "var myVariable = 5;",
      "let myVariable = 5;",
      "const myVariable = 5;",
      "All of the above"
    ],
    correctAnswer: 3,
    explanation: "All three are valid ways to declare variables in JavaScript, each with different scoping and mutability rules.",
    category: "JavaScript"
  },
  {
    id: 4,
    question: "Which CSS property is used to change the text color?",
    options: [
      "text-color",
      "font-color",
      "color",
      "text-style"
    ],
    correctAnswer: 2,
    explanation: "The 'color' property in CSS is used to set the color of text content.",
    category: "CSS"
  },
  {
    id: 5,
    question: "What does API stand for?",
    options: [
      "Application Programming Interface",
      "Advanced Programming Integration",
      "Automated Program Interaction",
      "Application Process Integration"
    ],
    correctAnswer: 0,
    explanation: "API stands for Application Programming Interface, which allows different software applications to communicate with each other.",
    category: "General Programming"
  },
  {
    id: 6,
    question: "Which of the following is a popular React state management library?",
    options: [
      "Vue",
      "Redux",
      "Angular",
      "jQuery"
    ],
    correctAnswer: 1,
    explanation: "Redux is a popular state management library commonly used with React applications.",
    category: "React"
  },
  {
    id: 7,
    question: "What is the time complexity of binary search?",
    options: [
      "O(n)",
      "O(log n)",
      "O(n²)",
      "O(1)"
    ],
    correctAnswer: 1,
    explanation: "Binary search has a time complexity of O(log n) because it eliminates half of the remaining elements in each iteration.",
    category: "Algorithms"
  },
  {
    id: 8,
    question: "Which HTTP status code indicates 'Not Found'?",
    options: [
      "200",
      "401",
      "404",
      "500"
    ],
    correctAnswer: 2,
    explanation: "HTTP status code 404 indicates that the requested resource could not be found on the server.",
    category: "Web Development"
  }
];
