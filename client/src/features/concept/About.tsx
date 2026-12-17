import React from 'react'

import NamesContainer from '../common/NamesContainer'
import NotesContainer from '../common/NotesContainer'
import ConceptParser from '../../lib/parse/data/ConceptParser'
import IEntity from '../../types/data/IEntity'
import LinkContainer from '../common/LinkContainer'
import ClassContainer from '../common/ClassContainer'
import WebPages from '../common/WebPages'
import StyledHr from '../../styles/shared/Hr'
import StyledH2 from '../../styles/shared/H2'

interface IAboutProps {
  entity: IEntity
}

const About: React.FC<IAboutProps> = ({ entity }) => {
  const concept = new ConceptParser(entity)
  const aboutData = concept.getAboutData()

  if (aboutData === null) {
    return null
  }

  const { name, names, entityClass, types, notes, influences, webPages } =
    aboutData as Record<
      string,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      any
    >

  return (
    <div data-testid="about-concept">
      <StyledH2 data-testid="concept-about-header">About {name}</StyledH2>
      <dl>
        {names !== null && (
          <NamesContainer
            names={names}
            expandColumns
            length={5}
            showHeader
            expandableListHrClassName="hideOnAboutSectionSidePanels"
          />
        )}
        <ClassContainer
          label="Concept Class"
          entityClass={entityClass}
          hrClassName="hideOnAboutSectionSidePanels"
          hideBreaklineOnDesktop
          headerTitle="Concept Class"
        />
        {types.length > 0 && (
          <React.Fragment>
            <StyledHr width="100%" className="conceptCategorizedAsHr" />
            <h3>Categorized As</h3>
            <LinkContainer
              content={types}
              expandColumns
              itemSpacing="single"
              id="concept-types-link-container"
              hrClassName="hideOnAboutSectionSidePanels"
            />
          </React.Fragment>
        )}
        {influences.length > 0 && (
          <React.Fragment>
            <StyledHr width="100%" className="conceptComponentTermsHr" />
            <h3>Component Terms</h3>
            <LinkContainer
              label="Component Terms"
              content={influences}
              expandColumns
              id="concept-influences-link-container"
              hrClassName="hideOnAboutSectionSidePanels"
            />
          </React.Fragment>
        )}
        <WebPages webPages={webPages} />
        {notes !== null && (
          <React.Fragment>
            <StyledHr width="100%" className="conceptNotesHr" />
            <h3>Notes</h3>
            <NotesContainer
              notes={notes}
              expandColumns
              hrClassName="hideOnAboutSectionSidePanels"
            />
          </React.Fragment>
        )}
      </dl>
    </div>
  )
}

export default About
