import type { Lesson, LessonSection } from '../types'

export const sections: LessonSection[] = [
  {
    id: 'javascript',
    title: 'JavaScript',
    description: 'Small language patterns you will use before React ever appears.',
    lessonGroups: [
      {
        title: 'LEVEL 1 - PROGRAMMING FOUNDATIONS',
        description: 'Variables, operators, comparisons, conditionals, loops, strings, conversion, and returns.',
        lessonIds: [
          'js-variables',
          'js-operators',
          'js-comparisons',
          'js-truthy-falsy',
          'js-conditionals',
          'js-loops',
          'js-strings',
          'js-template-literals',
          'js-type-conversion',
          'js-return-values',
        ],
      },
      {
        title: 'LEVEL 2 - FUNCTIONS',
        description: 'All the common ways functions are written and used.',
        lessonIds: [
          'js-functions',
          'js-function-declarations',
          'js-function-expressions',
          'js-arrow-functions',
          'js-default-parameters',
          'js-rest-parameters',
          'js-implicit-return',
          'js-function-scope',
          'js-higher-order-functions',
          'js-recursion',
        ],
      },
      {
        title: 'LEVEL 3 - OBJECTS',
        description: 'Objects, methods, and factories for modelling data.',
        lessonIds: [
          'js-objects',
          'js-object-methods',
          'js-factory-functions',
          'js-object-destructuring',
          'js-object-spread',
          'js-optional-chaining',
        ],
      },
      {
        title: 'LEVEL 4 - ARRAYS',
        description: 'Lists, indexes, adding/removing items, copying, and array methods.',
        lessonIds: [
          'js-arrays',
          'js-array-access',
          'js-array-add-remove',
          'js-array-spread',
          'js-array-destructuring',
          'js-array-methods',
          'js-find-some-every',
        ],
      },
      {
        title: 'LEVEL 5 - JAVASCRIPT DEEP DIVE',
        description: 'Closures, callbacks, classes, this, errors, modules, and built-in structures.',
        lessonIds: [
          'js-closures',
          'js-callbacks',
          'js-modules',
          'js-try-catch',
          'js-classes',
          'js-this',
          'js-set-map',
          'js-json',
          'js-date',
        ],
      },
      {
        title: 'LEVEL 6 - ASYNCHRONOUS JAVASCRIPT',
        description: 'Promises, async/await, timers, fetch, and async error handling.',
        lessonIds: [
          'js-promises',
          'js-async-await',
          'js-settimeout',
          'js-fetch',
          'js-promise-all',
          'js-async-error-handling',
        ],
      },
      {
        title: 'LEVEL 7 - DOM',
        description: 'Selecting elements, events, forms, classes, attributes, and rendering lists.',
        lessonIds: [
          'js-dom-query-selector',
          'js-dom-text-content',
          'js-dom-events',
          'js-dom-input-values',
          'js-dom-classlist',
          'js-dom-create-elements',
          'js-dom-render-list',
          'js-dom-event-delegation',
        ],
      },
    ],
  },
  {
    id: 'typescript',
    title: 'TypeScript',
    description: 'How TypeScript describes values, function inputs, and reusable shapes.',
    lessonGroups: [
      {
        title: 'LEVEL 8 - TYPESCRIPT: BASIC TYPES',
        description: 'Primitive values, inference, literals, and unions.',
        lessonIds: [
          'ts-primitives',
          'ts-type-inference',
          'ts-literal-types',
          'ts-type-narrowing',
          'ts-unions',
          'ts-null-undefined',
          'ts-type-assertions',
          'ts-any-unknown-never',
          'ts-tuples',
        ],
      },
      {
        title: 'LEVEL 8 - TYPESCRIPT: OBJECT SHAPES',
        description: 'Aliases, interfaces, optional properties, and arrays of objects.',
        lessonIds: [
          'ts-type-aliases',
          'ts-interfaces',
          'ts-optional-properties',
          'ts-arrays-of-objects',
          'ts-typed-objects',
          'ts-readonly',
          'ts-index-signatures',
          'ts-intersection-types',
          'ts-record-type',
          'ts-pick-omit',
        ],
      },
      {
        title: 'LEVEL 8 - TYPESCRIPT: FUNCTIONS AND ADVANCED TYPES',
        description: 'Typed functions, return values, arrays, generics, and utility types.',
        lessonIds: [
          'ts-function-parameters',
          'ts-return-types',
          'ts-function-types',
          'ts-callback-types',
          'ts-function-overloads',
          'ts-typed-arrays',
          'ts-generics',
          'ts-generic-constraints',
          'ts-keyof',
          'ts-utility-types',
          'ts-discriminated-unions',
          'ts-type-guards',
          'ts-promises',
        ],
      },
      {
        title: 'LEVEL 8 - TYPESCRIPT: CLASSES AND MODULES',
        description: 'Classes, modifiers, implements, imports, exports, and type-only imports.',
        lessonIds: [
          'ts-classes',
          'ts-access-modifiers',
          'ts-implements',
          'ts-modules',
          'ts-import-type',
        ],
      },
      {
        title: 'LEVEL 8 - TYPESCRIPT: TYPE TOOLS AND OPERATORS',
        description: 'typeof, as const, satisfies, mapped types, conditional types, infer, and template literal types.',
        lessonIds: [
          'ts-typeof-operator',
          'ts-as-const',
          'ts-satisfies',
          'ts-template-literal-types',
          'ts-mapped-types',
          'ts-conditional-types',
          'ts-infer',
        ],
      },
      {
        title: 'LEVEL 8 - TYPESCRIPT: REAL APP DATA',
        description: 'API responses, async functions, error states, forms, storage, and configuration objects.',
        lessonIds: [
          'ts-api-response-types',
          'ts-async-functions',
          'ts-error-state-types',
          'ts-form-types',
          'ts-local-storage-types',
          'ts-config-types',
        ],
      },
    ],
  },
  {
    id: 'react',
    title: 'React',
    description: 'React concepts before adding deeper TypeScript patterns.',
    lessonGroups: [
      {
        title: 'LEVEL 9 - REACT: COMPONENT BASICS',
        description: 'Props, children, composition, and typed component contracts.',
        lessonIds: ['react-props', 'react-children', 'react-composition'],
      },
      {
        title: 'LEVEL 9 - REACT: STATE AND EVENTS',
        description: 'Changing values, input control, handlers, and shared state.',
        lessonIds: [
          'react-usestate',
          'react-derived-state',
          'react-controlled-inputs',
          'react-form-validation',
          'react-event-handlers',
          'react-lifting-state',
          'react-useref',
          'react-usereducer',
          'react-context',
        ],
      },
      {
        title: 'LEVEL 9 - REACT: RENDERING AND PERFORMANCE',
        description: 'Lists, filters, conditional UI, effects, hooks, memoization, and async UI.',
        lessonIds: [
          'react-rendering-lists',
          'react-filtering-lists',
          'react-conditional-rendering',
          'react-useeffect',
          'react-custom-hooks',
          'react-usememo',
          'react-usecallback',
          'react-memo',
          'react-loading-error-empty',
        ],
      },
    ],
  },
  {
    id: 'reactTypescript',
    title: 'React + TypeScript',
    description: 'Typed React props, events, hooks, reducers, context, and reusable component APIs.',
    lessonGroups: [
      {
        title: 'LEVEL 10 - REACT + TYPESCRIPT: TYPED COMPONENTS',
        description: 'Props, children, optional props, unions, and component composition with TypeScript.',
        lessonIds: [
          'rts-typed-props',
          'rts-children-reactnode',
          'rts-optional-props',
          'rts-union-props',
          'rts-component-composition',
        ],
      },
      {
        title: 'LEVEL 10 - REACT + TYPESCRIPT: TYPED STATE AND EVENTS',
        description: 'useState, form events, click events, refs, and reducers with explicit types.',
        lessonIds: [
          'rts-usestate-types',
          'rts-change-events',
          'rts-click-events',
          'rts-useref-dom',
          'rts-usereducer-actions',
        ],
      },
      {
        title: 'LEVEL 10 - REACT + TYPESCRIPT: TYPED APP PATTERNS',
        description: 'Context, custom hooks, async data, lists, and generic reusable components.',
        lessonIds: [
          'rts-context-types',
          'rts-custom-hook-types',
          'rts-async-data-types',
          'rts-typed-list-rendering',
          'rts-generic-components',
        ],
      },
    ],
  },
  {
    id: 'algorithms',
    title: 'Algorithms',
    description: 'Classic algorithm patterns, searches, transformations, and data structures.',
    lessonGroups: [
      {
        title: 'LEVEL 11 - ALGORITHMS: SIMPLE TRANSFORMATIONS',
        description: 'Basic string and number logic.',
        lessonIds: [
          'algo-find-max',
          'algo-reverse-string',
          'algo-palindrome',
          'algo-factorial',
          'algo-fibonacci',
        ],
      },
      {
        title: 'LEVEL 11 - ALGORITHMS: LOOKUP AND COUNTING',
        description: 'Frequency maps, duplicates, and pair searching.',
        lessonIds: [
          'algo-linear-search',
          'algo-binary-search',
          'algo-two-sum',
          'algo-count-occurrences',
          'algo-frequency-map',
          'algo-remove-duplicates',
        ],
      },
      {
        title: 'LEVEL 11 - ALGORITHMS: DATA STRUCTURES AND BATCHING',
        description: 'Stacks, queues, flattening, merging, and chunking.',
        lessonIds: [
          'algo-stack',
          'algo-queue',
          'algo-flatten-array',
          'algo-merge-arrays',
          'algo-sliding-window',
          'algo-chunk-array',
        ],
      },
    ],
  },
  {
    id: 'logicPatterns',
    title: 'Logic Patterns',
    description: 'Practical app logic for products, carts, forms, filters, validation, and UI state.',
    lessonGroups: [
      {
        title: 'LEVEL 12 - LOGIC PATTERNS: PRODUCT AND CART LOGIC',
        description: 'Search, sort, filter, group, totals, and cart quantity logic.',
        lessonIds: [
          'logic-search-by-name',
          'logic-sort-by-price',
          'logic-filter-by-category',
          'logic-group-by-category',
          'logic-total-price',
          'logic-cart-quantity',
        ],
      },
      {
        title: 'LEVEL 12 - LOGIC PATTERNS: UI STATE LOGIC',
        description: 'Toggle, tabs, pagination, validation, empty states, and permissions.',
        lessonIds: [
          'logic-toggle-state',
          'logic-active-tab',
          'logic-pagination',
          'logic-form-validation',
          'logic-empty-state',
          'logic-permission-check',
        ],
      },
      {
        title: 'LEVEL 12 - LOGIC PATTERNS: DATA SHAPING LOGIC',
        description: 'Normalize data, update items by id, combine filters, and calculate summaries.',
        lessonIds: [
          'logic-normalize-by-id',
          'logic-update-by-id',
          'logic-combine-filters',
          'logic-summary-counts',
        ],
      },
    ],
  },
]

const challengePractice: Record<
  string,
  Pick<Lesson, 'challengeStarter' | 'challengeTests'>
