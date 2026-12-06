import { builder, Builder } from '@builder.io/react'
import { GalleryStack } from './components/GalleryStack'
import { ButtonLink, PlaceholderMedia } from './components/ui'

export const BUILDER_API_KEY = '8a82ecb992e4478a99add1b6010b04e5'

builder.init(BUILDER_API_KEY)

Builder.registerComponent(GalleryStack, {
  name: 'GalleryStack',
  inputs: [
    { name: 'images', type: 'list', subFields: [{ name: 'src', type: 'file' }, { name: 'alt', type: 'string' }] },
    { name: 'placeholderLabels', type: 'list', subFields: [{ name: 'label', type: 'string' }] },
    { name: 'className', type: 'string' },
  ],
})

Builder.registerComponent(PlaceholderMedia, {
  name: 'PlaceholderMedia',
  inputs: [
    { name: 'label', type: 'string', defaultValue: '园所环境照片' },
    { name: 'className', type: 'string' },
    { name: 'ratio', type: 'string', defaultValue: 'aspect-[4/3]' },
  ],
})

Builder.registerComponent(ButtonLink, {
  name: 'ButtonLink',
  inputs: [
    { name: 'to', type: 'string', defaultValue: '/' },
    { name: 'variant', type: 'string', enum: ['primary', 'secondary'] },
    { name: 'className', type: 'string' },
    { name: 'text', type: 'string', defaultValue: '了解更多', hideFromUI: true },
  ],
  defaultChildren: [{ '@type': '@builder.io/sdk:Element', component: { name: 'Text', options: { text: '了解更多' } } }],
})
