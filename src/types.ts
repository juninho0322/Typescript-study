// These types describe the lesson data used by the playground.
// Keeping them here makes the rest of the project easier to read.
export type LessonSectionId =
  | 'javascript'
  | 'typescript'
  | 'react'
  | 'reactTypescript'
  | 'algorithms'
  | 'logicPatterns'

export type LessonSection = {
  id: LessonSectionId
  title: string
  description: string
  lessonGroups: LessonGroup[]
}

export type LessonGroup = {
  title: string
  description: string
  lessonIds: string[]
}

export type Lesson = {
  id: string
  sectionId: LessonSectionId
  title: string
  explanation: string
  code: string
  output: string
  challenge: string
  challengeStarter?: string
  challengeTests?: ChallengeTest[]
}

export type ChallengeTest = {
  name: string
  code: string
}
