import { useEffect, useMemo, useState } from 'react'
import * as Styled from './ChallengeBoxStyled'
import type { ChallengeTest } from '../types'

type ChallengeBoxProps = {
  lessonId: string
  challenge: string
  starterCode?: string
  tests?: ChallengeTest[]
}

type RunResult = {
  kind: 'idle' | 'passed' | 'failed' | 'error'
  text: string
  tests: TestResult[]
}

type SavedChallenge = {
  sourceCode: string
  result: RunResult
}

type TestResult = {
  name: string
  passed: boolean
  message?: string
}

const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor as new (
  ...args: string[]
) => (...args: unknown[]) => Promise<unknown>

function formatValue(value: unknown) {
  if (typeof value === 'string') {
    return value
  }

  try {
    return JSON.stringify(value)
  } catch {
    return String(value)
  }
}

function createStarterCode(challenge: string) {
  return `// Challenge: ${challenge}
// Write JavaScript here and click Run tests.

console.log('My answer will appear here')`
}

function createStorageKey(lessonId: string) {
  return `type-and-react-study:${lessonId}`
}

function createTestProgram(sourceCode: string, tests: ChallengeTest[]) {
  const testBlocks = tests
    .map((test) => {
      return `try {
  const passed = Boolean(await (async () => {
${test.code}
  })())
  __testResults.push({ name: ${JSON.stringify(test.name)}, passed })
} catch (error) {
  __testResults.push({
    name: ${JSON.stringify(test.name)},
    passed: false,
    message: error instanceof Error ? error.message : String(error),
  })
}`
    })
    .join('\n')

  return `${sourceCode}

const __testResults = []
${testBlocks}
return __testResults`
}

function readSavedChallenge(storageKey: string) {
  try {
    const saved = window.localStorage.getItem(storageKey)
    return saved ? (JSON.parse(saved) as SavedChallenge) : undefined
  } catch {
    return undefined
  }
}

export function ChallengeBox({
  lessonId,
  challenge,
  starterCode,
  tests = [],
}: ChallengeBoxProps) {
  const initialCode = useMemo(
    () => starterCode ?? createStarterCode(challenge),
    [challenge, starterCode],
  )
  const storageKey = useMemo(() => createStorageKey(lessonId), [lessonId])
  const savedChallenge = readSavedChallenge(storageKey)
  const [sourceCode, setSourceCode] = useState(
    savedChallenge?.sourceCode ?? initialCode,
  )
  const [result, setResult] = useState<RunResult>({
    kind: savedChallenge?.result.kind ?? 'idle',
    text: savedChallenge?.result.text ?? 'Run your code to see the output.',
    tests: savedChallenge?.result.tests ?? [],
  })

  const passedCount = result.tests.filter((test) => test.passed).length
  const hasTests = tests.length > 0

  useEffect(() => {
    const saved: SavedChallenge = { sourceCode, result }
    window.localStorage.setItem(storageKey, JSON.stringify(saved))
  }, [result, sourceCode, storageKey])

  async function runChallengeCode() {
    const logs: string[] = []
    const learningConsole = {
      log: (...values: unknown[]) => {
        logs.push(values.map(formatValue).join(' '))
      },
    }

    try {
      if (!hasTests) {
        const returnedValue = await new AsyncFunction(
          'console',
          sourceCode,
        )(learningConsole)

        if (returnedValue !== undefined) {
          logs.push(`return: ${formatValue(returnedValue)}`)
        }

        setResult({
          kind: 'passed',
          text: logs.length > 0 ? logs.join('\n') : 'Code ran with no output.',
          tests: [],
        })
        return
      }

      // This is a small study runner. It executes your code, then the lesson tests.
      const testResults = (await new AsyncFunction(
        'console',
        createTestProgram(sourceCode, tests),
      )(learningConsole)) as TestResult[]
      const allPassed = testResults.every((test) => test.passed)
      const logText = logs.length > 0 ? `Console output:\n${logs.join('\n')}\n\n` : ''

      setResult({
        kind: allPassed ? 'passed' : 'failed',
        text: `${logText}${allPassed ? 'All tests passed.' : 'Some tests failed.'}`,
        tests: testResults,
      })
    } catch (error) {
      setResult({
        kind: 'error',
        text: error instanceof Error ? error.message : String(error),
        tests: [],
      })
    }
  }

  function resetChallengeCode() {
    setSourceCode(initialCode)
    setResult({
      kind: 'idle',
      text: 'Run your code to see the output.',
      tests: [],
    })
    window.localStorage.removeItem(storageKey)
  }

  function handleSourceCodeChange(nextSourceCode: string) {
    setSourceCode(nextSourceCode)
    setResult({
      kind: 'idle',
      text: 'Run your updated code to check it again.',
      tests: [],
    })
  }

  return (
    <Styled.Box>
      <Styled.Title>Small challenge</Styled.Title>
      <Styled.Text>{challenge}</Styled.Text>
      <Styled.Progress>
        {result.kind === 'passed'
          ? 'Saved locally: solved'
          : result.kind === 'failed'
            ? `Saved locally: ${passedCount}/${tests.length} tests passed`
            : 'Your code and result save locally after you run it.'}
      </Styled.Progress>

      <Styled.EditorLabel htmlFor="challenge-code">
        Practice field
      </Styled.EditorLabel>
      <Styled.Textarea
        id="challenge-code"
        value={sourceCode}
        onChange={(event) => handleSourceCodeChange(event.target.value)}
        spellCheck={false}
      />

      <Styled.Actions>
        <Styled.Button type="button" onClick={runChallengeCode}>
          Run tests
        </Styled.Button>
        <Styled.Button
          type="button"
          onClick={resetChallengeCode}
          $variant="secondary"
        >
          Reset
        </Styled.Button>
      </Styled.Actions>

      <Styled.Result $kind={result.kind}>
        {result.text}
      </Styled.Result>

      {hasTests ? (
        <Styled.TestList aria-label="Challenge test results">
          {tests.map((test) => {
            const testResult = result.tests.find((item) => item.name === test.name)
            const icon =
              result.kind === 'idle' ? '-' : testResult?.passed ? 'PASS' : 'FAIL'

            return (
              <Styled.TestItem key={test.name}>
                <strong>{icon}</strong>
                <span>
                  {test.name}
                  {testResult?.message ? `: ${testResult.message}` : ''}
                </span>
              </Styled.TestItem>
            )
          })}
        </Styled.TestList>
      ) : null}
    </Styled.Box>
  )
}
