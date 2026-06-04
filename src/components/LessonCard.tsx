import { ChallengeBox } from './ChallengeBox'
import { CodeBlock } from './CodeBlock'
import { ExampleOutput } from './ExampleOutput'
import * as Styled from './LessonCardStyled'
import type { Lesson } from '../types'

type LessonCardProps = {
  lesson: Lesson
}

export function LessonCard({ lesson }: LessonCardProps) {
  return (
    <Styled.Article>
      <Styled.Title>{lesson.title}</Styled.Title>
      <Styled.Explanation>{lesson.explanation}</Styled.Explanation>

      <Styled.Label>Code example</Styled.Label>
      <CodeBlock code={lesson.code} />

      <ExampleOutput output={lesson.output} />
      <ChallengeBox
        key={lesson.id}
        lessonId={lesson.id}
        challenge={lesson.challenge}
        starterCode={lesson.challengeStarter}
        tests={lesson.challengeTests}
      />
    </Styled.Article>
  )
}