> = {
  'js-variables': {
    challengeStarter: `// Create these two variables.
const city = ''
let temperature = 0

// Change temperature once, then run the tests.`,
    challengeTests: [
      { name: 'city is a non-empty string', code: `return typeof city === 'string' && city.length > 0` },
      { name: 'temperature is a number', code: `return typeof temperature === 'number'` },
      { name: 'temperature was changed away from 0', code: `return temperature !== 0` },
    ],
  },
  'js-functions': {
    challengeStarter: `function sayGoodbye(name) {
  // Return a goodbye message that includes the name.
}`,
    challengeTests: [
      { name: 'sayGoodbye is a function', code: `return typeof sayGoodbye === 'function'` },
      { name: 'works with Ana', code: `return sayGoodbye('Ana') === 'Goodbye, Ana'` },
      { name: 'works with Luis', code: `return sayGoodbye('Luis') === 'Goodbye, Luis'` },
    ],
  },
  'js-function-declarations': {
    challengeStarter: `function double(number) {
  // Return number multiplied by 2.
}`,
    challengeTests: [
      { name: 'double is a function', code: `return typeof double === 'function'` },
      { name: 'doubles 4', code: `return double(4) === 8` },
      { name: 'doubles 10', code: `return double(10) === 20` },
    ],
  },
  'js-function-expressions': {
    challengeStarter: `const triple = function (number) {
  // Return number multiplied by 3.
}`,
    challengeTests: [
      { name: 'triple is a function', code: `return typeof triple === 'function'` },
      { name: 'triples 3', code: `return triple(3) === 9` },
      { name: 'triples 7', code: `return triple(7) === 21` },
    ],
  },
  'js-arrow-functions': {
    challengeStarter: `const square = (number) => {
  // Return number multiplied by itself.
}`,
    challengeTests: [
      { name: 'square is a function', code: `return typeof square === 'function'` },
      { name: 'squares 5', code: `return square(5) === 25` },
      { name: 'squares 9', code: `return square(9) === 81` },
    ],
  },
  'js-default-parameters': {
    challengeStarter: `function greetUser(name = 'friend') {
  // Return "Hello, " plus the name.
}`,
    challengeTests: [
      { name: 'uses provided name', code: `return greetUser('Ana') === 'Hello, Ana'` },
      { name: 'uses default name', code: `return greetUser() === 'Hello, friend'` },
    ],
  },
  'js-rest-parameters': {
    challengeStarter: `function sumAll(...numbers) {
  // Return the total of all numbers.
}`,
    challengeTests: [
      { name: 'adds three numbers', code: `return sumAll(1, 2, 3) === 6` },
      { name: 'adds five numbers', code: `return sumAll(1, 2, 3, 4, 5) === 15` },
    ],
  },
  'js-implicit-return': {
    challengeStarter: `const addOne = (number) =>
  // Return number plus 1 without using a block.
  undefined`,
    challengeTests: [
      { name: 'adds one to 4', code: `return addOne(4) === 5` },
      { name: 'adds one to 10', code: `return addOne(10) === 11` },
    ],
  },
  'js-function-scope': {
    challengeStarter: `function createMessage(name) {
  const greeting = 'Hello'
  // Return greeting and name together.
}`,
    challengeTests: [
      { name: 'uses variable inside the function', code: `return createMessage('Ana') === 'Hello Ana'` },
      { name: 'works with another name', code: `return createMessage('Ben') === 'Hello Ben'` },
    ],
  },
  'js-return-values': {
    challengeStarter: `function multiply(a, b) {
  // Return a multiplied by b.
}`,
    challengeTests: [
      { name: 'multiplies positive numbers', code: `return multiply(3, 4) === 12` },
      { name: 'multiplies by zero', code: `return multiply(9, 0) === 0` },
      { name: 'multiplies negative numbers', code: `return multiply(-2, 5) === -10` },
    ],
  },
  'js-arrays': {
    challengeStarter: `const foods = []

// Add at least three foods. The second food should be 'pizza'.`,
    challengeTests: [
      { name: 'foods is an array', code: `return Array.isArray(foods)` },
      { name: 'has at least three foods', code: `return foods.length >= 3` },
      { name: 'second food is pizza', code: `return foods[1] === 'pizza'` },
    ],
  },
  'js-array-access': {
    challengeStarter: `const scores = [10, 20, 30]

// Store the first score and last score in variables.
const firstScore = undefined
const lastScore = undefined`,
    challengeTests: [
      { name: 'firstScore is 10', code: `return firstScore === 10` },
      { name: 'lastScore is 30', code: `return lastScore === 30` },
    ],
  },
  'js-array-add-remove': {
    challengeStarter: `const names = ['Ana', 'Ben']

// Add 'Cara' to the end and remove the first name.
`,
    challengeTests: [
      { name: 'Cara was added', code: `return names.includes('Cara')` },
      { name: 'Ana was removed', code: `return !names.includes('Ana')` },
      { name: 'Ben is still there', code: `return names.includes('Ben')` },
    ],
  },
  'js-array-spread': {
    challengeStarter: `const oldNumbers = [1, 2]

// Create a new array with 3 added at the end.
const newNumbers = []`,
    challengeTests: [
      { name: 'newNumbers is [1, 2, 3]', code: `return JSON.stringify(newNumbers) === JSON.stringify([1, 2, 3])` },
      { name: 'oldNumbers stayed unchanged', code: `return JSON.stringify(oldNumbers) === JSON.stringify([1, 2])` },
    ],
  },
  'js-array-destructuring': {
    challengeStarter: `const colors = ['red', 'green', 'blue']

// Use destructuring to create firstColor and secondColor.
const firstColor = undefined
const secondColor = undefined`,
    challengeTests: [
      { name: 'firstColor is red', code: `return firstColor === 'red'` },
      { name: 'secondColor is green', code: `return secondColor === 'green'` },
    ],
  },
  'js-objects': {
    challengeStarter: `const movie = {
  // Add title and year.
}`,
    challengeTests: [
      { name: 'movie has a title string', code: `return typeof movie.title === 'string' && movie.title.length > 0` },
      { name: 'movie has a year number', code: `return typeof movie.year === 'number'` },
    ],
  },
  'js-object-methods': {
    challengeStarter: `const calculator = {
  add(a, b) {
    return a + b
  },
  // Add subtract here.
}`,
    challengeTests: [
      { name: 'subtract is a function', code: `return typeof calculator.subtract === 'function'` },
      { name: 'subtracts smaller from larger', code: `return calculator.subtract(10, 4) === 6` },
      { name: 'subtracts larger from smaller', code: `return calculator.subtract(4, 10) === -6` },
    ],
  },
  'js-factory-functions': {
    challengeStarter: `function createProduct(name, price) {
  // Return an object with name and price.
}`,
    challengeTests: [
      { name: 'creates keyboard product', code: `return JSON.stringify(createProduct('Keyboard', 99)) === JSON.stringify({ name: 'Keyboard', price: 99 })` },
      { name: 'creates mouse product', code: `return JSON.stringify(createProduct('Mouse', 25)) === JSON.stringify({ name: 'Mouse', price: 25 })` },
    ],
  },
  'js-closures': {
    challengeStarter: `function createCounter() {
  // Start count at 10.
  // Return a function that increases and returns count.
}`,
    challengeTests: [
      { name: 'first call returns 11', code: `const next = createCounter(); return next() === 11` },
      { name: 'second call returns 12', code: `const next = createCounter(); next(); return next() === 12` },
      { name: 'separate counters do not share state', code: `const a = createCounter(); const b = createCounter(); a(); return b() === 11` },
    ],
  },
  'js-callbacks': {
    challengeStarter: `function runThreeTimes(callback) {
  // Call callback three times.
}`,
    challengeTests: [
      { name: 'calls callback three times', code: `let count = 0; runThreeTimes(() => count = count + 1); return count === 3` },
      { name: 'does not require a return value', code: `let text = ''; runThreeTimes(() => text += 'x'); return text === 'xxx'` },
    ],
  },
  'js-array-methods': {
    challengeStarter: `const numbers = [3, 1, 4, 2]

// Use filter to keep only numbers less than 3.
const lessThanThree = []`,
    challengeTests: [
      { name: 'lessThanThree is [1, 2]', code: `return JSON.stringify(lessThanThree) === JSON.stringify([1, 2])` },
      { name: 'original numbers stayed the same', code: `return JSON.stringify(numbers) === JSON.stringify([3, 1, 4, 2])` },
    ],
  },
  'ts-primitives': {
    challengeStarter: `// In the real TypeScript file, add type annotations too.
const userName = ''
const userAge = 0
const isStudent = false`,
    challengeTests: [
      { name: 'userName is a non-empty string', code: `return typeof userName === 'string' && userName.length > 0` },
      { name: 'userAge is a number above 0', code: `return typeof userAge === 'number' && userAge > 0` },
      { name: 'isStudent is a boolean', code: `return typeof isStudent === 'boolean'` },
    ],
  },
  'ts-type-aliases': {
    challengeStarter: `// In TypeScript, also create: type User = { name: string; email: string }
const user = {
  name: '',
  email: '',
}`,
    challengeTests: [
      { name: 'user has a name', code: `return typeof user.name === 'string' && user.name.length > 0` },
      { name: 'user has an email', code: `return typeof user.email === 'string' && user.email.includes('@')` },
    ],
  },
  'ts-interfaces': {
    challengeStarter: `// In TypeScript, also create: interface Pet { name: string; age: number }
const pet = {
  name: '',
  age: 0,
}`,
    challengeTests: [
      { name: 'pet has a name', code: `return typeof pet.name === 'string' && pet.name.length > 0` },
      { name: 'pet has an age', code: `return typeof pet.age === 'number' && pet.age > 0` },
    ],
  },
  'ts-optional-properties': {
    challengeStarter: `// In TypeScript, imageUrl would be optional with imageUrl?: string.
const profile = {
  username: 'code_student',
  imageUrl: '',
}`,
    challengeTests: [
      { name: 'profile has username', code: `return typeof profile.username === 'string' && profile.username.length > 0` },
      { name: 'imageUrl exists as a string', code: `return typeof profile.imageUrl === 'string'` },
    ],
  },
  'ts-unions': {
    challengeStarter: `// In TypeScript, create: type Size = 'small' | 'medium' | 'large'
const size = ''`,
    challengeTests: [
      { name: 'size is one valid option', code: `return ['small', 'medium', 'large'].includes(size)` },
    ],
  },
  'ts-function-parameters': {
    challengeStarter: `function getFullName(firstName, lastName) {
  // Return the two names with a space between them.
}`,
    challengeTests: [
      { name: 'combines Ada Lovelace', code: `return getFullName('Ada', 'Lovelace') === 'Ada Lovelace'` },
      { name: 'combines Grace Hopper', code: `return getFullName('Grace', 'Hopper') === 'Grace Hopper'` },
    ],
  },
  'ts-return-types': {
    challengeStarter: `function getInitials(firstName, lastName) {
  // Return the first letter of each name.
}`,
    challengeTests: [
      { name: 'gets AL', code: `return getInitials('Ada', 'Lovelace') === 'AL'` },
      { name: 'gets GH', code: `return getInitials('Grace', 'Hopper') === 'GH'` },
    ],
  },
  'ts-generics': {
    challengeStarter: `function getLastItem(items) {
  // Return the last item in the array.
}`,
    challengeTests: [
      { name: 'gets last string', code: `return getLastItem(['Ana', 'Ben', 'Cara']) === 'Cara'` },
      { name: 'gets last number', code: `return getLastItem([10, 20, 30]) === 30` },
    ],
  },
  'ts-typed-arrays': {
    challengeStarter: `// In TypeScript, this would be typed as boolean[].
const answers = []`,
    challengeTests: [
      { name: 'answers is an array', code: `return Array.isArray(answers)` },
      { name: 'answers only contains booleans', code: `return answers.length > 0 && answers.every((answer) => typeof answer === 'boolean')` },
    ],
  },
  'ts-typed-objects': {
    challengeStarter: `const item = {
  id: 1,
  name: 'Mouse',
  quantity: 2,
  // Add price.
}`,
    challengeTests: [
      { name: 'item has a price number', code: `return typeof item.price === 'number' && item.price > 0` },
      { name: 'item still has quantity', code: `return item.quantity === 2` },
    ],
  },
  'react-props': {
    challengeStarter: `function Greeting(props) {
  // Return a string that uses props.name and props.language.
}`,
    challengeTests: [
      { name: 'uses name and language', code: `return Greeting({ name: 'Luis', language: 'TypeScript' }).includes('Luis') && Greeting({ name: 'Luis', language: 'TypeScript' }).includes('TypeScript')` },
    ],
  },
  'react-children': {
    challengeStarter: `function Card(children) {
  // Return the children wrapped in a simple string.
}`,
    challengeTests: [
      { name: 'returns the child content', code: `return Card('Keep practicing').includes('Keep practicing')` },
    ],
  },
  'react-usestate': {
    challengeStarter: `function decrease(count) {
  // Return count minus 1.
}`,
    challengeTests: [
      { name: 'decreases 3 to 2', code: `return decrease(3) === 2` },
      { name: 'decreases 0 to -1', code: `return decrease(0) === -1` },
    ],
  },
  'react-derived-state': {
    challengeStarter: `const firstName = 'Ada'
const lastName = 'Lovelace'

// Create fullName from firstName and lastName.
const fullName = ''`,
    challengeTests: [
      { name: 'fullName is Ada Lovelace', code: `return fullName === 'Ada Lovelace'` },
    ],
  },
  'react-controlled-inputs': {
    challengeStarter: `function previewName(name) {
  // Return a live preview message for the name.
}`,
    challengeTests: [
      { name: 'shows typed name', code: `return previewName('Luis').includes('Luis')` },
      { name: 'returns a string', code: `return typeof previewName('Ana') === 'string'` },
    ],
  },
  'react-rendering-lists': {
    challengeStarter: `const products = []

// Add three product names to the array.`,
    challengeTests: [
      { name: 'products is an array', code: `return Array.isArray(products)` },
      { name: 'has three products', code: `return products.length === 3` },
      { name: 'all products are strings', code: `return products.every((product) => typeof product === 'string')` },
    ],
  },
  'react-filtering-lists': {
    challengeStarter: `const products = [
  { name: 'Pen', price: 3 },
  { name: 'Desk', price: 120 },
  { name: 'Book', price: 15 },
]

// Keep only products cheaper than 50.
const cheaperThan50 = []`,
    challengeTests: [
      { name: 'keeps Pen and Book', code: `return JSON.stringify(cheaperThan50.map((product) => product.name)) === JSON.stringify(['Pen', 'Book'])` },
    ],
  },
  'react-composition': {
    challengeStarter: `function Layout(title, content) {
  // Return an object with title and content.
}`,
    challengeTests: [
      { name: 'returns title and content', code: `const result = Layout('Study Notes', 'One concept at a time.'); return result.title === 'Study Notes' && result.content === 'One concept at a time.'` },
    ],
  },
  'algo-find-max': {
    challengeStarter: `function findMinNumber(numbers) {
  // Return the smallest number in the array.
}`,
    challengeTests: [
      { name: 'finds 2', code: `return findMinNumber([4, 9, 2, 12, 7]) === 2` },
      { name: 'finds negative numbers', code: `return findMinNumber([3, -5, 10]) === -5` },
    ],
  },
  'algo-reverse-string': {
    challengeStarter: `function reverseText(text) {
  // Return text reversed.
}`,
    challengeTests: [
      { name: 'reverses react', code: `return reverseText('react') === 'tcaer'` },
      { name: 'reverses code', code: `return reverseText('code') === 'edoc'` },
    ],
  },
  'algo-palindrome': {
    challengeStarter: `function isPalindrome(text) {
  // Return true when text reads the same backward.
}`,
    challengeTests: [
      { name: 'level is palindrome', code: `return isPalindrome('level') === true` },
      { name: 'react is not palindrome', code: `return isPalindrome('react') === false` },
    ],
  },
  'algo-two-sum': {
    challengeStarter: `function hasTwoSum(numbers, target) {
  // Return true if any two numbers add to target.
}`,
    challengeTests: [
      { name: 'finds 2 + 7', code: `return hasTwoSum([2, 7, 11], 9) === true` },
      { name: 'returns false when no pair exists', code: `return hasTwoSum([1, 2, 3], 10) === false` },
    ],
  },
  'algo-count-occurrences': {
    challengeStarter: `function countLetters(letters) {
  // Return an object that counts each letter.
}`,
    challengeTests: [
      { name: 'counts a and b', code: `return JSON.stringify(countLetters(['a', 'b', 'a'])) === JSON.stringify({ a: 2, b: 1 })` },
    ],
  },
  'algo-frequency-map': {
    challengeStarter: `function createFrequencyMap(items) {
  // Return an object that counts each item.
}`,
    challengeTests: [
      { name: 'counts letters', code: `return JSON.stringify(createFrequencyMap(['a', 'b', 'a'])) === JSON.stringify({ a: 2, b: 1 })` },
      { name: 'counts words', code: `return JSON.stringify(createFrequencyMap(['tea', 'tea', 'bread'])) === JSON.stringify({ tea: 2, bread: 1 })` },
    ],
  },
  'algo-chunk-array': {
    challengeStarter: `function chunkArray(items, size) {
  // Return an array of smaller arrays.
}`,
    challengeTests: [
      { name: 'chunks by two', code: `return JSON.stringify(chunkArray([1, 2, 3, 4], 2)) === JSON.stringify([[1, 2], [3, 4]])` },
      { name: 'keeps leftover item', code: `return JSON.stringify(chunkArray([1, 2, 3, 4, 5], 2)) === JSON.stringify([[1, 2], [3, 4], [5]])` },
    ],
  },
  'algo-remove-duplicates': {
    challengeStarter: `function removeDuplicateNames(names) {
  // Return a new array without duplicate names.
}`,
    challengeTests: [
      { name: 'removes duplicates', code: `return JSON.stringify(removeDuplicateNames(['Ana', 'Ben', 'Ana'])) === JSON.stringify(['Ana', 'Ben'])` },
    ],
  },
  'algo-search-by-name': {
    challengeStarter: `function searchProductsByName(products, search) {
  // Return products whose name includes the search text.
}`,
    challengeTests: [
      { name: 'searches case-insensitively', code: `const products = [{ name: 'Tea' }, { name: 'Bread' }]; return JSON.stringify(searchProductsByName(products, 'te')) === JSON.stringify([{ name: 'Tea' }])` },
    ],
  },
  'algo-sort-by-price': {
    challengeStarter: `function sortMostExpensiveFirst(products) {
  // Return products sorted from highest price to lowest price.
}`,
    challengeTests: [
      { name: 'sorts descending', code: `const result = sortMostExpensiveFirst([{ name: 'Cable', price: 10 }, { name: 'Monitor', price: 200 }]); return result[0].name === 'Monitor' && result[1].name === 'Cable'` },
    ],
  },
  'algo-filter-by-category': {
    challengeStarter: `function filterFoodProducts(products) {
  // Return only products where category is 'food'.
}`,
    challengeTests: [
      { name: 'keeps food only', code: `const products = [{ name: 'Tea', category: 'drink' }, { name: 'Bread', category: 'food' }]; return JSON.stringify(filterFoodProducts(products)) === JSON.stringify([{ name: 'Bread', category: 'food' }])` },
    ],
  },
  'algo-group-by-category': {
    challengeStarter: `function groupStudentsByClass(students) {
  // Return an object where each class name contains student names.
}`,
    challengeTests: [
      { name: 'groups two classes', code: `const students = [{ name: 'Ana', className: 'A' }, { name: 'Ben', className: 'B' }, { name: 'Cara', className: 'A' }]; return JSON.stringify(groupStudentsByClass(students)) === JSON.stringify({ A: ['Ana', 'Cara'], B: ['Ben'] })` },
    ],
  },
  'algo-total-price': {
    challengeStarter: `const cart = [
  { name: 'Keyboard', price: 100, quantity: 1 },
  { name: 'Cable', price: 10, quantity: 2 },
  // Add a third item.
]

// Recalculate the total.
const total = 0`,
    challengeTests: [
      { name: 'cart has three items', code: `return cart.length === 3` },
      { name: 'total includes every item quantity', code: `return total === cart.reduce((sum, item) => sum + item.price * item.quantity, 0) && total > 120` },
    ],
  },
  'algo-cart-quantity': {
    challengeStarter: `function addToCart(cart, product) {
  // If product exists, increase quantity.
  // If product is new, add it with quantity 1.
}`,
    challengeTests: [
      { name: 'increases existing product', code: `const result = addToCart([{ id: 1, name: 'Tea', quantity: 1 }], { id: 1, name: 'Tea' }); return result[0].quantity === 2` },
      { name: 'adds new product', code: `const result = addToCart([], { id: 2, name: 'Bread' }); return result.length === 1 && result[0].quantity === 1` },
    ],
  },
}

