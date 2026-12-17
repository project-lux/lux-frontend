import React, { type JSX } from 'react'

interface ITabProps {
  title: string
  currentTab?: string
  children: Array<JSX.Element> | JSX.Element
}

const Tab: React.FC<ITabProps> = ({ children }) => <div>{children}</div>

export default Tab
