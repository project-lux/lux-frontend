import React from 'react'

import LanguageSuperscript from './LanguageSuperscript'

interface INameProps {
  content: string
  language: string | undefined
  languageId: string
  notation?: string
}

const Name: React.FC<INameProps> = ({
  content,
  language,
  languageId,
  notation,
}) => (
  <div className="mb-0">
    <span lang={notation}>{content} </span>
    {language !== undefined && language !== '' && (
      <LanguageSuperscript language={language} id={languageId} />
    )}
  </div>
)

export default Name
