import { useEffect, type ReactNode } from 'react'
import { Builder, BuilderComponent, useIsPreviewing } from '@builder.io/react'
import { useLocation } from 'react-router'
import { BUILDER_MODEL } from '../builder-registry'
import { useBuilderContent } from '../hooks/useBuilderContent'

export function BuilderWrapper({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const searchParams = new URLSearchParams(window.location.search)
  const isBuilderEditorFrame = window.parent !== window && searchParams.has('builder.space')
  const previewModel = searchParams.get('builder.preview') || BUILDER_MODEL

  // Builder's embedded editor currently sends its space/permission parameters but
  // omits the SDK's usual `builder.preview` or `builder.frameEditing` flag.
  // Restore that editing context before BuilderComponent mounts so it can load
  // the entry draft and receive Builder's live patch messages.
  if (isBuilderEditorFrame && !Builder.isEditing) {
    Builder.isEditing = true
    Builder.isPreviewing = true
    const builderState = Builder as typeof Builder & {
      editingModel: string
      previewingModel: string
    }
    builderState.editingModel = previewModel
    builderState.previewingModel = previewModel
  }

  const content = useBuilderContent(pathname)
  const isPreviewing = useIsPreviewing()

  useEffect(() => {
    document.body.classList.toggle('builder-editor-active', isPreviewing)
    return () => document.body.classList.remove('builder-editor-active')
  }, [isPreviewing])

  if (isPreviewing || isBuilderEditorFrame) {
    return <div className="builder-editor-canvas"><BuilderComponent model={previewModel} url={pathname} /></div>
  }
  if (content) return <BuilderComponent model={BUILDER_MODEL} url={pathname} content={content as never} />
  return <>{children}</>
}
