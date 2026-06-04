import * as Styled from './SectionTabsStyled'
import type { LessonSection, LessonSectionId } from '../types'

type SectionTabsProps = {
  sections: LessonSection[]
  selectedSectionId: LessonSectionId
  onSelectSection: (sectionId: LessonSectionId) => void
}

export function SectionTabs({
  sections,
  selectedSectionId,
  onSelectSection,
}: SectionTabsProps) {
  return (
    <Styled.Nav aria-label="Lesson sections">
      {sections.map((section) => {
        const isActive = section.id === selectedSectionId

        return (
          <Styled.Button
            key={section.id}
            type="button"
            onClick={() => onSelectSection(section.id)}
            $isActive={isActive}
          >
            {section.title}
          </Styled.Button>
        )
      })}
    </Styled.Nav>
  )
}
