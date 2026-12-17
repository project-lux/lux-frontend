import React, { type JSX } from 'react'
import { Link } from 'react-router'

import { pushClientEvent } from '../../lib/pushClientEvent'

interface IInternalLinkProps {
  uri: string
  linkCategory: string
  name?: string
  children?: JSX.Element
}

const InternalLink: React.FC<IInternalLinkProps> = ({
  uri,
  name,
  linkCategory,
  children,
}) => (
  <Link
    to={uri}
    onClick={() =>
      pushClientEvent('Internal Link', 'Selected', `Internal ${linkCategory}`)
    }
    data-testid="internal-link"
  >
    {name}
    {children}
  </Link>
)

export default InternalLink