const baseLessons: Lesson[] = [
  {
    id: 'js-variables',
    sectionId: 'javascript',
    title: 'Variables',
    explanation: 'A variable is a named box for a value. Use const when the name will not be reassigned, and let when it will change.',
    code: `const studentName = 'Luis'
let score = 7

// We can reassign a let variable.
score = score + 1

console.log(studentName, score)`,
    output: 'Luis 8',
    challenge: 'Create a const called city and a let called temperature. Change the temperature once.',
  },
  {
    id: 'js-functions',
    sectionId: 'javascript',
    title: 'Functions',
    explanation: 'A function groups steps together so you can run them by name. Parameters are the values a function receives.',
    code: `function greet(name) {
  // name is a parameter.
  return 'Hello, ' + name
}

console.log(greet('Maya'))`,
    output: 'Hello, Maya',
    challenge: 'Write a function called sayGoodbye that receives a name and returns a goodbye message.',
  },
  {
    id: 'js-function-declarations',
    sectionId: 'javascript',
    title: 'Function declarations',
    explanation: 'A function declaration starts with the function keyword and gives the function a name. It is a clear beginner-friendly way to define reusable behavior.',
    code: `function double(number) {
  return number * 2
}

console.log(double(4))`,
    output: '8',
    challenge: 'Create a function declaration called double that returns a number multiplied by 2.',
  },
  {
    id: 'js-function-expressions',
    sectionId: 'javascript',
    title: 'Function expressions',
    explanation: 'A function expression stores a function in a variable. This helps you understand that functions are values in JavaScript.',
    code: `const triple = function (number) {
  return number * 3
}

console.log(triple(3))`,
    output: '9',
    challenge: 'Create a function expression called triple that returns a number multiplied by 3.',
  },
  {
    id: 'js-arrow-functions',
    sectionId: 'javascript',
    title: 'Arrow functions',
    explanation: 'Arrow functions are shorter function expressions. You will see them constantly in React event handlers and array methods.',
    code: `const square = (number) => {
  return number * number
}

console.log(square(5))`,
    output: '25',
    challenge: 'Create an arrow function called square that returns a number multiplied by itself.',
  },
  {
    id: 'js-default-parameters',
    sectionId: 'javascript',
    title: 'Default parameters',
    explanation: 'A default parameter gives a fallback value when the caller does not pass an argument.',
    code: `function greetUser(name = 'friend') {
  return 'Hello, ' + name
}

console.log(greetUser('Ana'))
console.log(greetUser())`,
    output: 'Hello, Ana\nHello, friend',
    challenge: 'Create greetUser so it greets a provided name or "friend" when no name is provided.',
  },
  {
    id: 'js-rest-parameters',
    sectionId: 'javascript',
    title: 'Rest parameters',
    explanation: 'Rest parameters collect many arguments into one array. This is useful when a function can receive any number of values.',
    code: `function sumAll(...numbers) {
  return numbers.reduce((total, number) => total + number, 0)
}

console.log(sumAll(1, 2, 3))`,
    output: '6',
    challenge: 'Create sumAll so it accepts any amount of numbers and returns their total.',
  },
  {
    id: 'js-implicit-return',
    sectionId: 'javascript',
    title: 'Implicit returns',
    explanation: 'An arrow function can return one expression without writing return when you skip the curly braces.',
    code: `const addOne = (number) => number + 1

console.log(addOne(4))`,
    output: '5',
    challenge: 'Create addOne as an arrow function with an implicit return.',
  },
  {
    id: 'js-function-scope',
    sectionId: 'javascript',
    title: 'Function scope',
    explanation: 'Variables created inside a function only exist inside that function. This keeps different parts of your code from accidentally sharing names.',
    code: `function createMessage(name) {
  const greeting = 'Hello'
  return greeting + ' ' + name
}

console.log(createMessage('Ana'))`,
    output: 'Hello Ana',
    challenge: 'Create createMessage using a variable inside the function and return the full message.',
  },
  {
    id: 'js-return-values',
    sectionId: 'javascript',
    title: 'Return values',
    explanation: 'return sends a value back to the place where the function was called. Without return, the result is undefined.',
    code: `function add(a, b) {
  return a + b
}

const total = add(2, 3)

console.log(total)`,
    output: '5',
    challenge: 'Write a multiply function that returns the result of two numbers.',
  },
  {
    id: 'js-arrays',
    sectionId: 'javascript',
    title: 'Arrays',
    explanation: 'An array stores an ordered list. Each item has an index, starting at 0.',
    code: `const colors = ['red', 'green', 'blue']

console.log(colors[0])
console.log(colors.length)`,
    output: 'red\n3',
    challenge: 'Create an array of three foods and log the second food.',
  },
  {
    id: 'js-array-access',
    sectionId: 'javascript',
    title: 'Array access',
    explanation: 'Array items are read by index. The first item is index 0, and the last item is usually length minus 1.',
    code: `const scores = [10, 20, 30]

const firstScore = scores[0]
const lastScore = scores[scores.length - 1]

console.log(firstScore, lastScore)`,
    output: '10 30',
    challenge: 'Read the first and last scores from an array.',
  },
  {
    id: 'js-array-add-remove',
    sectionId: 'javascript',
    title: 'Adding and removing array items',
    explanation: 'push adds to the end of an array. shift removes from the start. These methods change the original array.',
    code: `const names = ['Ana', 'Ben']

names.push('Cara')
names.shift()

console.log(names)`,
    output: '["Ben", "Cara"]',
    challenge: 'Add Cara to the end and remove Ana from the start.',
  },
  {
    id: 'js-array-spread',
    sectionId: 'javascript',
    title: 'Array spread',
    explanation: 'The spread operator copies array items into a new array. This is very common in React state updates.',
    code: `const oldNumbers = [1, 2]
const newNumbers = [...oldNumbers, 3]

console.log(oldNumbers)
console.log(newNumbers)`,
    output: '[1, 2]\n[1, 2, 3]',
    challenge: 'Create a new array with 3 added while keeping the old array unchanged.',
  },
  {
    id: 'js-array-destructuring',
    sectionId: 'javascript',
    title: 'Array destructuring',
    explanation: 'Destructuring pulls array values into named variables. React useState uses this pattern.',
    code: `const colors = ['red', 'green', 'blue']
const [firstColor, secondColor] = colors

console.log(firstColor, secondColor)`,
    output: 'red green',
    challenge: 'Use destructuring to create firstColor and secondColor.',
  },
  {
    id: 'js-objects',
    sectionId: 'javascript',
    title: 'Objects',
    explanation: 'An object stores related values using property names. Objects are great for describing one thing.',
    code: `const book = {
  title: 'Clean Code',
  pages: 464,
}

console.log(book.title)`,
    output: 'Clean Code',
    challenge: 'Create a movie object with title and year properties.',
  },
  {
    id: 'js-object-methods',
    sectionId: 'javascript',
    title: 'Object methods',
    explanation: 'A method is a function stored on an object. Methods can use the object data to do work.',
    code: `const calculator = {
  add(a, b) {
    return a + b
  },
}

console.log(calculator.add(4, 6))`,
    output: '10',
    challenge: 'Add a subtract method to the calculator object.',
  },
  {
    id: 'js-factory-functions',
    sectionId: 'javascript',
    title: 'Factory functions',
    explanation: 'A factory function creates and returns a new object. This avoids repeating the same object shape by hand.',
    code: `function createUser(name, role) {
  return {
    name,
    role,
    isAdmin: role === 'admin',
  }
}

console.log(createUser('Ana', 'admin'))`,
    output: '{ name: "Ana", role: "admin", isAdmin: true }',
    challenge: 'Create a createProduct factory with name and price.',
  },
  {
    id: 'js-closures',
    sectionId: 'javascript',
    title: 'Closures',
    explanation: 'A closure happens when an inner function remembers variables from an outer function.',
    code: `function createCounter() {
  let count = 0

  return function increment() {
    count = count + 1
    return count
  }
}

const next = createCounter()
console.log(next())
console.log(next())`,
    output: '1\n2',
    challenge: 'Change the counter so it starts at 10 instead of 0.',
  },
  {
    id: 'js-callbacks',
    sectionId: 'javascript',
    title: 'Callbacks',
    explanation: 'A callback is a function passed into another function. The receiving function decides when to call it.',
    code: `function runTwice(callback) {
  callback()
  callback()
}

runTwice(function () {
  console.log('Practice')
})`,
    output: 'Practice\nPractice',
    challenge: 'Write runThreeTimes and pass it a callback that logs your name.',
  },
  {
    id: 'js-array-methods',
    sectionId: 'javascript',
    title: 'map / filter / reduce / sort',
    explanation: 'These array methods transform, select, combine, and order values without changing your original idea.',
    code: `const numbers = [3, 1, 4, 2]

const doubled = numbers.map((number) => number * 2)
const bigNumbers = numbers.filter((number) => number > 2)
const total = numbers.reduce((sum, number) => sum + number, 0)
const sorted = [...numbers].sort((a, b) => a - b)

console.log(doubled, bigNumbers, total, sorted)`,
    output: '[6, 2, 8, 4] [3, 4] 10 [1, 2, 3, 4]',
    challenge: 'Use filter to keep only numbers less than 3.',
  },
  {
    id: 'ts-primitives',
    sectionId: 'typescript',
    title: 'Primitive types',
    explanation: 'TypeScript can label simple values like strings, numbers, and booleans so mistakes are easier to catch.',
    code: `const name: string = 'Sam'
const age: number = 28
const isLearning: boolean = true

console.log(name, age, isLearning)`,
    output: 'Sam 28 true',
    challenge: 'Create one typed string, one typed number, and one typed boolean.',
  },
  {
    id: 'ts-type-inference',
    sectionId: 'typescript',
    title: 'Type inference',
    explanation: 'TypeScript can often understand a type from the value you assign. You do not always need to write the type yourself.',
    code: `const courseName = 'React Basics'
const lessonCount = 12

// TypeScript infers string and number.
console.log(courseName, lessonCount)`,
    output: 'React Basics 12',
    challenge: 'Create two inferred variables: one string and one number.',
  },
  {
    id: 'ts-literal-types',
    sectionId: 'typescript',
    title: 'Literal types',
    explanation: 'A literal type allows exact values, not just broad types. This is helpful for modes, statuses, sizes, and variants.',
    code: `type ButtonVariant = 'primary' | 'secondary'

const variant: ButtonVariant = 'primary'

console.log(variant)`,
    output: 'primary',
    challenge: 'Create a Theme type that allows only light or dark.',
  },
  {
    id: 'ts-type-narrowing',
    sectionId: 'typescript',
    title: 'Type narrowing',
    explanation: 'Narrowing means checking a value before using it. After the check, TypeScript knows more about the value.',
    code: `function printId(id: string | number) {
  if (typeof id === 'string') {
    return id.toUpperCase()
  }

  return id.toFixed(0)
}

console.log(printId('abc'))`,
    output: 'ABC',
    challenge: 'Create a function that handles a string or boolean differently.',
  },
  {
    id: 'ts-type-aliases',
    sectionId: 'typescript',
    title: 'Type aliases',
    explanation: 'A type alias gives a name to a type. This is useful when the same shape appears in more than one place.',
    code: `type Product = {
  name: string
  price: number
}

const keyboard: Product = {
  name: 'Keyboard',
  price: 99,
}

console.log(keyboard.name)`,
    output: 'Keyboard',
    challenge: 'Create a User type with name and email.',
  },
  {
    id: 'ts-arrays-of-objects',
    sectionId: 'typescript',
    title: 'Arrays of objects',
    explanation: 'When an array stores objects, type the shape of each item. This pattern appears constantly in React lists.',
    code: `type Student = {
  id: number
  name: string
}

const students: Student[] = [
  { id: 1, name: 'Ana' },
  { id: 2, name: 'Ben' },
]

console.log(students[0].name)`,
    output: 'Ana',
    challenge: 'Create a typed Product array with id, name, and price.',
  },
  {
    id: 'ts-interfaces',
    sectionId: 'typescript',
    title: 'Interfaces',
    explanation: 'An interface describes the shape of an object. It is common for props, API data, and domain models.',
    code: `interface Course {
  title: string
  lessons: number
}

const reactCourse: Course = {
  title: 'React Basics',
  lessons: 12,
}

console.log(reactCourse.lessons)`,
    output: '12',
    challenge: 'Create an interface called Pet with name and age.',
  },
  {
    id: 'ts-optional-properties',
    sectionId: 'typescript',
    title: 'Optional properties',
    explanation: 'A question mark means a property may exist, but it is not required.',
    code: `type Profile = {
  username: string
  bio?: string
}

const profile: Profile = {
  username: 'code_student',
}

console.log(profile.bio ?? 'No bio yet')`,
    output: 'No bio yet',
    challenge: 'Add an optional imageUrl property to Profile.',
  },
  {
    id: 'ts-unions',
    sectionId: 'typescript',
    title: 'Union types',
    explanation: 'A union allows a value to be one of a few types or exact values.',
    code: `type Status = 'idle' | 'loading' | 'success'

let status: Status = 'idle'
status = 'success'

console.log(status)`,
    output: 'success',
    challenge: 'Create a Size union with small, medium, and large.',
  },
  {
    id: 'ts-function-parameters',
    sectionId: 'typescript',
    title: 'Function parameter types',
    explanation: 'Parameter types tell TypeScript what kind of arguments a function expects.',
    code: `function formatPrice(price: number, currency: string) {
  return currency + price.toFixed(2)
}

console.log(formatPrice(12.5, '$'))`,
    output: '$12.50',
    challenge: 'Type a function that receives firstName and lastName strings.',
  },
  {
    id: 'ts-return-types',
    sectionId: 'typescript',
    title: 'Return types',
    explanation: 'A return type tells TypeScript what kind of value a function sends back.',
    code: `function isAdult(age: number): boolean {
  return age >= 18
}

console.log(isAdult(21))`,
    output: 'true',
    challenge: 'Write a getInitials function that returns a string.',
  },
  {
    id: 'ts-generics',
    sectionId: 'typescript',
    title: 'Generics',
    explanation: 'A generic lets a function keep track of a type without knowing the exact type in advance.',
    code: `function getFirstItem<T>(items: T[]): T {
  return items[0]
}

const firstName = getFirstItem(['Ana', 'Ben'])
const firstScore = getFirstItem([90, 75])

console.log(firstName, firstScore)`,
    output: 'Ana 90',
    challenge: 'Write a getLastItem generic function.',
  },
  {
    id: 'ts-generic-constraints',
    sectionId: 'typescript',
    title: 'Generic constraints',
    explanation: 'A generic constraint says a generic type must have certain properties. This keeps the function flexible but still safe.',
    code: `function getName<T extends { name: string }>(item: T): string {
  return item.name
}

console.log(getName({ name: 'Ana', age: 22 }))`,
    output: 'Ana',
    challenge: 'Create a generic getId function for items that have an id.',
  },
  {
    id: 'ts-typed-arrays',
    sectionId: 'typescript',
    title: 'Typed arrays',
    explanation: 'Typed arrays help TypeScript protect each item in a list.',
    code: `const scores: number[] = [80, 95, 72]
const names: Array<string> = ['Ivy', 'Noah']

console.log(scores[1])
console.log(names.join(', '))`,
    output: '95\nIvy, Noah',
    challenge: 'Create a typed array of booleans called answers.',
  },
  {
    id: 'ts-typed-objects',
    sectionId: 'typescript',
    title: 'Typed objects',
    explanation: 'Typed objects make sure every required property exists and has the correct type.',
    code: `type CartItem = {
  id: number
  name: string
  quantity: number
}

const item: CartItem = {
  id: 1,
  name: 'Mouse',
  quantity: 2,
}

console.log(item.quantity)`,
    output: '2',
    challenge: 'Add a price property to CartItem and update the item.',
  },
  {
    id: 'ts-null-undefined',
    sectionId: 'typescript',
    title: 'null and undefined',
    explanation: 'null usually means intentionally empty. undefined usually means a value was not provided yet. TypeScript makes you handle both before using the value.',
    code: `type User = {
  name: string
  email?: string
  selectedPlan: string | null
}

function getEmail(user: User): string {
  // email can be undefined because it is optional.
  return user.email ?? 'No email'
}

function getPlan(user: User): string {
  // selectedPlan can be null because empty is intentional.
  return user.selectedPlan ?? 'No plan selected'
}

const user: User = { name: 'Ana', selectedPlan: null }

console.log(getEmail(user))
console.log(getPlan(user))`,
    output: 'No email\nNo plan selected',
    challenge: 'Write getDisplayName so it returns the name or "Guest" when the value is missing.',
    challengeStarter: `function getDisplayName(name) {
  // Return name when it exists, otherwise return 'Guest'.
}`,
    challengeTests: [
      { name: 'uses a provided name', code: `return getDisplayName('Luis') === 'Luis'` },
      { name: 'falls back for undefined', code: `return getDisplayName(undefined) === 'Guest'` },
      { name: 'falls back for null', code: `return getDisplayName(null) === 'Guest'` },
    ],
  },
  {
    id: 'ts-type-assertions',
    sectionId: 'typescript',
    title: 'Type assertions',
    explanation: 'A type assertion tells TypeScript you know a more specific type. Use it carefully, because it does not change the runtime value.',
    code: `const input = document.querySelector('input') as HTMLInputElement | null

if (input) {
  console.log(input.value)
}`,
    output: 'The input value is safe to read after the null check.',
    challenge: 'Read value from an object only after checking it exists.',
    challengeStarter: `const field = { value: 'TypeScript' }

// Create fieldValue from field.value.
const fieldValue = ''`,
    challengeTests: [
      { name: 'fieldValue reads the value', code: `return fieldValue === 'TypeScript'` },
    ],
  },
  {
    id: 'ts-function-types',
    sectionId: 'typescript',
    title: 'Function types',
    explanation: 'A function type describes the parameters and return value of a function stored in a variable or passed around.',
    code: `type MathOperation = (left: number, right: number) => number

const add: MathOperation = (left, right) => left + right

console.log(add(2, 3))`,
    output: '5',
    challenge: 'Create a multiply function that matches a two-number function shape.',
    challengeStarter: `const multiply = (left, right) => {
  // Return the product.
}`,
    challengeTests: [
      { name: 'multiplies 2 and 4', code: `return multiply(2, 4) === 8` },
      { name: 'multiplies 5 and 0', code: `return multiply(5, 0) === 0` },
    ],
  },
  {
    id: 'ts-callback-types',
    sectionId: 'typescript',
    title: 'Callback types',
    explanation: 'Callback types make it clear what kind of function another function expects. This is important for array methods, event handlers, and reusable helpers.',
    code: `type Logger = (message: string) => void

function runLogger(logger: Logger) {
  logger('Saved')
}

runLogger((message) => console.log(message))`,
    output: 'Saved',
    challenge: 'Call a callback once with the message "Done".',
    challengeStarter: `function notify(callback) {
  // Call callback with 'Done'.
}`,
    challengeTests: [
      { name: 'sends Done to callback', code: `let message = ''; notify((value) => message = value); return message === 'Done'` },
    ],
  },
  {
    id: 'ts-function-overloads',
    sectionId: 'typescript',
    title: 'Function overloads',
    explanation: 'Overloads describe different ways one function can be called. The implementation handles the shared runtime logic.',
    code: `function formatId(id: number): string
function formatId(id: string): string
function formatId(id: number | string): string {
  return 'ID-' + id
}

console.log(formatId(42))
console.log(formatId('abc'))`,
    output: 'ID-42\nID-abc',
    challenge: 'Create formatValue so it handles strings and numbers.',
    challengeStarter: `function formatValue(value) {
  // Return 'Value: ' plus the value.
}`,
    challengeTests: [
      { name: 'formats a string', code: `return formatValue('tea') === 'Value: tea'` },
      { name: 'formats a number', code: `return formatValue(7) === 'Value: 7'` },
    ],
  },
  {
    id: 'ts-intersection-types',
    sectionId: 'typescript',
    title: 'Intersection types',
    explanation: 'An intersection combines multiple types into one. The final value must satisfy all the parts.',
    code: `type Product = { id: number; name: string }
type Priced = { price: number }

type PricedProduct = Product & Priced

const item: PricedProduct = { id: 1, name: 'Book', price: 12 }

console.log(item.price)`,
    output: '12',
    challenge: 'Create one object that has user fields and permission fields.',
    challengeStarter: `const adminUser = {
  name: 'Ana',
  // Add canEdit: true
}`,
    challengeTests: [
      { name: 'has a name', code: `return adminUser.name === 'Ana'` },
      { name: 'has canEdit permission', code: `return adminUser.canEdit === true` },
    ],
  },
  {
    id: 'ts-record-type',
    sectionId: 'typescript',
    title: 'Record type',
    explanation: 'Record<Key, Value> describes an object where every key has the same value shape. It is useful for dictionaries and lookup tables.',
    code: `type ProductById = Record<number, { name: string; price: number }>

const products: ProductById = {
  1: { name: 'Tea', price: 3 },
  2: { name: 'Bread', price: 4 },
}

console.log(products[1].name)`,
    output: 'Tea',
    challenge: 'Create an object that stores scores by student name.',
    challengeStarter: `const scoresByName = {
  Ana: 0,
  Ben: 0,
}`,
    challengeTests: [
      { name: 'Ana has a score', code: `return typeof scoresByName.Ana === 'number' && scoresByName.Ana > 0` },
      { name: 'Ben has a score', code: `return typeof scoresByName.Ben === 'number' && scoresByName.Ben > 0` },
    ],
  },
  {
    id: 'ts-pick-omit',
    sectionId: 'typescript',
    title: 'Pick and Omit',
    explanation: 'Pick creates a type with only selected properties. Omit creates a type with selected properties removed.',
    code: `type User = {
  id: number
  name: string
  password: string
}

type UserPreview = Pick<User, 'id' | 'name'>
type PublicUser = Omit<User, 'password'>

const preview: UserPreview = { id: 1, name: 'Ana' }
const publicUser: PublicUser = { id: 1, name: 'Ana' }

console.log(preview.name)
console.log(publicUser.name)`,
    output: 'Ana\nAna',
    challenge: 'Create a public profile object without a password field.',
    challengeStarter: `const publicProfile = {
  id: 1,
  name: 'Luis',
  password: 'remove-me',
}`,
    challengeTests: [
      { name: 'keeps id and name', code: `return publicProfile.id === 1 && publicProfile.name === 'Luis'` },
      { name: 'removes password', code: `return !('password' in publicProfile)` },
    ],
  },
  {
    id: 'ts-classes',
    sectionId: 'typescript',
    title: 'Classes',
    explanation: 'A class is a blueprint for objects. TypeScript can type constructor values, properties, and methods.',
    code: `class CartItem {
  name: string
  price: number

  constructor(name: string, price: number) {
    this.name = name
    this.price = price
  }

  getLabel(): string {
    return this.name + ' costs ' + this.price
  }
}

console.log(new CartItem('Mouse', 20).getLabel())`,
    output: 'Mouse costs 20',
    challenge: 'Create a Product class with a getLabel method.',
    challengeStarter: `class Product {
  constructor(name, price) {
    this.name = name
    this.price = price
  }

  getLabel() {
    // Return "name: price".
  }
}`,
    challengeTests: [
      { name: 'returns product label', code: `return new Product('Tea', 3).getLabel() === 'Tea: 3'` },
    ],
  },
  {
    id: 'ts-access-modifiers',
    sectionId: 'typescript',
    title: 'Access modifiers',
    explanation: 'public, private, and protected control where class properties and methods can be used. private is common for internal details.',
    code: `class Counter {
  private count = 0

  increase() {
    this.count = this.count + 1
    return this.count
  }
}

console.log(new Counter().increase())`,
    output: '1',
    challenge: 'Create a counter object that only changes count through a method.',
    challengeStarter: `function createCounter() {
  let count = 0

  return {
    increase() {
      // Increase and return count.
    },
  }
}`,
    challengeTests: [
      { name: 'increases to 1', code: `const counter = createCounter(); return counter.increase() === 1` },
      { name: 'keeps private state', code: `const counter = createCounter(); counter.increase(); return counter.increase() === 2` },
    ],
  },
  {
    id: 'ts-implements',
    sectionId: 'typescript',
    title: 'implements',
    explanation: 'implements makes a class promise to match an interface. TypeScript checks that required methods and properties exist.',
    code: `interface Saveable {
  save(): string
}

class Note implements Saveable {
  save() {
    return 'Note saved'
  }
}

console.log(new Note().save())`,
    output: 'Note saved',
    challenge: 'Create an object with a save method that returns "Saved".',
    challengeStarter: `const note = {
  save() {
    // Return 'Saved'.
  },
}`,
    challengeTests: [
      { name: 'has save method', code: `return typeof note.save === 'function'` },
      { name: 'returns Saved', code: `return note.save() === 'Saved'` },
    ],
  },
  {
    id: 'ts-modules',
    sectionId: 'typescript',
    title: 'Modules import/export',
    explanation: 'Modules let files share code. export makes something available, and import brings it into another file.',
    code: `// formatPrice.ts
export function formatPrice(price: number) {
  return '$' + price.toFixed(2)
}

// app.ts
import { formatPrice } from './formatPrice'

console.log(formatPrice(12))`,
    output: '$12.00',
    challenge: 'Create a formatPrice helper function.',
    challengeStarter: `function formatPrice(price) {
  // Return price with a dollar sign and two decimals.
}`,
    challengeTests: [
      { name: 'formats whole number', code: `return formatPrice(12) === '$12.00'` },
      { name: 'formats decimal', code: `return formatPrice(3.5) === '$3.50'` },
    ],
  },
  {
    id: 'ts-import-type',
    sectionId: 'typescript',
    title: 'import type',
    explanation: 'import type imports only TypeScript types. It helps keep runtime JavaScript clean because types disappear after compilation.',
    code: `// types.ts
export type Product = { name: string; price: number }

// ProductCard.ts
import type { Product } from './types'

function getLabel(product: Product) {
  return product.name + ': ' + product.price
}`,
    output: 'The Product type is used for checking, not runtime code.',
    challenge: 'Create a product label from a plain product object.',
    challengeStarter: `const product = { name: 'Book', price: 12 }

function getProductLabel(product) {
  // Return "Book: 12" style text.
}`,
    challengeTests: [
      { name: 'returns product label', code: `return getProductLabel(product) === 'Book: 12'` },
    ],
  },
  {
    id: 'ts-typeof-operator',
    sectionId: 'typescript',
    title: 'typeof type operator',
    explanation: 'typeof can copy the type of an existing value. This is useful when a config object or example data already has the shape you want.',
    code: `const defaultSettings = {
  theme: 'light',
  pageSize: 20,
}

type Settings = typeof defaultSettings

const settings: Settings = { theme: 'dark', pageSize: 10 }

console.log(settings.pageSize)`,
    output: '10',
    challenge: 'Create settings with theme and pageSize values.',
    challengeStarter: `const settings = {
  theme: '',
  pageSize: 0,
}`,
    challengeTests: [
      { name: 'theme is set', code: `return typeof settings.theme === 'string' && settings.theme.length > 0` },
      { name: 'pageSize is positive', code: `return settings.pageSize > 0` },
    ],
  },
  {
    id: 'ts-as-const',
    sectionId: 'typescript',
    title: 'as const',
    explanation: 'as const tells TypeScript to keep exact literal values and readonly arrays/objects instead of widening them to broad strings or numbers.',
    code: `const routes = ['home', 'products', 'cart'] as const

type Route = (typeof routes)[number]

const currentRoute: Route = 'products'

console.log(currentRoute)`,
    output: 'products',
    challenge: 'Create a list of allowed tabs and choose one valid tab.',
    challengeStarter: `const tabs = ['home', 'settings', 'profile']
const currentTab = ''`,
    challengeTests: [
      { name: 'currentTab is valid', code: `return tabs.includes(currentTab)` },
    ],
  },
  {
    id: 'ts-satisfies',
    sectionId: 'typescript',
    title: 'satisfies operator',
    explanation: 'satisfies checks that a value matches a type while keeping the value’s specific inferred type. It is great for config objects.',
    code: `type AppConfig = Record<string, { label: string; visible: boolean }>

const menu = {
  home: { label: 'Home', visible: true },
  cart: { label: 'Cart', visible: false },
} satisfies AppConfig

console.log(menu.home.label)`,
    output: 'Home',
    challenge: 'Create a menu object where each item has label and visible.',
    challengeStarter: `const menu = {
  home: { label: 'Home', visible: true },
  cart: { label: '', visible: false },
}`,
    challengeTests: [
      { name: 'home has a label', code: `return menu.home.label === 'Home'` },
      { name: 'cart has a label', code: `return menu.cart.label.length > 0` },
      { name: 'visible values are booleans', code: `return typeof menu.home.visible === 'boolean' && typeof menu.cart.visible === 'boolean'` },
    ],
  },
  {
    id: 'ts-template-literal-types',
    sectionId: 'typescript',
    title: 'Template literal types',
    explanation: 'Template literal types build string types from other string types. They are useful for routes, event names, and generated keys.',
    code: `type Entity = 'user' | 'product'
type Action = 'created' | 'deleted'
type EventName = \`\${Entity}:\${Action}\`

const eventName: EventName = 'user:created'

console.log(eventName)`,
    output: 'user:created',
    challenge: 'Build an event name from an entity and action.',
    challengeStarter: `function createEventName(entity, action) {
  // Return "entity:action".
}`,
    challengeTests: [
      { name: 'creates user event', code: `return createEventName('user', 'created') === 'user:created'` },
      { name: 'creates product event', code: `return createEventName('product', 'deleted') === 'product:deleted'` },
    ],
  },
  {
    id: 'ts-mapped-types',
    sectionId: 'typescript',
    title: 'Mapped types',
    explanation: 'A mapped type loops over keys at the type level. Utility types like Partial and Record are built from this idea.',
    code: `type Flags<T> = {
  [Key in keyof T]: boolean
}

type Product = { name: string; price: number }
type ProductFlags = Flags<Product>

const visibleFields: ProductFlags = { name: true, price: false }

console.log(visibleFields.name)`,
    output: 'true',
    challenge: 'Create an object that marks fields as visible or hidden.',
    challengeStarter: `const visibleFields = {
  name: false,
  price: false,
}`,
    challengeTests: [
      { name: 'name is visible', code: `return visibleFields.name === true` },
      { name: 'price is boolean', code: `return typeof visibleFields.price === 'boolean'` },
    ],
  },
  {
    id: 'ts-conditional-types',
    sectionId: 'typescript',
    title: 'Conditional types',
    explanation: 'A conditional type chooses one type or another using an extends check. It is like an if statement for types.',
    code: `type IsString<T> = T extends string ? true : false

type NameCheck = IsString<'Ana'>
type AgeCheck = IsString<22>

const result: NameCheck = true

console.log(result)`,
    output: 'true',
    challenge: 'Write a runtime function that checks whether a value is a string.',
    challengeStarter: `function isString(value) {
  // Return true only for strings.
}`,
    challengeTests: [
      { name: 'true for string', code: `return isString('Ana') === true` },
      { name: 'false for number', code: `return isString(22) === false` },
    ],
  },
  {
    id: 'ts-infer',
    sectionId: 'typescript',
    title: 'infer keyword',
    explanation: 'infer captures part of a type inside a conditional type. It is often used to extract function return types or array item types.',
    code: `type ArrayItem<T> = T extends Array<infer Item> ? Item : never

type ProductNames = ArrayItem<string[]>

const name: ProductNames = 'Keyboard'

console.log(name)`,
    output: 'Keyboard',
    challenge: 'Write getFirst so it extracts the first item from an array.',
    challengeStarter: `function getFirst(items) {
  // Return the first item.
}`,
    challengeTests: [
      { name: 'gets first string', code: `return getFirst(['Keyboard', 'Mouse']) === 'Keyboard'` },
      { name: 'gets first number', code: `return getFirst([10, 20]) === 10` },
    ],
  },
  {
    id: 'ts-api-response-types',
    sectionId: 'typescript',
    title: 'API response types',
    explanation: 'API response types describe the data your frontend expects from a server. This makes mapping and rendering safer.',
    code: `type ApiResponse<T> = {
  data: T
  error?: string
}

type Product = { id: number; name: string }

const response: ApiResponse<Product[]> = {
  data: [{ id: 1, name: 'Tea' }],
}

console.log(response.data[0].name)`,
    output: 'Tea',
    challenge: 'Create a response object with a data array.',
    challengeStarter: `const response = {
  data: [],
}`,
    challengeTests: [
      { name: 'data is an array', code: `return Array.isArray(response.data)` },
      { name: 'has one item with name', code: `return response.data.length > 0 && typeof response.data[0].name === 'string'` },
    ],
  },
  {
    id: 'ts-async-functions',
    sectionId: 'typescript',
    title: 'Typed async functions',
    explanation: 'An async function returns a Promise. In TypeScript, Promise<Product[]> means the awaited value is a product array.',
    code: `type Product = { id: number; name: string }

async function getProducts(): Promise<Product[]> {
  return [{ id: 1, name: 'Tea' }]
}

const products = await getProducts()

console.log(products[0].name)`,
    output: 'Tea',
    challenge: 'Create an async function that returns products.',
    challengeStarter: `async function getProducts() {
  // Return an array with one product.
}`,
    challengeTests: [
      { name: 'returns product array', code: `return getProducts().then((products) => Array.isArray(products) && products[0].name === 'Tea')` },
    ],
  },
  {
    id: 'ts-error-state-types',
    sectionId: 'typescript',
    title: 'Error state types',
    explanation: 'UI data often has loading, success, and error states. A union type helps you model those states clearly.',
    code: `type LoadState =
  | { status: 'loading' }
  | { status: 'success'; data: string[] }
  | { status: 'error'; message: string }

const state: LoadState = { status: 'error', message: 'Could not load' }

console.log(state.status)`,
    output: 'error',
    challenge: 'Create a state object for a successful load.',
    challengeStarter: `const state = {
  status: '',
  data: [],
}`,
    challengeTests: [
      { name: 'status is success', code: `return state.status === 'success'` },
      { name: 'data has values', code: `return Array.isArray(state.data) && state.data.length > 0` },
    ],
  },
  {
    id: 'ts-form-types',
    sectionId: 'typescript',
    title: 'Form value types',
    explanation: 'A form type keeps input values organized. It also makes validation easier because every field has a known type.',
    code: `type LoginForm = {
  email: string
  password: string
  rememberMe: boolean
}

const form: LoginForm = {
  email: 'student@example.com',
  password: 'secret',
  rememberMe: true,
}

console.log(form.email)`,
    output: 'student@example.com',
    challenge: 'Create a login form object with email, password, and rememberMe.',
    challengeStarter: `const loginForm = {
  email: '',
  password: '',
  rememberMe: false,
}`,
    challengeTests: [
      { name: 'email looks valid', code: `return loginForm.email.includes('@')` },
      { name: 'password is not empty', code: `return loginForm.password.length > 0` },
      { name: 'rememberMe is boolean', code: `return typeof loginForm.rememberMe === 'boolean'` },
    ],
  },
  {
    id: 'ts-local-storage-types',
    sectionId: 'typescript',
    title: 'localStorage types',
    explanation: 'localStorage stores strings, so typed apps usually parse JSON and validate the result before trusting it.',
    code: `type Settings = { theme: 'light' | 'dark' }

const raw = localStorage.getItem('settings')
const settings: Settings = raw ? JSON.parse(raw) : { theme: 'light' }

console.log(settings.theme)`,
    output: 'light or dark depending on saved data.',
    challenge: 'Parse saved settings with a default fallback.',
    challengeStarter: `function getSettings(raw) {
  // If raw exists, parse it. Otherwise return { theme: 'light' }.
}`,
    challengeTests: [
      { name: 'uses fallback', code: `return getSettings(null).theme === 'light'` },
      { name: 'parses saved value', code: `return getSettings(JSON.stringify({ theme: 'dark' })).theme === 'dark'` },
    ],
  },
  {
    id: 'ts-config-types',
    sectionId: 'typescript',
    title: 'Config object types',
    explanation: 'Config types protect settings that the rest of the app depends on, like feature flags, routes, and limits.',
    code: `type AppConfig = {
  appName: string
  pageSize: number
  features: {
    cart: boolean
    search: boolean
  }
}

const config: AppConfig = {
  appName: 'Study Playground',
  pageSize: 20,
  features: { cart: true, search: true },
}

console.log(config.features.search)`,
    output: 'true',
    challenge: 'Create a config object with appName, pageSize, and feature flags.',
    challengeStarter: `const config = {
  appName: '',
  pageSize: 0,
  features: {
    search: false,
  },
}`,
    challengeTests: [
      { name: 'appName exists', code: `return config.appName.length > 0` },
      { name: 'pageSize is positive', code: `return config.pageSize > 0` },
      { name: 'search feature is enabled', code: `return config.features.search === true` },
    ],
  },
  {
    id: 'react-props',
    sectionId: 'react',
    title: 'Props',
    explanation: 'Props are values passed from a parent component to a child component.',
    code: `type GreetingProps = {
  name: string
}

function Greeting({ name }: GreetingProps) {
  return <p>Hello, {name}</p>
}

<Greeting name="Luis" />`,
    output: 'Hello, Luis',
    challenge: 'Add a second prop called language and show it in the paragraph.',
  },
  {
    id: 'react-children',
    sectionId: 'react',
    title: 'Children',
    explanation: 'children lets a component wrap content written between its opening and closing tags.',
    code: `import type { ReactNode } from 'react'

type PanelProps = {
  children: ReactNode
}

function Panel({ children }: PanelProps) {
  return <section>{children}</section>
}

<Panel>Keep practicing.</Panel>`,
    output: 'Keep practicing.',
    challenge: 'Create a Card component that receives children.',
  },
  {
    id: 'react-usestate',
    sectionId: 'react',
    title: 'useState',
    explanation: 'useState stores a value that can change. When state changes, React renders the component again.',
    code: `const [count, setCount] = useState(0)

function increase() {
  setCount(count + 1)
}

return <button onClick={increase}>{count}</button>`,
    output: 'Clicking the button changes 0 to 1, then 2, then 3...',
    challenge: 'Create a button that decreases the count.',
  },
  {
    id: 'react-derived-state',
    sectionId: 'react',
    title: 'Derived state',
    explanation: 'Derived state is calculated from existing data. You usually do not need another useState for it.',
    code: `const price = 20
const quantity = 3

// This value is derived from price and quantity.
const total = price * quantity

return <p>Total: {total}</p>`,
    output: 'Total: 60',
    challenge: 'Calculate a fullName from firstName and lastName variables.',
  },
  {
    id: 'react-controlled-inputs',
    sectionId: 'react',
    title: 'Controlled inputs',
    explanation: 'A controlled input gets its value from state and updates that state when the user types.',
    code: `const [name, setName] = useState('')

return (
  <input
    value={name}
    onChange={(event) => setName(event.target.value)}
  />
)`,
    output: 'Typing into the input updates the name state.',
    challenge: 'Show a live preview below the input.',
  },
  {
    id: 'react-event-handlers',
    sectionId: 'react',
    title: 'Event handlers',
    explanation: 'Event handlers are functions that run when the user does something, like clicking a button or typing in an input.',
    code: `function SaveButton() {
  function handleClick() {
    console.log('Saved')
  }

  return <button onClick={handleClick}>Save</button>
}`,
    output: 'Clicking the button logs: Saved',
    challenge: 'Create a click handler that logs a message.',
  },
  {
    id: 'react-conditional-rendering',
    sectionId: 'react',
    title: 'Conditional rendering',
    explanation: 'Conditional rendering means showing different UI depending on a value.',
    code: `function StatusMessage({ isLoggedIn }: { isLoggedIn: boolean }) {
  if (isLoggedIn) {
    return <p>Welcome back</p>
  }

  return <p>Please log in</p>
}`,
    output: 'isLoggedIn true shows Welcome back. false shows Please log in.',
    challenge: 'Render one message when a cart is empty and another when it has items.',
  },
  {
    id: 'react-rendering-lists',
    sectionId: 'react',
    title: 'Rendering lists',
    explanation: 'Use map to turn an array of data into an array of JSX elements. Each item needs a stable key.',
    code: `const students = ['Ana', 'Ben', 'Cara']

return (
  <ul>
    {students.map((student) => (
      <li key={student}>{student}</li>
    ))}
  </ul>
)`,
    output: 'Ana\nBen\nCara',
    challenge: 'Render a list of three products.',
  },
  {
    id: 'react-filtering-lists',
    sectionId: 'react',
    title: 'Filtering lists',
    explanation: 'Use filter before map when you only want to render some items.',
    code: `const products = [
  { id: 1, name: 'Keyboard', inStock: true },
  { id: 2, name: 'Monitor', inStock: false },
]

const available = products.filter((product) => product.inStock)

return available.map((product) => <p key={product.id}>{product.name}</p>)`,
    output: 'Keyboard',
    challenge: 'Filter a list to show only products cheaper than 50.',
  },
  {
    id: 'react-lifting-state',
    sectionId: 'react',
    title: 'Lifting state',
    explanation: 'Lift state to the closest parent when two components need to share the same changing value.',
    code: `function Parent() {
  const [name, setName] = useState('')

  return (
    <>
      <NameInput name={name} onNameChange={setName} />
      <NamePreview name={name} />
    </>
  )
}`,
    output: 'Typing in NameInput updates NamePreview through shared parent state.',
    challenge: 'Describe which component should own state when two children need the same value.',
  },
  {
    id: 'react-useeffect',
    sectionId: 'react',
    title: 'useEffect',
    explanation: 'useEffect runs code after React renders. Use it for effects like syncing document title or fetching data.',
    code: `function CounterTitle({ count }: { count: number }) {
  useEffect(() => {
    document.title = 'Count: ' + count
  }, [count])

  return <p>{count}</p>
}`,
    output: 'When count changes, the document title changes too.',
    challenge: 'Create an effect that logs when a search value changes.',
  },
  {
    id: 'react-custom-hooks',
    sectionId: 'react',
    title: 'Custom hooks',
    explanation: 'A custom hook is a function that starts with use and reuses stateful React logic between components.',
    code: `function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue)
  const toggle = () => setValue((current) => !current)

  return { value, toggle }
}`,
    output: 'useToggle gives a boolean value and a function to flip it.',
    challenge: 'Create a custom hook idea for reusing input state.',
  },
  {
    id: 'react-composition',
    sectionId: 'react',
    title: 'Component composition',
    explanation: 'Composition means building larger UI from smaller components. Each component has a clear job.',
    code: `import type { ReactNode } from 'react'

function PageTitle({ children }: { children: ReactNode }) {
  return <h1>{children}</h1>
}

function Page() {
  return (
    <main>
      <PageTitle>Study Notes</PageTitle>
      <p>One concept at a time.</p>
    </main>
  )
}`,
    output: 'Study Notes\nOne concept at a time.',
    challenge: 'Create a Layout component that wraps a title and content.',
  },
  {
    id: 'algo-find-max',
    sectionId: 'algorithms',
    title: 'Find max number',
    explanation: 'Track the biggest value seen so far while looping through the array.',
    code: `const numbers = [4, 9, 2, 12, 7]
let max = numbers[0]

for (const number of numbers) {
  if (number > max) {
    max = number
  }
}

console.log(max)`,
    output: '12',
    challenge: 'Find the smallest number using the same idea.',
  },
  {
    id: 'algo-reverse-string',
    sectionId: 'algorithms',
    title: 'Reverse a string',
    explanation: 'Reversing a string teaches you how to turn text into an array, transform it, and join it back together.',
    code: `function reverseText(text) {
  return text.split('').reverse().join('')
}

console.log(reverseText('react'))`,
    output: 'tcaer',
    challenge: 'Create reverseText and return the reversed string.',
  },
  {
    id: 'algo-palindrome',
    sectionId: 'algorithms',
    title: 'Check palindrome',
    explanation: 'A palindrome reads the same forward and backward. This combines string cleanup, reversing, and comparison.',
    code: `function isPalindrome(text) {
  const clean = text.toLowerCase()
  const reversed = clean.split('').reverse().join('')
  return clean === reversed
}

console.log(isPalindrome('level'))`,
    output: 'true',
    challenge: 'Create isPalindrome for simple lowercase words.',
  },
  {
    id: 'algo-two-sum',
    sectionId: 'algorithms',
    title: 'Two sum',
    explanation: 'Two sum asks whether two numbers can add to a target. It is a classic pattern for practising nested loops or lookups.',
    code: `function hasTwoSum(numbers, target) {
  const seen = new Set()

  for (const number of numbers) {
    const needed = target - number

    if (seen.has(needed)) {
      return true
    }

    seen.add(number)
  }

  return false
}

console.log(hasTwoSum([2, 7, 11], 9))`,
    output: 'true',
    challenge: 'Create hasTwoSum and return true when any two numbers add to the target.',
  },
  {
    id: 'algo-count-occurrences',
    sectionId: 'algorithms',
    title: 'Count occurrences',
    explanation: 'Use an object as a lookup table where each key stores how many times a value appears.',
    code: `const fruits = ['apple', 'banana', 'apple']
const counts: Record<string, number> = {}

for (const fruit of fruits) {
  counts[fruit] = (counts[fruit] ?? 0) + 1
}

console.log(counts)`,
    output: '{ apple: 2, banana: 1 }',
    challenge: 'Count how many times each letter appears in an array.',
  },
  {
    id: 'algo-frequency-map',
    sectionId: 'algorithms',
    title: 'Frequency map',
    explanation: 'A frequency map is an object that counts values. It is useful for duplicates, anagrams, and summaries.',
    code: `function createFrequencyMap(items) {
  const map = {}

  for (const item of items) {
    map[item] = (map[item] ?? 0) + 1
  }

  return map
}

console.log(createFrequencyMap(['a', 'b', 'a']))`,
    output: '{ a: 2, b: 1 }',
    challenge: 'Create a frequency map for an array of words.',
  },
  {
    id: 'algo-chunk-array',
    sectionId: 'algorithms',
    title: 'Chunk array',
    explanation: 'Chunking means splitting one array into smaller arrays. This is useful for pagination, grids, and batching work.',
    code: `function chunkArray(items, size) {
  const chunks = []

  for (let index = 0; index < items.length; index += size) {
    chunks.push(items.slice(index, index + size))
  }

  return chunks
}

console.log(chunkArray([1, 2, 3, 4], 2))`,
    output: '[[1, 2], [3, 4]]',
    challenge: 'Create chunkArray and split an array into groups of the given size.',
  },
  {
    id: 'algo-remove-duplicates',
    sectionId: 'algorithms',
    title: 'Remove duplicates',
    explanation: 'A Set keeps only unique values. Convert it back to an array when you need list methods again.',
    code: `const ids = [1, 2, 2, 3, 1]
const uniqueIds = [...new Set(ids)]

console.log(uniqueIds)`,
    output: '[1, 2, 3]',
    challenge: 'Remove duplicate names from an array of strings.',
  },
  {
    id: 'algo-search-by-name',
    sectionId: 'algorithms',
    title: 'Search by name',
    explanation: 'Use includes for a beginner-friendly search. Lowercase both values so the search is not case-sensitive.',
    code: `const users = [
  { id: 1, name: 'Ana' },
  { id: 2, name: 'Ben' },
]

const search = 'an'
const matches = users.filter((user) =>
  user.name.toLowerCase().includes(search.toLowerCase()),
)

console.log(matches)`,
    output: '[{ id: 1, name: "Ana" }]',
    challenge: 'Search products by name instead of users.',
  },
  {
    id: 'algo-sort-by-price',
    sectionId: 'algorithms',
    title: 'Sort by price',
    explanation: 'sort changes an array, so copy it first with the spread operator when you want to keep the original list.',
    code: `const products = [
  { name: 'Monitor', price: 200 },
  { name: 'Cable', price: 10 },
]

const cheapestFirst = [...products].sort((a, b) => a.price - b.price)

console.log(cheapestFirst)`,
    output: '[{ name: "Cable", price: 10 }, { name: "Monitor", price: 200 }]',
    challenge: 'Sort the same products from most expensive to cheapest.',
  },
  {
    id: 'algo-filter-by-category',
    sectionId: 'algorithms',
    title: 'Filter by category',
    explanation: 'Filtering by category is the same pattern as filtering by any property.',
    code: `const products = [
  { name: 'Tea', category: 'drink' },
  { name: 'Bread', category: 'food' },
]

const drinks = products.filter((product) => product.category === 'drink')

console.log(drinks)`,
    output: '[{ name: "Tea", category: "drink" }]',
    challenge: 'Filter the list to show only food products.',
  },
  {
    id: 'algo-group-by-category',
    sectionId: 'algorithms',
    title: 'Group by category',
    explanation: 'Grouping means creating an object where each category points to an array of matching items.',
    code: `const products = [
  { name: 'Tea', category: 'drink' },
  { name: 'Coffee', category: 'drink' },
  { name: 'Bread', category: 'food' },
]

const grouped = products.reduce<Record<string, string[]>>((result, product) => {
  const items = result[product.category] ?? []
  return {
    ...result,
    [product.category]: [...items, product.name],
  }
}, {})

console.log(grouped)`,
    output: '{ drink: ["Tea", "Coffee"], food: ["Bread"] }',
    challenge: 'Group students by class name.',
  },
  {
    id: 'algo-total-price',
    sectionId: 'algorithms',
    title: 'Total price calculation',
    explanation: 'Use reduce when many values need to become one value, like a cart total.',
    code: `const cart = [
  { name: 'Keyboard', price: 100, quantity: 1 },
  { name: 'Cable', price: 10, quantity: 2 },
]

const total = cart.reduce((sum, item) => {
  return sum + item.price * item.quantity
}, 0)

console.log(total)`,
    output: '120',
    challenge: 'Add a third cart item and recalculate the total.',
  },
  {
    id: 'algo-cart-quantity',
    sectionId: 'algorithms',
    title: 'Cart quantity logic',
    explanation: 'When adding to a cart, check if the item already exists. If it does, increase quantity; otherwise add it.',
    code: `const cart = [{ id: 1, name: 'Tea', quantity: 1 }]
const product = { id: 1, name: 'Tea' }

const nextCart = cart.map((item) => {
  if (item.id === product.id) {
    return { ...item, quantity: item.quantity + 1 }
  }

  return item
})

console.log(nextCart)`,
    output: '[{ id: 1, name: "Tea", quantity: 2 }]',
    challenge: 'Handle the case where the product is not already in the cart.',
  },
]

