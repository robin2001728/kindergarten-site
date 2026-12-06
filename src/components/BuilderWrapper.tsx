import { useEffect, type ReactNode } from 'react'
import { BuilderComponent, useIsPreviewing } from '@builder.io/react'
import { useLocation } from 'react-router'
import { BUILDER_MODEL } from '../builder-registry'
import { useBuilderContent } from '../hooks/useBuilderContent'

export function BuilderWrapper({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const content = useBuilderContent(pathname)
  const isPreviewing = useIsPreviewing()

  useEffect(() => {
    document.body.classList.toggle('builder-editor-active', isPreviewing)
    return () => document.body.classList.remove('builder-editor-active')
  }, [isPreviewing])

  if (content) return <div className={isPreviewing ? 'builder-editor-canvas' : undefined}><BuilderComponent model={BUILDER_MODEL} url={pathname} content={content as never} /></div>
  if (isPreviewing) return <div className="builder-editor-canvas"><BuilderComponent model={BUILDER_MODEL} url={pathname} /></div>
  return <>{children}</>
}
