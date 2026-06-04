import * as Styled from './LessonNavigationStyled'
import type { Lesson, LessonGroup } from '../types'

type LessonNavigationProps = {
  lessons: Lesson[]
  lessonGroups: LessonGroup[]
  selectedLessonId: string
  onSelectLesson: (lessonId: string) => void
}

export function LessonNavigation({
  lessons,
  lessonGroups,
  selectedLessonId,
  onSelectLesson,
}: LessonNavigationProps) {
  const lessonById = new Map(lessons.map((lesson) => [lesson.id, lesson]))
  const groupedLessonIds = new Set(
    lessonGroups.flatMap((group) => group.lessonIds),
  )
  const ungroupedLessons = lessons.filter((lesson) => !groupedLessonIds.has(lesson.id))

  return (
    <Styled.Nav aria-label="Lessons">
      {lessonGroups.map((group) => {
        const groupLessons = group.lessonIds
          .map((lessonId) => lessonById.get(lessonId))
          .filter((lesson): lesson is Lesson => Boolean(lesson))
        const isGroupActive = group.lessonIds.includes(selectedLessonId)

        if (groupLessons.length === 0) {
          return null
        }

        return (
          <Styled.Group key={group.title} open={isGroupActive}>
            <Styled.GroupSummary>
              <span>{group.title}</span>
              <small>{group.description}</small>
            </Styled.GroupSummary>
            <Styled.List>
              {groupLessons.map((lesson, index) => {
                const isActive = lesson.id === selectedLessonId

                return (
                  <li key={lesson.id}>
                    <Styled.Button
                      type="button"
                      onClick={() => onSelectLesson(lesson.id)}
                      $isActive={isActive}
                    >
                      {index + 1}. {lesson.title}
                    </Styled.Button>
                  </li>
                )
              })}
            </Styled.List>
          </Styled.Group>
        )
      })}

      {ungroupedLessons.length > 0 ? (
        <Styled.Group open>
          <Styled.GroupSummary>
            <span>Other topics</span>
            <small>Additional lessons in this section.</small>
          </Styled.GroupSummary>
          <Styled.List>
            {ungroupedLessons.map((lesson, index) => (
              <li key={lesson.id}>
                <Styled.Button
                  type="button"
                  onClick={() => onSelectLesson(lesson.id)}
                  $isActive={lesson.id === selectedLessonId}
                >
                  {index + 1}. {lesson.title}
                </Styled.Button>
              </li>
            ))}
          </Styled.List>
        </Styled.Group>
      ) : null}
    </Styled.Nav>
  )
}
