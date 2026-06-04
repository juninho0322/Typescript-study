import { useMemo, useState } from 'react'
import * as Styled from './AppStyled'
import { LessonCard } from './components/LessonCard'
import { LessonNavigation } from './components/LessonNavigation'
import { SectionTabs } from './components/SectionTabs'
import { lessons, sections } from './data/lessons'
import type { LessonSectionId } from './types'

function App() {
  const [selectedSectionId, setSelectedSectionId] =
    useState<LessonSectionId>('javascript')
  const [selectedLessonId, setSelectedLessonId] = useState('js-variables')

  // This is derived data: it is calculated from selectedSectionId and lessons.
  const visibleLessons = useMemo(() => {
    return lessons.filter((lesson) => lesson.sectionId === selectedSectionId)
  }, [selectedSectionId])

  const selectedSection = sections.find(
    (section) => section.id === selectedSectionId,
  )

  const selectedLesson =
    visibleLessons.find((lesson) => lesson.id === selectedLessonId) ??
    visibleLessons[0]

  function handleSelectSection(sectionId: LessonSectionId) {
    const firstLessonInSection = lessons.find(
      (lesson) => lesson.sectionId === sectionId,
    )

    setSelectedSectionId(sectionId)

    if (firstLessonInSection) {
      setSelectedLessonId(firstLessonInSection.id)
    }
  }

  return (
    <Styled.Page>
      <Styled.Shell>
        <Styled.Header>
          <Styled.Kicker>Study roadmap</Styled.Kicker>
          <Styled.Title>
            Complete JavaScript, TypeScript, React + TypeScript, Algorithms and
            Logic Patterns
          </Styled.Title>
          <Styled.Intro>
            Choose a section, read one lesson, inspect the code, and try the
            challenge. The app is intentionally simple so each file is useful as
            study material.
          </Styled.Intro>
          <SectionTabs
            sections={sections}
            selectedSectionId={selectedSectionId}
            onSelectSection={handleSelectSection}
          />
        </Styled.Header>

        <Styled.Layout>
          <Styled.Sidebar>
            <Styled.Panel>
              <Styled.PanelTitle>{selectedSection?.title}</Styled.PanelTitle>
              <Styled.PanelText>{selectedSection?.description}</Styled.PanelText>
              <Styled.Note>
                Open src/components and src/data to see how this screen is
                built.
              </Styled.Note>
            </Styled.Panel>

            <LessonNavigation
              lessons={visibleLessons}
              lessonGroups={selectedSection?.lessonGroups ?? []}
              selectedLessonId={selectedLesson.id}
              onSelectLesson={setSelectedLessonId}
            />
          </Styled.Sidebar>

          <Styled.Content aria-label="Selected lesson">
            <LessonCard lesson={selectedLesson} />
          </Styled.Content>
        </Styled.Layout>
      </Styled.Shell>
    </Styled.Page>
  )
}

export default App
