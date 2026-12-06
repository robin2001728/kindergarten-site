import type { ReactNode } from 'react'
import { BuilderComponent, useIsPreviewing } from '@builder.io/react'
import { useLocation } from 'react-router'
import { BUILDER_MODEL } from '../builder-registry'
import { useBuilderContent } from '../hooks/useBuilderContent'

export function BuilderWrapper({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const content = useBuilderContent(pathname)
  const isPreviewing = useIsPreviewing()

  if (content) return <BuilderComponent model={BUILDER_MODEL} content={content as never} />
  if (isPreviewing) return <BuilderComponent model={BUILDER_MODEL} />
  return <>{children}</>
}
