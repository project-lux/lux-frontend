import React from 'react'
import { NavLink } from 'react-router'

import StyledSideBar from '../../styles/features/cms/ContentPageSideBar'

interface IContentPageSideBarProps {
  pages: Map<string, string>
}

/**
 * Menu to be displayed on CMS content pages.
 * @returns {JSX.Element}
 */
const ContentPageSideBar: React.FC<IContentPageSideBarProps> = ({ pages }) => (
  <StyledSideBar className="sidebar" data-testid="content-page-side-bar">
    {Array.from(pages.entries()).map(([key, value]) => (
      <NavLink
        to={key}
        className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
        key={key}
      >
        {value}
      </NavLink>
    ))}
  </StyledSideBar>
)

export default ContentPageSideBar
