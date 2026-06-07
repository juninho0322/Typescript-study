# Complete JavaScript, TypeScript, React + TypeScript, Algorithms and Logic Patterns Study Roadmap

This is a study project built with React, TypeScript, and Vite.

The goal is not to be a production app. The goal is to open the files, read the code, and understand common JavaScript, TypeScript, React, and algorithm patterns.

## Run the project

```bash
npm install
npm run dev
```

Then open the local URL printed by Vite.

## What is inside

The app has six study sections:

- JavaScript: 56 lessons
- TypeScript: 50 lessons
- React: 21 lessons
- React + TypeScript: 15 lessons
- Algorithms: 23 lessons
- Logic Patterns: 16 lessons

The roadmap currently follows this level structure:

- LEVEL 1 - PROGRAMMING FOUNDATIONS
- LEVEL 2 - FUNCTIONS
- LEVEL 3 - OBJECTS
- LEVEL 4 - ARRAYS
- LEVEL 5 - JAVASCRIPT DEEP DIVE
- LEVEL 6 - ASYNCHRONOUS JAVASCRIPT
- LEVEL 7 - DOM
- LEVEL 8 - TYPESCRIPT
- LEVEL 9 - REACT
- LEVEL 10 - REACT + TYPESCRIPT
- LEVEL 11 - ALGORITHMS
- LEVEL 12 - LOGIC PATTERNS

It includes values, operators, conditionals, loops, strings, functions, objects, arrays, modules, promises, async/await, timers, fetch, async error handling, DOM selection, DOM events, forms, errors, classes, `this`, `Set`, `Map`, JSON, dates, algorithms, and practical app logic patterns.

Lessons are grouped into expandable modules on the left. The main app tabs stay as the six topics, and the `LEVEL` labels only appear inside each topic's sidebar modules.

Each lesson includes:

- a concept title
- a simple explanation
- a code example
- an output/result
- one small challenge
- a small practice field where you can run JavaScript against pass/fail tests
- local saving for your code and last result

## Project structure

```text
src/
  App.tsx                 Main screen, selected section state, selected lesson state
  AppStyled.ts            Styled-components for the main screen
  main.tsx                React entry point
  types.ts                Shared TypeScript types for lessons and sections

  components/
    LessonCard.tsx        Renders one full lesson
    LessonCardStyled.ts   Styled-components for the lesson card
    CodeBlock.tsx         Displays code examples
    CodeBlockStyled.ts    Styled-components for code examples
    ExampleOutput.tsx     Displays the expected result
    ExampleOutputStyled.ts Styled-components for result output
    ChallengeBox.tsx      Displays one beginner challenge, tests, and code runner
    ChallengeBoxStyled.ts Styled-components for the challenge runner
    LessonNavigation.tsx  Lesson buttons for the active section
    LessonNavigationStyled.ts Styled-components for lesson buttons
    SectionTabs.tsx       Top navigation between the six main topics
    SectionTabsStyled.ts  Styled-components for section tabs

  data/
    lessons.ts            All lesson content in one readable data file

  styles/
    GlobalStyle.ts        Global reset written with styled-components
```

## How to study this project

Start with `src/App.tsx`. It shows how React state controls the active section and lesson.

Then read `src/types.ts` to see the TypeScript shapes used by the app.

Next, read `src/components/LessonCard.tsx` and the smaller components it uses. This shows component composition.

Finally, read `src/data/lessons.ts`. The lesson examples are written as strings so they can be displayed on screen.

That file also contains the lesson list, challenge starter code, and challenge tests. It is the best file to read when you want to understand how the lessons are organized.

The challenge runner executes plain JavaScript in the browser, captures `console.log` output, and checks the answer with small tests stored in `src/data/lessons.ts`.

Your code and last result are saved in `localStorage` for each lesson. Editing code resets the visible result until you run the tests again.

For TypeScript and React JSX practice, the runner uses plain JavaScript versions of the same ideas. Read the examples on screen, then try similar code inside the project files so TypeScript and Vite can check the real typed/TSX version.

## Why styled-components?

The project uses `styled-components`, which is a CSS-in-JS library. Component logic stays in files like `LessonCard.tsx`, while styling lives beside it in `LessonCardStyled.ts`.

This keeps the styles readable without moving them into global CSS files.
