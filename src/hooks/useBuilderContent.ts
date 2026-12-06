import { builder } from '@builder.io/react'
import { useEffect, useState } from 'react'
import { BUILDER_API_KEY } from '../builder-registry'

builder.init(BUILDER_API_KEY)

export function useBuilderContent(urlPath: string) {
  const [content, setContent] = useState<unknown | null | undefined>(undefined)

  useEffect(() => {
    let active = true
    builder.get('page', { url: urlPath }).promise()
      .then((result) => { if (active) setContent(result ?? null) })
      .catch(() => { if (active) setContent(null) })
    return () => { active = false }
  }, [urlPath])

  return content
}