const extraLessons: Lesson[] = [
  {
    id: 'js-operators',
    sectionId: 'javascript',
    title: 'Operators',
    explanation: 'Operators combine or change values. You use them for math, assignment, comparison, and fallback values.',
    code: `const total = 10 + 5
const isEnough = total >= 12
const label = isEnough ? 'enough' : 'not enough'

console.log(total, label)`,
    output: '15 enough',
    challenge: 'Create a total using + and a boolean using a comparison operator.',
  },
  {
    id: 'js-comparisons',
    sectionId: 'javascript',
    title: 'Comparisons',
    explanation: 'Comparison operators return booleans. Prefer === and !== because they compare without hidden type conversion.',
    code: `const age = 18

console.log(age === 18)
console.log(age !== 21)
console.log(age >= 18)`,
    output: 'true\ntrue\ntrue',
    challenge: 'Create an isAdult boolean using a comparison.',
  },
  {
    id: 'js-truthy-falsy',
    sectionId: 'javascript',
    title: 'Truthy and falsy values',
    explanation: 'JavaScript treats some values as false in conditions: false, 0, empty string, null, undefined, and NaN.',
    code: `const name = ''

if (name) {
  console.log('Has name')
} else {
  console.log('Missing name')
}`,
    output: 'Missing name',
    challenge: 'Use an if statement to check whether a text value is empty.',
  },
  {
    id: 'js-conditionals',
    sectionId: 'javascript',
    title: 'Conditionals',
    explanation: 'Conditionals let your code choose different paths. Use if/else when the next step depends on a boolean.',
    code: `const score = 82

if (score >= 70) {
  console.log('Pass')
} else {
  console.log('Try again')
}`,
    output: 'Pass',
    challenge: 'Create a grade message from a score.',
  },
  {
    id: 'js-loops',
    sectionId: 'javascript',
    title: 'Loops',
    explanation: 'Loops repeat work. for...of is beginner-friendly when you want to visit every item in an array.',
    code: `const names = ['Ana', 'Ben', 'Cara']

for (const name of names) {
  console.log(name)
}`,
    output: 'Ana\nBen\nCara',
    challenge: 'Loop over an array of numbers and log each number doubled.',
  },
  {
    id: 'js-strings',
    sectionId: 'javascript',
    title: 'String methods',
    explanation: 'String methods help you clean, search, and transform text.',
    code: `const email = '  ANA@EXAMPLE.COM '
const cleanEmail = email.trim().toLowerCase()

console.log(cleanEmail.includes('@'))`,
    output: 'true',
    challenge: 'Trim and lowercase a username string.',
  },
  {
    id: 'js-template-literals',
    sectionId: 'javascript',
    title: 'Template literals',
    explanation: 'Template literals use backticks and ${} to place values inside strings.',
    code: `const product = 'Tea'
const price = 4

console.log(\`\${product} costs $\${price}\`)`,
    output: 'Tea costs $4',
    challenge: 'Create a sentence using a name and age with a template literal.',
  },
  {
    id: 'js-type-conversion',
    sectionId: 'javascript',
    title: 'Type conversion',
    explanation: 'Type conversion changes a value from one type to another. This is common with form input, because input values are strings.',
    code: `const inputValue = '42'
const numberValue = Number(inputValue)

console.log(numberValue + 8)`,
    output: '50',
    challenge: 'Convert a string number to a number and add 10.',
  },
  {
    id: 'js-higher-order-functions',
    sectionId: 'javascript',
    title: 'Higher-order functions',
    explanation: 'A higher-order function receives a function or returns a function. Array methods like map and filter are examples.',
    code: `function applyToNumber(number, action) {
  return action(number)
}

console.log(applyToNumber(5, (value) => value * 2))`,
    output: '10',
    challenge: 'Create a function that receives a value and a callback.',
  },
  {
    id: 'js-recursion',
    sectionId: 'javascript',
    title: 'Recursion',
    explanation: 'Recursion is when a function calls itself. It needs a base case so it eventually stops.',
    code: `function countdown(number) {
  if (number === 0) {
    return 'done'
  }

  return countdown(number - 1)
}

console.log(countdown(3))`,
    output: 'done',
    challenge: 'Create a recursive function with a clear stopping condition.',
  },
  {
    id: 'js-find-some-every',
    sectionId: 'javascript',
    title: 'find / some / every',
    explanation: 'find returns one matching item, some checks if at least one item matches, and every checks if all items match.',
    code: `const prices = [10, 20, 30]

console.log(prices.find((price) => price > 15))
console.log(prices.some((price) => price > 25))
console.log(prices.every((price) => price > 5))`,
    output: '20\ntrue\ntrue',
    challenge: 'Use find, some, and every on an array of products.',
  },
  {
    id: 'js-object-destructuring',
    sectionId: 'javascript',
    title: 'Object destructuring',
    explanation: 'Object destructuring pulls properties into variables. React props are often read this way.',
    code: `const user = { name: 'Ana', role: 'admin' }
const { name, role } = user

console.log(name, role)`,
    output: 'Ana admin',
    challenge: 'Destructure title and price from a product object.',
  },
  {
    id: 'js-object-spread',
    sectionId: 'javascript',
    title: 'Object spread',
    explanation: 'Object spread copies properties into a new object. This helps avoid changing the original object.',
    code: `const user = { name: 'Ana', role: 'user' }
const updatedUser = { ...user, role: 'admin' }

console.log(user.role)
console.log(updatedUser.role)`,
    output: 'user\nadmin',
    challenge: 'Create a copied object with one changed property.',
  },
  {
    id: 'js-optional-chaining',
    sectionId: 'javascript',
    title: 'Optional chaining',
    explanation: 'Optional chaining ?. safely reads nested properties that might be missing.',
    code: `const user = { profile: { name: 'Ana' } }

console.log(user.profile?.name)
console.log(user.settings?.theme)`,
    output: 'Ana\nundefined',
    challenge: 'Safely read a nested property with optional chaining.',
  },
  {
    id: 'js-modules',
    sectionId: 'javascript',
    title: 'Modules import/export',
    explanation: 'Modules let files share values. export sends code out of a file, and import brings it into another file.',
    code: `// math.ts
export function add(a, b) {
  return a + b
}

// app.ts
// import { add } from './math'`,
    output: 'The add function can be reused in another file.',
    challenge: 'Create a small exported helper function in a separate file.',
  },
  {
    id: 'js-promises',
    sectionId: 'javascript',
    title: 'Promises',
    explanation: 'A Promise represents work that finishes later. It can resolve with a value or reject with an error.',
    code: `const promise = Promise.resolve('Loaded')

promise.then((value) => {
  console.log(value)
})`,
    output: 'Loaded',
    challenge: 'Create a Promise that resolves with a message.',
  },
  {
    id: 'js-async-await',
    sectionId: 'javascript',
    title: 'async / await',
    explanation: 'async and await make promise code read more like step-by-step synchronous code.',
    code: `async function loadMessage() {
  const message = await Promise.resolve('Loaded')
  return message
}

loadMessage().then(console.log)`,
    output: 'Loaded',
    challenge: 'Create an async function that awaits a resolved promise.',
  },
  {
    id: 'js-try-catch',
    sectionId: 'javascript',
    title: 'try / catch',
    explanation: 'try/catch handles errors so your program can recover instead of crashing immediately.',
    code: `try {
  throw new Error('Something went wrong')
} catch (error) {
  console.log('Handled error')
}`,
    output: 'Handled error',
    challenge: 'Use try/catch to return a fallback value when code fails.',
  },
  {
    id: 'js-classes',
    sectionId: 'javascript',
    title: 'Classes',
    explanation: 'A class is a template for creating objects with shared methods. You will see classes in older React and many libraries.',
    code: `class User {
  constructor(name) {
    this.name = name
  }

  greet() {
    return 'Hello ' + this.name
  }
}

console.log(new User('Ana').greet())`,
    output: 'Hello Ana',
    challenge: 'Create a Product class with a method that returns its name.',
  },
  {
    id: 'js-this',
    sectionId: 'javascript',
    title: 'this keyword',
    explanation: 'this is the object a function is called with. Arrow functions do not create their own this.',
    code: `const user = {
  name: 'Ana',
  greet() {
    return 'Hello ' + this.name
  },
}

console.log(user.greet())`,
    output: 'Hello Ana',
    challenge: 'Create an object method that uses this.',
  },
  {
    id: 'js-set-map',
    sectionId: 'javascript',
    title: 'Set and Map',
    explanation: 'Set stores unique values. Map stores key/value pairs and can use more than strings as keys.',
    code: `const uniqueIds = new Set([1, 1, 2])
const prices = new Map()
prices.set('tea', 4)

console.log([...uniqueIds])
console.log(prices.get('tea'))`,
    output: '[1, 2]\n4',
    challenge: 'Use Set to remove duplicates from an array.',
  },
  {
    id: 'js-json',
    sectionId: 'javascript',
    title: 'JSON',
    explanation: 'JSON is a text format for data. Use JSON.stringify to turn an object into text and JSON.parse to turn text back into data.',
    code: `const user = { name: 'Ana' }
const text = JSON.stringify(user)
const parsed = JSON.parse(text)

console.log(parsed.name)`,
    output: 'Ana',
    challenge: 'Stringify an object and parse it back.',
  },
  {
    id: 'js-date',
    sectionId: 'javascript',
    title: 'Date basics',
    explanation: 'Date represents a point in time. It is useful for timestamps, formatting, and comparing dates.',
    code: `const date = new Date('2026-06-04')

console.log(date.getFullYear())`,
    output: '2026',
    challenge: 'Create a Date and read its year.',
  },
  {
    id: 'js-settimeout',
    sectionId: 'javascript',
    title: 'setTimeout',
    explanation: 'setTimeout runs a function later. It is a basic browser timing API and a useful way to understand delayed callbacks.',
    code: `setTimeout(() => {
  console.log('Runs later')
}, 1000)

console.log('Runs first')`,
    output: 'Runs first\nRuns later',
    challenge: 'Use setTimeout to run a callback after a short delay.',
  },
  {
    id: 'js-fetch',
    sectionId: 'javascript',
    title: 'fetch',
    explanation: 'fetch makes HTTP requests and returns a Promise. In React apps, you often fetch data inside an effect or data loader.',
    code: `async function loadUser() {
  const response = await fetch('/user.json')
  const user = await response.json()
  return user
}`,
    output: 'loadUser resolves to parsed JSON data.',
    challenge: 'Write the steps for fetching JSON with async/await.',
  },
  {
    id: 'js-promise-all',
    sectionId: 'javascript',
    title: 'Promise.all',
    explanation: 'Promise.all waits for many promises at the same time and resolves when all of them succeed.',
    code: `const userPromise = Promise.resolve('Ana')
const scorePromise = Promise.resolve(90)

Promise.all([userPromise, scorePromise]).then((values) => {
  console.log(values)
})`,
    output: '["Ana", 90]',
    challenge: 'Use Promise.all with two resolved promises.',
  },
  {
    id: 'js-async-error-handling',
    sectionId: 'javascript',
    title: 'Async error handling',
    explanation: 'Async functions can throw errors. Use try/catch around await when you need a fallback or a user-friendly error state.',
    code: `async function loadSafe() {
  try {
    const value = await Promise.reject('Failed')
    return value
  } catch {
    return 'Fallback'
  }
}`,
    output: 'loadSafe resolves to Fallback.',
    challenge: 'Wrap an awaited promise in try/catch and return a fallback.',
  },
  {
    id: 'js-dom-query-selector',
    sectionId: 'javascript',
    title: 'DOM querySelector',
    explanation: 'querySelector finds the first element that matches a CSS selector. It is one of the most common DOM selection methods.',
    code: `const title = document.querySelector('h1')

console.log(title?.textContent)`,
    output: 'Logs the h1 text when an h1 exists.',
    challenge: 'Select an element by class name using querySelector.',
  },
  {
    id: 'js-dom-text-content',
    sectionId: 'javascript',
    title: 'DOM textContent',
    explanation: 'textContent reads or changes the text inside an element.',
    code: `const message = document.querySelector('.message')

if (message) {
  message.textContent = 'Hello from JavaScript'
}`,
    output: 'The .message element displays new text.',
    challenge: 'Change the text of a selected element.',
  },
  {
    id: 'js-dom-events',
    sectionId: 'javascript',
    title: 'DOM events',
    explanation: 'addEventListener runs a callback when the user interacts with an element.',
    code: `const button = document.querySelector('button')

button?.addEventListener('click', () => {
  console.log('Clicked')
})`,
    output: 'Clicking the button logs Clicked.',
    challenge: 'Add a click listener to a button.',
  },
  {
    id: 'js-dom-input-values',
    sectionId: 'javascript',
    title: 'DOM input values',
    explanation: 'Input elements store typed text in their value property. This is the DOM version of what React controlled inputs manage with state.',
    code: `const input = document.querySelector('input')

input?.addEventListener('input', () => {
  console.log(input.value)
})`,
    output: 'Typing logs the current input value.',
    challenge: 'Read an input value inside an input event listener.',
  },
  {
    id: 'js-dom-classlist',
    sectionId: 'javascript',
    title: 'DOM classList',
    explanation: 'classList adds, removes, and toggles CSS classes on an element.',
    code: `const panel = document.querySelector('.panel')

panel?.classList.add('active')
panel?.classList.toggle('open')`,
    output: 'The element receives active and toggles open.',
    challenge: 'Toggle a class on a selected element.',
  },
  {
    id: 'js-dom-create-elements',
    sectionId: 'javascript',
    title: 'Create DOM elements',
    explanation: 'createElement builds a new DOM node. append adds it to the page.',
    code: `const list = document.querySelector('ul')
const item = document.createElement('li')

item.textContent = 'New item'
list?.append(item)`,
    output: 'A new li appears at the end of the list.',
    challenge: 'Create a paragraph element and append it to the page.',
  },
  {
    id: 'js-dom-render-list',
    sectionId: 'javascript',
    title: 'Render a DOM list',
    explanation: 'Rendering a list manually means looping over data, creating elements, and appending them to a container.',
    code: `const products = ['Tea', 'Bread']
const list = document.querySelector('ul')

for (const product of products) {
  const item = document.createElement('li')
  item.textContent = product
  list?.append(item)
}`,
    output: 'The ul receives Tea and Bread list items.',
    challenge: 'Render an array of names into li elements.',
  },
  {
    id: 'js-dom-event-delegation',
    sectionId: 'javascript',
    title: 'Event delegation',
    explanation: 'Event delegation puts one listener on a parent and checks which child was clicked. This is useful for dynamic lists.',
    code: `const list = document.querySelector('ul')

list?.addEventListener('click', (event) => {
  const target = event.target

  if (target instanceof HTMLLIElement) {
    console.log(target.textContent)
  }
})`,
    output: 'Clicking a list item logs that item text.',
    challenge: 'Use one parent listener to handle clicks on child items.',
  },
  {
    id: 'ts-any-unknown-never',
    sectionId: 'typescript',
    title: 'any / unknown / never',
    explanation: 'These three types are easy to confuse. any means TypeScript stops protecting you. unknown means the value could be anything, so you must check it before using it. never means this code path should not produce a value, usually because it throws an error or handles an impossible case.',
    code: `// any: TypeScript allows anything, even unsafe code.
let unsafeValue: any = 'hello'
unsafeValue = 42

// unknown: check the value before using string methods.
function formatUnknown(value: unknown) {
  if (typeof value === 'string') {
    return value.toUpperCase()
  }

  return 'Not a string'
}

// never: this function does not return a normal value.
function fail(message: string): never {
  throw new Error(message)
}

console.log(formatUnknown('typescript'))
console.log(formatUnknown(42))`,
    output: 'TYPESCRIPT\nNot a string',
    challenge: 'Use unknown and narrow it before reading string methods. Then write a function that throws an error for impossible values.',
    challengeStarter: `function formatUnknown(value) {
  // If value is a string, return it uppercase.
  // Otherwise return 'Not a string'.
}

function fail(message) {
  // Throw an Error with the message.
}`,
    challengeTests: [
      { name: 'formats string values', code: `return formatUnknown('typescript') === 'TYPESCRIPT'` },
      { name: 'rejects non-string values', code: `return formatUnknown(42) === 'Not a string'` },
      { name: 'fail throws an error', code: `try { fail('Stop'); return false } catch (error) { return error instanceof Error && error.message === 'Stop' }` },
    ],
  },
  {
    id: 'ts-tuples',
    sectionId: 'typescript',
    title: 'Tuples',
    explanation: 'A tuple is an array with fixed positions and known types. useState returns a tuple-like pair.',
    code: `type Point = [number, number]

const point: Point = [10, 20]

console.log(point[0])`,
    output: '10',
    challenge: 'Create a tuple for a name and age.',
  },
  {
    id: 'ts-readonly',
    sectionId: 'typescript',
    title: 'readonly',
    explanation: 'readonly marks values that should not be changed after creation.',
    code: `type User = {
  readonly id: number
  name: string
}

const user: User = { id: 1, name: 'Ana' }
user.name = 'Ben'`,
    output: 'name can change, id cannot be reassigned.',
    challenge: 'Create a type with one readonly property.',
  },
  {
    id: 'ts-index-signatures',
    sectionId: 'typescript',
    title: 'Index signatures',
    explanation: 'Index signatures describe objects with dynamic keys, like lookup tables and count maps.',
    code: `type Scores = {
  [studentName: string]: number
}

const scores: Scores = {
  Ana: 90,
  Ben: 82,
}`,
    output: 'scores.Ana is a number.',
    challenge: 'Create a string-to-number lookup type.',
  },
  {
    id: 'ts-keyof',
    sectionId: 'typescript',
    title: 'keyof',
    explanation: 'keyof creates a union of an object type’s property names.',
    code: `type Product = {
  name: string
  price: number
}

type ProductKey = keyof Product`,
    output: 'ProductKey is "name" | "price".',
    challenge: 'Create a keyof type from a User object.',
  },
  {
    id: 'ts-utility-types',
    sectionId: 'typescript',
    title: 'Utility types',
    explanation: 'Utility types transform existing types. Common ones are Partial, Pick, Omit, and Record.',
    code: `type Product = {
  id: number
  name: string
  price: number
}

type ProductDraft = Partial<Product>
type ProductPreview = Pick<Product, 'name' | 'price'>`,
    output: 'ProductDraft makes properties optional. ProductPreview keeps only name and price.',
    challenge: 'Create a Pick type from a User type.',
  },
  {
    id: 'ts-discriminated-unions',
    sectionId: 'typescript',
    title: 'Discriminated unions',
    explanation: 'A discriminated union uses a shared property to safely choose between object shapes.',
    code: `type Result =
  | { status: 'success'; data: string }
  | { status: 'error'; message: string }

function getMessage(result: Result) {
  if (result.status === 'success') {
    return result.data
  }

  return result.message
}`,
    output: 'TypeScript knows which property exists after checking status.',
    challenge: 'Create a loading/success/error union.',
  },
  {
    id: 'ts-type-guards',
    sectionId: 'typescript',
    title: 'Type guards',
    explanation: 'A type guard is a function that checks a value and tells TypeScript the more specific type.',
    code: `function isString(value: unknown): value is string {
  return typeof value === 'string'
}`,
    output: 'After isString(value), TypeScript treats value as string.',
    challenge: 'Create a type guard for numbers.',
  },
  {
    id: 'ts-promises',
    sectionId: 'typescript',
    title: 'Promise types',
    explanation: 'Promise<T> describes an async value that resolves to T.',
    code: `async function getName(): Promise<string> {
  return 'Ana'
}`,
    output: 'getName resolves to a string.',
    challenge: 'Type an async function that returns a number.',
  },
  {
    id: 'react-form-validation',
    sectionId: 'react',
    title: 'Form validation',
    explanation: 'Form validation checks input before using it. In React, validation is usually derived from input state.',
    code: `const [email, setEmail] = useState('')
const isValid = email.includes('@')

return <button disabled={!isValid}>Submit</button>`,
    output: 'The button is disabled until the email contains @.',
    challenge: 'Create an isValid value from an input string.',
  },
  {
    id: 'react-useref',
    sectionId: 'react',
    title: 'useRef',
    explanation: 'useRef stores a mutable value that does not cause a re-render. It can also point to a DOM element.',
    code: `const inputRef = useRef<HTMLInputElement>(null)

function focusInput() {
  inputRef.current?.focus()
}`,
    output: 'Calling focusInput focuses the input when it exists.',
    challenge: 'Create a ref and safely read current.',
  },
  {
    id: 'react-usereducer',
    sectionId: 'react',
    title: 'useReducer',
    explanation: 'useReducer manages state with actions. It is useful when state changes have several named cases.',
    code: `function reducer(count: number, action: 'increment' | 'decrement') {
  if (action === 'increment') return count + 1
  return count - 1
}`,
    output: 'increment adds 1. decrement subtracts 1.',
    challenge: 'Create a reducer with add and remove actions.',
  },
  {
    id: 'react-context',
    sectionId: 'react',
    title: 'Context',
    explanation: 'Context shares values with many components without passing props through every level.',
    code: `const ThemeContext = createContext('light')

function Toolbar() {
  const theme = useContext(ThemeContext)
  return <p>{theme}</p>
}`,
    output: 'Toolbar can read the nearest ThemeContext value.',
    challenge: 'Create a context idea for a logged-in user.',
  },
  {
    id: 'react-usememo',
    sectionId: 'react',
    title: 'useMemo',
    explanation: 'useMemo caches an expensive calculated value until its dependencies change.',
    code: `const visibleProducts = useMemo(() => {
  return products.filter((product) => product.inStock)
}, [products])`,
    output: 'visibleProducts recalculates when products changes.',
    challenge: 'Memoize a filtered list.',
  },
  {
    id: 'react-usecallback',
    sectionId: 'react',
    title: 'useCallback',
    explanation: 'useCallback caches a function reference. It is mainly useful when passing callbacks to memoized children.',
    code: `const handleSave = useCallback(() => {
  saveProduct(productId)
}, [productId])`,
    output: 'handleSave keeps the same reference until productId changes.',
    challenge: 'Create a callback that depends on one value.',
  },
  {
    id: 'react-memo',
    sectionId: 'react',
    title: 'React.memo',
    explanation: 'React.memo can skip rendering a component when its props did not change.',
    code: `const ProductRow = memo(function ProductRow({ name }: { name: string }) {
  return <li>{name}</li>
})`,
    output: 'ProductRow can skip re-rendering when name is unchanged.',
    challenge: 'Wrap a small display component in memo.',
  },
  {
    id: 'react-loading-error-empty',
    sectionId: 'react',
    title: 'Loading, error, and empty states',
    explanation: 'User interfaces should show clear states while data loads, when it fails, and when there is no data.',
    code: `if (isLoading) return <p>Loading...</p>
if (error) return <p>Could not load products.</p>
if (products.length === 0) return <p>No products yet.</p>`,
    output: 'The screen shows the right message for each state.',
    challenge: 'Write three conditional UI states for a list.',
  },
  {
    id: 'rts-typed-props',
    sectionId: 'reactTypescript',
    title: 'Typed props',
    explanation: 'Typed props describe what a component must receive. This makes component usage easier to understand and safer to change.',
    code: `type ProductCardProps = {
  name: string
  price: number
}

function ProductCard({ name, price }: ProductCardProps) {
  return <p>{name}: {price}</p>
}`,
    output: 'ProductCard requires name as string and price as number.',
    challenge: 'Create a typed props object for a UserCard component.',
  },
  {
    id: 'rts-children-reactnode',
    sectionId: 'reactTypescript',
    title: 'children with ReactNode',
    explanation: 'ReactNode is the usual type for children because children can be text, JSX, arrays, null, and more.',
    code: `import type { ReactNode } from 'react'

type PanelProps = {
  children: ReactNode
}

function Panel({ children }: PanelProps) {
  return <section>{children}</section>
}`,
    output: 'Panel can wrap different kinds of React content.',
    challenge: 'Create a typed Layout component that accepts children.',
  },
  {
    id: 'rts-optional-props',
    sectionId: 'reactTypescript',
    title: 'Optional props',
    explanation: 'Optional props use ?. They are useful for labels, descriptions, callbacks, or visual options that are not always needed.',
    code: `type BadgeProps = {
  label: string
  color?: string
}

function Badge({ label, color = 'blue' }: BadgeProps) {
  return <span>{label} - {color}</span>
}`,
    output: 'color can be provided or default to blue.',
    challenge: 'Create an optional subtitle prop.',
  },
  {
    id: 'rts-union-props',
    sectionId: 'reactTypescript',
    title: 'Union props',
    explanation: 'Union props limit a component to known variants, sizes, statuses, or modes.',
    code: `type ButtonProps = {
  variant: 'primary' | 'secondary'
  label: string
}

function Button({ variant, label }: ButtonProps) {
  return <button data-variant={variant}>{label}</button>
}`,
    output: 'variant can only be primary or secondary.',
    challenge: 'Create a status prop with loading, success, and error.',
  },
  {
    id: 'rts-component-composition',
    sectionId: 'reactTypescript',
    title: 'Typed component composition',
    explanation: 'Composition stays clearer when each component has a small typed API.',
    code: `type PageTitleProps = {
  title: string
}

function PageTitle({ title }: PageTitleProps) {
  return <h1>{title}</h1>
}`,
    output: 'PageTitle receives one clear typed value.',
    challenge: 'Split a typed page into Title and Content components.',
  },
  {
    id: 'rts-usestate-types',
    sectionId: 'reactTypescript',
    title: 'useState types',
    explanation: 'useState can infer simple types, but explicit types help when state starts empty or can be null.',
    code: `type User = {
  id: number
  name: string
}

const [user, setUser] = useState<User | null>(null)`,
    output: 'user can be a User object or null.',
    challenge: 'Create typed state for Product or null.',
  },
  {
    id: 'rts-change-events',
    sectionId: 'reactTypescript',
    title: 'Input change events',
    explanation: 'React.ChangeEvent<HTMLInputElement> types an input event so event.target.value is known.',
    code: `function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
  console.log(event.target.value)
}`,
    output: 'event.target.value is typed as string.',
    challenge: 'Type an input onChange handler.',
  },
  {
    id: 'rts-click-events',
    sectionId: 'reactTypescript',
    title: 'Click events',
    explanation: 'MouseEvent types click handlers. You can type the specific element, like HTMLButtonElement.',
    code: `function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
  console.log(event.currentTarget.disabled)
}`,
    output: 'currentTarget is typed as a button.',
    challenge: 'Type a button click handler.',
  },
  {
    id: 'rts-useref-dom',
    sectionId: 'reactTypescript',
    title: 'useRef with DOM types',
    explanation: 'DOM refs need the element type and usually start as null.',
    code: `const inputRef = useRef<HTMLInputElement | null>(null)

function focusInput() {
  inputRef.current?.focus()
}`,
    output: 'TypeScript knows current can be an input or null.',
    challenge: 'Create a typed ref for a button element.',
  },
  {
    id: 'rts-usereducer-actions',
    sectionId: 'reactTypescript',
    title: 'useReducer action types',
    explanation: 'Reducer actions are often discriminated unions. This makes every action shape explicit.',
    code: `type Action =
  | { type: 'increment' }
  | { type: 'add'; amount: number }

function reducer(count: number, action: Action) {
  if (action.type === 'add') return count + action.amount
  return count + 1
}`,
    output: 'TypeScript narrows the action after checking action.type.',
    challenge: 'Create add and remove reducer actions.',
  },
  {
    id: 'rts-context-types',
    sectionId: 'reactTypescript',
    title: 'Typed context',
    explanation: 'Typed context makes shared app state safer, especially when many components read the same value.',
    code: `type ThemeContextValue = {
  theme: 'light' | 'dark'
  setTheme: (theme: 'light' | 'dark') => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)`,
    output: 'Consumers know the theme shape.',
    challenge: 'Create a typed auth context value.',
  },
  {
    id: 'rts-custom-hook-types',
    sectionId: 'reactTypescript',
    title: 'Typed custom hooks',
    explanation: 'Custom hooks should return typed values so components know exactly what the hook provides.',
    code: `function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue)
  const increment = () => setCount((value) => value + 1)

  return { count, increment }
}`,
    output: 'TypeScript infers count as number and increment as function.',
    challenge: 'Create a typed useInput hook idea.',
  },
  {
    id: 'rts-async-data-types',
    sectionId: 'reactTypescript',
    title: 'Typed async data',
    explanation: 'Async state often has loading, error, and data. Type each state so the UI handles all cases.',
    code: `type Product = { id: number; name: string }

type ProductsState = {
  isLoading: boolean
  error: string | null
  data: Product[]
}`,
    output: 'The UI can safely handle loading, error, and product data.',
    challenge: 'Create typed async state for users.',
  },
  {
    id: 'rts-typed-list-rendering',
    sectionId: 'reactTypescript',
    title: 'Typed list rendering',
    explanation: 'Typed arrays make list rendering safer because each item has known properties.',
    code: `type Product = {
  id: number
  name: string
}

function ProductList({ products }: { products: Product[] }) {
  return products.map((product) => <p key={product.id}>{product.name}</p>)
}`,
    output: 'product.id and product.name are checked by TypeScript.',
    challenge: 'Create a typed UserList component.',
  },
  {
    id: 'rts-generic-components',
    sectionId: 'reactTypescript',
    title: 'Generic components',
    explanation: 'Generic components can work with different item types while still keeping the render function typed.',
    code: `type ListProps<T> = {
  items: T[]
  renderItem: (item: T) => React.ReactNode
}

function List<T>({ items, renderItem }: ListProps<T>) {
  return <>{items.map(renderItem)}</>
}`,
    output: 'List can render many item types while preserving each item type.',
    challenge: 'Create a generic Select component idea.',
  },
  {
    id: 'algo-factorial',
    sectionId: 'algorithms',
    title: 'Factorial',
    explanation: 'Factorial multiplies a number by every positive number below it. It is a classic recursion or loop exercise.',
    code: `function factorial(number) {
  let total = 1

  for (let current = 2; current <= number; current++) {
    total = total * current
  }

  return total
}`,
    output: 'factorial(5) returns 120.',
    challenge: 'Create a factorial function.',
  },
  {
    id: 'algo-fibonacci',
    sectionId: 'algorithms',
    title: 'Fibonacci',
    explanation: 'Each Fibonacci number is the sum of the two before it. It teaches sequences and previous-value tracking.',
    code: `function fibonacci(count) {
  const numbers = [0, 1]

  while (numbers.length < count) {
    numbers.push(numbers.at(-1) + numbers.at(-2))
  }

  return numbers.slice(0, count)
}`,
    output: 'fibonacci(5) returns [0, 1, 1, 2, 3].',
    challenge: 'Create a function that returns the first n Fibonacci numbers.',
  },
  {
    id: 'algo-linear-search',
    sectionId: 'algorithms',
    title: 'Linear search',
    explanation: 'Linear search checks each item until it finds a match. It works on unsorted data.',
    code: `function includesName(names, searchName) {
  for (const name of names) {
    if (name === searchName) return true
  }

  return false
}`,
    output: 'includesName(["Ana"], "Ana") returns true.',
    challenge: 'Create a linear search function.',
  },
  {
    id: 'algo-binary-search',
    sectionId: 'algorithms',
    title: 'Binary search',
    explanation: 'Binary search works on sorted arrays by repeatedly cutting the search area in half.',
    code: `function binarySearch(numbers, target) {
  let left = 0
  let right = numbers.length - 1

  while (left <= right) {
    const middle = Math.floor((left + right) / 2)

    if (numbers[middle] === target) return middle
    if (numbers[middle] < target) left = middle + 1
    else right = middle - 1
  }

  return -1
}`,
    output: 'binarySearch([1, 3, 5], 5) returns 2.',
    challenge: 'Create binary search for a sorted number array.',
  },
  {
    id: 'algo-stack',
    sectionId: 'algorithms',
    title: 'Stack',
    explanation: 'A stack is last-in, first-out. push adds to the top and pop removes from the top.',
    code: `const stack = []

stack.push('first')
stack.push('second')

console.log(stack.pop())`,
    output: 'second',
    challenge: 'Use an array like a stack.',
  },
  {
    id: 'algo-queue',
    sectionId: 'algorithms',
    title: 'Queue',
    explanation: 'A queue is first-in, first-out. push adds to the back and shift removes from the front.',
    code: `const queue = []

queue.push('first')
queue.push('second')

console.log(queue.shift())`,
    output: 'first',
    challenge: 'Use an array like a queue.',
  },
  {
    id: 'algo-flatten-array',
    sectionId: 'algorithms',
    title: 'Flatten array',
    explanation: 'Flattening turns nested arrays into one array. It is useful when grouped data needs to become a single list.',
    code: `const groups = [[1, 2], [3, 4]]
const flat = groups.flat()

console.log(flat)`,
    output: '[1, 2, 3, 4]',
    challenge: 'Flatten a nested array one level.',
  },
  {
    id: 'algo-merge-arrays',
    sectionId: 'algorithms',
    title: 'Merge arrays',
    explanation: 'Merging combines arrays. Spread syntax is the common beginner-friendly approach.',
    code: `const first = [1, 2]
const second = [3, 4]
const merged = [...first, ...second]

console.log(merged)`,
    output: '[1, 2, 3, 4]',
    challenge: 'Merge two arrays without changing either original array.',
  },
  {
    id: 'algo-sliding-window',
    sectionId: 'algorithms',
    title: 'Sliding window',
    explanation: 'Sliding window keeps track of a moving section of an array. It is useful for sums, averages, and repeated ranges.',
    code: `function maxPairSum(numbers) {
  let best = -Infinity

  for (let index = 0; index < numbers.length - 1; index++) {
    best = Math.max(best, numbers[index] + numbers[index + 1])
  }

  return best
}`,
    output: 'maxPairSum([1, 5, 2]) returns 6.',
    challenge: 'Find the biggest sum of two neighboring numbers.',
  },
]

