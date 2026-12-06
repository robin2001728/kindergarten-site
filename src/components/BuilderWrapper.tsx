import { useEffect, type ReactNode } from 'react'
import { Builder, BuilderComponent, useIsPreviewing } from '@builder.io/react'
import { useLocation } from 'react-router'
import { BUILDER_MODEL } from '../builder-registry'
import { useBuilderContent } from '../hooks/useBuilderContent'

export function BuilderWrapper({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const content = useBuilderContent(pathname)
  const isPreviewing = useIsPreviewing()
  const previewModel = Builder.isEditing || Builder.isPreviewing
    ? new URLSearchParams(window.location.search).get('builder.preview')
    : null

  useEffect(() => {
    document.body.classList.toggle('builder-editor-active', isPreviewing)
    return () => document.body.classList.remove('builder-editor-active')
  }, [isPreviewing])

  if (isPreviewing) {
    const model = previewModel || BUILDER_MODEL
    return <div className="builder-editor-canvas"><BuilderComponent model={model} url={pathname} /></div>
  }
  if (content) return <BuilderComponent model={BUILDER_MODEL} url={pathname} content={content as never} />
  return <>{children}</>
}
