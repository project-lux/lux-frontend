import React from 'react'
import { useParams } from 'react-router'
import { ErrorBoundary } from 'react-error-boundary'

import {
  aboutPageRouteToKey,
  termsOfUseRouteToKey,
  faqPageRouteToKey,
  openAccessPageRouteToKey,
} from '../../config/cms'
import ErrorPage from '../error/ErrorPage'
import { aboutPagesMap, openAccessRouteMap } from '../../config/routerPages'
import { ErrorFallback } from '../error/ErrorFallback'

import ContentPage from './ContentPage'
import FaqPage from './FaqPage'
import TermsOfUsePage from './TermsOfUsePage'

const CmsRoutingComponent: React.FC = () => {
  const { pageKey } = useParams<{ pageKey: string }>()

  const key = pageKey as string

  // About pages with sidebar menu
  if (aboutPageRouteToKey.hasOwnProperty(key)) {
    return (
      <ErrorBoundary FallbackComponent={ErrorFallback}>
        <ContentPage
          pageKey={aboutPageRouteToKey[key]}
          pages={aboutPagesMap}
          testId="about-page"
        />
      </ErrorBoundary>
    )
  }

  // Open Access pages with sidebar menu
  if (openAccessPageRouteToKey.hasOwnProperty(key)) {
    return (
      <ErrorBoundary FallbackComponent={ErrorFallback}>
        <ContentPage
          pageKey={openAccessPageRouteToKey[key]}
          pages={openAccessRouteMap}
          testId="open-access-page"
        />
      </ErrorBoundary>
    )
  }

  // Terms of Use page without sidebar menu
  if (termsOfUseRouteToKey.hasOwnProperty(key)) {
    return (
      <ErrorBoundary FallbackComponent={ErrorFallback}>
        <TermsOfUsePage pageKey={termsOfUseRouteToKey[key]} />
      </ErrorBoundary>
    )
  }

  if (faqPageRouteToKey.hasOwnProperty(key)) {
    return <FaqPage groupKeys={faqPageRouteToKey[key]} />
  }

  return <ErrorPage code={404} />
}

export default CmsRoutingComponent
