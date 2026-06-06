export const QUESTIONS = [
  {
    question: "What happens when a React state variable changes?",
    options: [
      "The component rerenders",
      "The entire browser reloads",
      "The JavaScript file recompiles",
      "The DOM is cleared",
    ],
    correct: 0,
  },

  {
    question: "Which hook is commonly used to store component state?",
    options: ["useEffect", "useRef", "useState", "useContext"],
    correct: 2,
  },

  {
    question: "What is the purpose of the dependency array in useEffect?",
    options: [
      "To define component props",
      "To determine when the effect should rerun",
      "To create state variables",
      "To prevent rerendering",
    ],
    correct: 1,
  },

  {
    question: "Why is a key prop used when rendering lists?",
    options: [
      "To style list items",
      "To uniquely identify elements during updates",
      "To store state",
      "To make lists sortable",
    ],
    correct: 1,
  },

  {
    question: "What does Array.map() return?",
    options: [
      "A new transformed array",
      "A boolean",
      "The original array",
      "Nothing",
    ],
    correct: 0,
  },

  // {
  //   question: "Which of the following is a controlled input?",
  //   options: [
  //     "<input value={state} onChange={...} />",
  //     "<input />",
  //     "<input readonly />",
  //     "<textarea disabled />"
  //   ],
  //   correct: 0
  // },

  // {
  //   question: "What is passed from a parent component to a child component?",
  //   options: [
  //     "State",
  //     "Hooks",
  //     "Props",
  //     "Effects"
  //   ],
  //   correct: 2
  // },

  // {
  //     question: "What does this code do?\nsetCount(prev => prev + 1)",
  //     options: [
  //       "Resets count to 1",
  //       "Decreases count",
  //       "Updates state using the previous value",
  //       "Creates a new component"
  //     ],
  //     correct: 2
  //   },
  
  // {
  //   question: "When does a useEffect with [] run?",
  //   options: [
  //     "On every render",
  //     "Only once after initial render",
  //     "Only when state changes",
  //     "Never"
  //   ],
  //   correct: 1
  // },

  // {
  //   question: "What is the purpose of ReactDOM?",
  //   options: [
  //     "Creating APIs",
  //     "Managing databases",
  //     "Connecting React with the browser DOM",
  //     "Handling CSS"
  //   ],
  //   correct: 2
  // }
];
