// Languages the code runner supports (see Runner/languages.js), in the order the sections appear.
export const LANGUAGES = [
  { id: 'python', name: 'Python 3' },
  { id: 'javascript', name: 'JavaScript' },
  { id: 'java', name: 'Java 17' },
  { id: 'c', name: 'C' },
  { id: 'cpp', name: 'C++' },
]

export const languageName = id => LANGUAGES.find(language => language.id === id)?.name ?? id

// Sections on the Practice page. Problems with no language are in "Any language".
export const SECTIONS = [
  { id: null, title: 'Any language', description: 'Solve these in whichever language you like.' },
  { id: 'python', title: 'Python', description: 'Start here if you are new to coding: printing, input, and if statements.' },
  { id: 'javascript', title: 'JavaScript', description: 'Strings, arrays, and loops, reading input with Node.js.' },
  { id: 'java', title: 'Java', description: 'Classes, Scanner input, and choosing the right number type.' },
  { id: 'c', title: 'C', description: 'scanf, printf, loops, and watching out for overflow.' },
  { id: 'cpp', title: 'C++', description: 'cin/cout, strings, and the vector and sort tools from the standard library.' },
]

// What the editor starts with when a problem has no starter code of its own.
export const STARTERS = {
  python: '# Read the input with input(), then print the answer.\n',
  javascript: "const input = require('fs').readFileSync(0, 'utf8');\nconst lines = input.split('\\n');\n\n// Your code here\n",
  java: 'import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        // Your code here\n    }\n}\n',
  c: '#include <stdio.h>\n\nint main(void) {\n    // Your code here\n    return 0;\n}\n',
  cpp: '#include <iostream>\nusing namespace std;\n\nint main() {\n    // Your code here\n    return 0;\n}\n',
}

export const VERDICTS = {
  accepted: { label: 'Accepted', color: 'green' },
  wrong_answer: { label: 'Wrong answer', color: 'red' },
  time_limit_exceeded: { label: 'Too slow', color: 'orange' },
  memory_limit_exceeded: { label: 'Too much memory', color: 'orange' },
  runtime_error: { label: 'Runtime error', color: 'red' },
  compile_error: { label: 'Compile error', color: 'red' },
  queued: { label: 'Waiting', color: 'gray' },
  running: { label: 'Running', color: 'blue' },
}

export const verdict = status => VERDICTS[status] ?? { label: status, color: 'gray' }

export const DIFFICULTY_COLORS = { easy: 'green', medium: 'yellow', hard: 'red' }
