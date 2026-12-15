import { render, screen } from '@testing-library/react'
import React from 'react'
import { vi } from 'vitest'

import GenericBreadcrumbHierarchy from '../../../../features/common/GenericBreadcrumbHierarchy'
import { getNextPlaceUris } from '../../../../lib/util/hierarchyHelpers'
import IEntity from '../../../../types/data/IEntity'

const place = (id: string, parent?: string): IEntity =>
  ({
    id: `https://endpoint.yale.edu/data/place/${id}`,
    type: 'Place',
    _label: id,
    part_of: parent
      ? [
          {
            id: `https://endpoint.yale.edu/data/place/${parent}`,
            type: 'Place',
          },
        ]
      : undefined,
  }) as unknown as IEntity

// Middle-earth > Imaginary places > Fictional things > Everything
const places: Record<string, IEntity> = {}
;[
  place('middle-earth', 'imaginary-places'),
  place('imaginary-places', 'fictional-things'),
  place('fictional-things', 'everything'),
  place('everything'),
].forEach((p) => {
  places[p.id as string] = p
})

const requestedUris: Array<string> = []

vi.mock('../../../../redux/api/ml_api', () => ({
  useGetItemsQuery: (
    { uris }: { uris: Array<string> },
    { skip }: { skip: boolean },
  ) => {
    if (skip) {
      return { isSuccess: false }
    }
    if (!requestedUris.includes(uris[0])) {
      requestedUris.push(uris[0])
    }
    return { isSuccess: true, data: [places[uris[0]]] }
  },
}))

vi.mock('../../../../features/common/RecordLink', () => ({
  default: ({ url }: { url: string }) => (
    <a href={url} data-testid="breadcrumb-link">
      {url.split('/').pop()}
    </a>
  ),
}))

const middleEarth = places['https://endpoint.yale.edu/data/place/middle-earth']

describe('GenericBreadcrumbHierarchy', () => {
  beforeEach(() => {
    requestedUris.length = 0
  })

  it('renders every ancestor by default', () => {
    render(
      <GenericBreadcrumbHierarchy
        entity={middleEarth}
        id="test"
        getNextEntityUri={getNextPlaceUris}
        maxLength={8}
      />,
    )

    const links = screen.getAllByTestId('breadcrumb-link')
    expect(links.map((l) => l.textContent)).toEqual([
      'everything',
      'fictional-things',
      'imaginary-places',
    ])
    expect(
      screen.getByTestId('test-generic-breadcrumb-hierarchy'),
    ).not.toHaveTextContent('...')
  })

  it('renders only the parent, after an ellipsis, when showParentOnly is set', () => {
    render(
      <GenericBreadcrumbHierarchy
        entity={middleEarth}
        id="test"
        getNextEntityUri={getNextPlaceUris}
        maxLength={8}
        showParentOnly
      />,
    )

    const links = screen.getAllByTestId('breadcrumb-link')
    expect(links.map((l) => l.textContent)).toEqual(['imaginary-places'])
    expect(
      screen.getByTestId('test-generic-breadcrumb-hierarchy'),
    ).toHaveTextContent(/^\.\.\. > imaginary-places >/)
    // only the parent is fetched
    expect(requestedUris).toEqual([
      'https://endpoint.yale.edu/data/place/imaginary-places',
    ])
  })

  it('leaves out the ellipsis when the parent is the top of the hierarchy', () => {
    render(
      <GenericBreadcrumbHierarchy
        entity={places['https://endpoint.yale.edu/data/place/fictional-things']}
        id="test"
        getNextEntityUri={getNextPlaceUris}
        maxLength={8}
        showParentOnly
      />,
    )

    const links = screen.getAllByTestId('breadcrumb-link')
    expect(links.map((l) => l.textContent)).toEqual(['everything'])
    expect(
      screen.getByTestId('test-generic-breadcrumb-hierarchy'),
    ).not.toHaveTextContent('...')
  })
})