const logicPatternLessons: Lesson[] = [
  {
    id: 'logic-search-by-name',
    sectionId: 'logicPatterns',
    title: 'Search by name',
    explanation: 'Search logic usually lowercases the item name and the search text so matching is not case-sensitive.',
    code: `const products = [{ name: 'Tea' }, { name: 'Bread' }]
const search = 'te'

const results = products.filter((product) =>
  product.name.toLowerCase().includes(search.toLowerCase()),
)

console.log(results)`,
    output: '[{ name: "Tea" }]',
    challenge: 'Search a product list by name.',
  },
  {
    id: 'logic-sort-by-price',
    sectionId: 'logicPatterns',
    title: 'Sort by price',
    explanation: 'Sorting product lists often means copying the array first, then sorting by a numeric property.',
    code: `const products = [
  { name: 'Monitor', price: 200 },
  { name: 'Cable', price: 10 },
]

const cheapestFirst = [...products].sort((a, b) => a.price - b.price)

console.log(cheapestFirst)`,
    output: '[{ name: "Cable", price: 10 }, { name: "Monitor", price: 200 }]',
    challenge: 'Sort products from cheapest to most expensive.',
  },
  {
    id: 'logic-filter-by-category',
    sectionId: 'logicPatterns',
    title: 'Filter by category',
    explanation: 'Category filters keep only items whose category matches the selected category.',
    code: `const products = [
  { name: 'Tea', category: 'drink' },
  { name: 'Bread', category: 'food' },
]

const food = products.filter((product) => product.category === 'food')

console.log(food)`,
    output: '[{ name: "Bread", category: "food" }]',
    challenge: 'Filter products by selected category.',
  },
  {
    id: 'logic-group-by-category',
    sectionId: 'logicPatterns',
    title: 'Group by category',
    explanation: 'Grouping turns a flat list into an object where each key contains matching items.',
    code: `const products = [
  { name: 'Tea', category: 'drink' },
  { name: 'Bread', category: 'food' },
]

const grouped = products.reduce((result, product) => {
  const items = result[product.category] ?? []
  return { ...result, [product.category]: [...items, product] }
}, {})

console.log(grouped)`,
    output: '{ drink: [{ name: "Tea", category: "drink" }], food: [{ name: "Bread", category: "food" }] }',
    challenge: 'Group products by category.',
  },
  {
    id: 'logic-total-price',
    sectionId: 'logicPatterns',
    title: 'Total price calculation',
    explanation: 'Cart totals multiply price by quantity for each item, then add the results.',
    code: `const cart = [
  { price: 100, quantity: 1 },
  { price: 10, quantity: 2 },
]

const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

console.log(total)`,
    output: '120',
    challenge: 'Calculate the total price of a cart.',
  },
  {
    id: 'logic-cart-quantity',
    sectionId: 'logicPatterns',
    title: 'Cart quantity logic',
    explanation: 'Cart quantity logic checks whether an item already exists. Existing items increase quantity; new items are added.',
    code: `function addToCart(cart, product) {
  const exists = cart.some((item) => item.id === product.id)

  if (!exists) {
    return [...cart, { ...product, quantity: 1 }]
  }

  return cart.map((item) =>
    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
  )
}`,
    output: 'Existing product quantity increases. New product is added with quantity 1.',
    challenge: 'Add a product to a cart without mutating the old cart.',
  },
  {
    id: 'logic-toggle-state',
    sectionId: 'logicPatterns',
    title: 'Toggle state',
    explanation: 'Toggle logic flips a boolean. It is used for menus, modals, checkboxes, and expanded panels.',
    code: `let isOpen = false

isOpen = !isOpen

console.log(isOpen)`,
    output: 'true',
    challenge: 'Flip a boolean value.',
  },
  {
    id: 'logic-active-tab',
    sectionId: 'logicPatterns',
    title: 'Active tab logic',
    explanation: 'Tabs store the currently selected tab id and render content based on that id.',
    code: `const tabs = ['overview', 'details', 'reviews']
let activeTab = 'overview'

activeTab = 'details'

console.log(tabs.includes(activeTab))`,
    output: 'true',
    challenge: 'Store and validate an active tab id.',
  },
  {
    id: 'logic-pagination',
    sectionId: 'logicPatterns',
    title: 'Pagination logic',
    explanation: 'Pagination uses page number and page size to slice a larger list into one visible page.',
    code: `const items = [1, 2, 3, 4, 5]
const page = 2
const pageSize = 2
const start = (page - 1) * pageSize
const visible = items.slice(start, start + pageSize)

console.log(visible)`,
    output: '[3, 4]',
    challenge: 'Return the visible items for a page and page size.',
  },
  {
    id: 'logic-form-validation',
    sectionId: 'logicPatterns',
    title: 'Form validation logic',
    explanation: 'Validation turns input values into booleans or error messages before the form is submitted.',
    code: `const email = 'ana@example.com'
const password = 'secret123'

const errors = {
  email: email.includes('@') ? '' : 'Email is invalid',
  password: password.length >= 8 ? '' : 'Password is too short',
}

console.log(errors)`,
    output: '{ email: "", password: "" }',
    challenge: 'Create validation errors for email and password.',
  },
  {
    id: 'logic-empty-state',
    sectionId: 'logicPatterns',
    title: 'Empty state logic',
    explanation: 'Empty state logic decides what to show when a list has no items after loading or filtering.',
    code: `const products = []
const message = products.length === 0 ? 'No products found' : 'Products ready'

console.log(message)`,
    output: 'No products found',
    challenge: 'Create a message for an empty list.',
  },
  {
    id: 'logic-permission-check',
    sectionId: 'logicPatterns',
    title: 'Permission check logic',
    explanation: 'Permission checks decide whether a user can perform an action based on role or allowed permissions.',
    code: `const user = { role: 'admin' }
const canDelete = user.role === 'admin'

console.log(canDelete)`,
    output: 'true',
    challenge: 'Check whether a user can edit something.',
  },
  {
    id: 'logic-normalize-by-id',
    sectionId: 'logicPatterns',
    title: 'Normalize by id',
    explanation: 'Normalizing turns an array into an object keyed by id. This makes updates and lookups easier.',
    code: `const users = [{ id: 1, name: 'Ana' }]
const byId = users.reduce((result, user) => {
  return { ...result, [user.id]: user }
}, {})

console.log(byId[1].name)`,
    output: 'Ana',
    challenge: 'Normalize an array of products by id.',
  },
  {
    id: 'logic-update-by-id',
    sectionId: 'logicPatterns',
    title: 'Update item by id',
    explanation: 'Updating by id maps over a list and replaces only the matching item.',
    code: `const users = [{ id: 1, name: 'Ana' }]
const updated = users.map((user) =>
  user.id === 1 ? { ...user, name: 'Ben' } : user,
)

console.log(updated)`,
    output: '[{ id: 1, name: "Ben" }]',
    challenge: 'Update one product in a list by id.',
  },
  {
    id: 'logic-combine-filters',
    sectionId: 'logicPatterns',
    title: 'Combine filters',
    explanation: 'Real filtering often combines search text, category, price, and availability.',
    code: `const products = [
  { name: 'Tea', category: 'drink', inStock: true },
  { name: 'Bread', category: 'food', inStock: false },
]

const visible = products.filter((product) => {
  return product.category === 'drink' && product.inStock
})

console.log(visible)`,
    output: '[{ name: "Tea", category: "drink", inStock: true }]',
    challenge: 'Combine two filters in one filter callback.',
  },
  {
    id: 'logic-summary-counts',
    sectionId: 'logicPatterns',
    title: 'Summary counts',
    explanation: 'Summary counts calculate dashboard-style numbers from lists, like total items, completed items, or out-of-stock products.',
    code: `const tasks = [
  { done: true },
  { done: false },
  { done: true },
]

const completed = tasks.filter((task) => task.done).length

console.log(completed)`,
    output: '2',
    challenge: 'Count how many items match a condition.',
  },
]

const allLessons = [...baseLessons, ...extraLessons, ...logicPatternLessons]

export const lessons: Lesson[] = allLessons.map((lesson) => ({
  ...lesson,
  ...challengePractice[lesson.id],
}))
