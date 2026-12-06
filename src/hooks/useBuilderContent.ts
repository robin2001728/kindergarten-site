import { builder } from '@builder.io/react'
import { useEffect, useState } from 'react'
import { BUILDER_MODEL } from '../builder-registry'

export function useBuilderContent(urlPath: string) {
  const [content, setContent] = useState<unknown | null | undefined>(undefined)

  useEffect(() => {
    let active = true
    builder.get(BUILDER_MODEL, { url: urlPath }).promise()
      .then((result) => { if (active) setContent(result ?? null) })
      .catch(() => { if (active) setContent(null) })
    return () => { active = false }
  }, [urlPath])

  return content
}
