/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react'

import PersonAndGroupParser from '../../lib/parse/data/PersonAndGroupParser'
import LinkContainer from '../common/LinkContainer'
import NotesContainer from '../common/NotesContainer'
import IEntity from '../../types/data/IEntity'
import NamesContainer from '../common/NamesContainer'
import ClassContainer from '../common/ClassContainer'
import WebPages from '../common/WebPages'
import StyledHr from '../../styles/shared/Hr'
import StyledH2 from '../../styles/shared/H2'

import Dates from './Dates'
import Activity from './Activity'

interface IAboutProps {
  data: IEntity
}

const About: React.FC<IAboutProps> = ({ data }) => {
  const agent = new PersonAndGroupParser(data)
  const aboutData = agent.getAboutData()

  if (aboutData === null) {
    return null
  }

  const {
    // person specific
    birthDate,
    birthPlace,
    deathDate,
    deathPlace,
    // group specific
    formationDate,
    formationPlace,
    formedBy,
    dissolutionDate,
    dissolutionPlace,
    dissolvedBy,
    residence,
    // shared
    classifiedAs,
    entityClass,
    name,
    names,
    memberOf,
    professionalActivity,
    webPages,
    notes,
  } = aboutData as Record<string, any>

  return (
    <div data-testid="about-person-group">
      <StyledH2 data-testid="person-page-about-header">About {name}</StyledH2>
      <dl className="about-person-and-group-dl">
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
          label="Person or Group Class"
          entityClass={entityClass}
          hideBreaklineOnDesktop
          headerTitle="Person or Group Class"
          hrClassName="hideOnAboutSectionSidePanels"
        />
        <StyledHr width="100%" className="personOrGroupBackgroundHr" />
        <h3>{entityClass === 'Person' ? 'Biography' : 'Background'}</h3>
        <Dates
          date={birthDate}
          place={birthPlace}
          dateLabel="Birth"
          placeLabel="Birth Place"
          id="person-born"
        />
        <Dates
          date={deathDate}
          place={deathPlace}
          dateLabel="Death"
          placeLabel="Death Place"
          id="person-died"
        />
        <Dates
          date={formationDate}
          place={formationPlace}
          dateLabel="Formation Date"
          placeLabel="Formation Place"
          id="group-formed"
        />
        <Dates
          date={dissolutionDate}
          place={dissolutionPlace}
          dateLabel="Dissolution Date"
          placeLabel="Dissolution Place"
          id="group-dissolved"
        />
        <LinkContainer
          label="Formed By"
          content={formedBy}
          expandColumns
          itemSpacing="single"
          id="group-formed-by-links-container"
          hrClassName="hideOnAboutSectionSidePanels"
        />
        <LinkContainer
          label="Dissolved By"
          content={dissolvedBy}
          expandColumns
          id="group-dissolved-by-links-container"
          hrClassName="hideOnAboutSectionSidePanels"
        />
        {/* Nationality data */}
        {classifiedAs.length > 0 &&
          classifiedAs.map((obj: { [key: string]: Array<string> }) =>
            Object.keys(obj).map((key: string, ind: number) => (
              <LinkContainer
                key={key}
                content={obj[key]}
                label={key}
                itemSpacing="single"
                length={5}
                expandColumns
                id={`classified-as-links-container-${ind}`}
                hrClassName="hideOnAboutSectionSidePanels"
              />
            )),
          )}
        <LinkContainer
          label="Member Of (Past or Current)"
          content={memberOf}
          expandColumns
          itemSpacing="single"
          id="member-of-links-container"
          hrClassName="hideOnAboutSectionSidePanels"
        />
        <LinkContainer
          label="Residence"
          content={residence}
          expandColumns
          itemSpacing="single"
          rowClassName="mb-2"
          id="group-residence-links-container"
          hrClassName="hideOnAboutSectionSidePanels"
        />
        {professionalActivity.length > 0 && (
          <Activity data={professionalActivity} />
        )}
        <WebPages webPages={webPages} />
        {notes !== null && (
          <React.Fragment>
            <StyledHr width="100%" className="personOrGroupNotesHr" />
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
