import { builder, Builder } from '@builder.io/react'
import { GalleryStack } from './components/GalleryStack'
import { ButtonLink, PlaceholderMedia } from './components/ui'
import {
  AdmissionsSection,
  BeliefSection,
  ClassSection,
  CoursesSection,
  FaqSection,
  HeroSection,
  LifeSection,
  ProcessSection,
  ReviewsSection,
  TeachersSection,
} from './pages/Home'

export const BUILDER_API_KEY = '8a82ecb992e4478a99add1b6010b04e5'
export const BUILDER_MODEL = import.meta.env.VITE_BUILDER_MODEL || 'page'

// Keep Builder initialization and registrations in one eagerly imported module so
// the same SDK singleton is ready before React mounts BuilderComponent.
builder.init(BUILDER_API_KEY)

Builder.registerComponent(HeroSection, {
  name: 'HeroSection',
  inputs: [
    { name: 'title', type: 'string', defaultValue: '给孩子一个每天都想去的幼儿园' },
    { name: 'subtitle', type: 'string', defaultValue: '来园里走一走，看看教室、操场和老师们怎样陪孩子度过一天。' },
    { name: 'photoMain', type: 'file', allowedFileTypes: ['jpeg', 'jpg', 'png', 'webp'] },
    { name: 'photoLeft', type: 'file', allowedFileTypes: ['jpeg', 'jpg', 'png', 'webp'] },
    { name: 'photoRight', type: 'file', allowedFileTypes: ['jpeg', 'jpg', 'png', 'webp'] },
  ],
})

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
  ],
})

Builder.registerComponent(CoursesSection, {
  name: 'CoursesSection',
  inputs: [
    { name: 'heading', type: 'string', defaultValue: '探索 课程' },
    { name: 'healthDescription', type: 'string', defaultValue: '身体动作、生活习惯与安全意识。' },
    { name: 'languageDescription', type: 'string', defaultValue: '倾听表达、阅读故事、交朋友并学习关心他人。' },
    { name: 'scienceDescription', type: 'string', defaultValue: '观察、提问，在动手中发现身边的规律。' },
    { name: 'artDescription', type: 'string', defaultValue: '通过绘画、音乐和表演表达感受；特色课程待园所提供。' },
  ],
})

Builder.registerComponent(BeliefSection, {
  name: 'BeliefSection',
  inputs: [
    { name: 'heading', type: 'string', defaultValue: '通过用心陪伴，为每个孩子建立成长自信' },
    { name: 'photo', type: 'file', allowedFileTypes: ['jpeg', 'jpg', 'png', 'webp'] },
  ],
})

Builder.registerComponent(ProcessSection, {
  name: 'ProcessSection',
  inputs: [
    { name: 'heading', type: 'string', defaultValue: '我们 怎么做' },
    { name: 'description', type: 'string', defaultValue: '从第一次来园了解，到熟悉环境开启新生活，具体流程以园所当年招生安排为准。' },
    { name: 'photo', type: 'file', allowedFileTypes: ['jpeg', 'jpg', 'png', 'webp'] },
  ],
})

Builder.registerComponent(TeachersSection, {
  name: 'TeachersSection',
  inputs: [
    { name: 'heading', type: 'string', defaultValue: '认识我们的老师们' },
    { name: 'description', type: 'string', defaultValue: '教师姓名、岗位、资质与介绍待园所提供；照片在取得本人授权后展示。' },
    { name: 'photo', type: 'file', allowedFileTypes: ['jpeg', 'jpg', 'png', 'webp'] },
  ],
})

Builder.registerComponent(ClassSection, {
  name: 'ClassSection',
  inputs: [
    { name: 'heading', type: 'string', defaultValue: '从孩子 现在 所在 出发' },
    { name: 'description', type: 'string', defaultValue: '每个年龄阶段都有不同的生活与学习需要。招生年龄、班级设置和培养重点待园所提供。' },
  ],
})

Builder.registerComponent(LifeSection, {
  name: 'LifeSection',
  inputs: [
    { name: 'heading', type: 'string', defaultValue: '在适合孩子 成长的地方' },
    { name: 'description', type: 'string', defaultValue: '在游戏、生活与户外活动中探索。每日安排与环境照片待园所提供。' },
    { name: 'photo', type: 'file', allowedFileTypes: ['jpeg', 'jpg', 'png', 'webp'] },
  ],
})

Builder.registerComponent(ReviewsSection, {
  name: 'ReviewsSection',
  inputs: [
    { name: 'heading', type: 'string', defaultValue: '家长们 怎么说' },
    { name: 'description', type: 'string', defaultValue: '评价内容将在取得家长同意并收到真实反馈后发布。' },
  ],
})

Builder.registerComponent(FaqSection, {
  name: 'FaqSection',
  inputs: [
    { name: 'heading', type: 'string', defaultValue: '家长关心的问题' },
    { name: 'description', type: 'string', defaultValue: '更多信息可以在参观时向老师了解。' },
    { name: 'items', type: 'list', defaultValue: [
      { question: '园所招收多大年龄的孩子？', answer: '招生年龄范围与班级设置待园所提供。' },
      { question: '怎样预约参观？', answer: '可在线提交预约，具体时间由老师与您确认。' },
      { question: '报名需要准备哪些资料？', answer: '报名资料清单待园所提供。' },
      { question: '如何咨询课程和招生安排？', answer: '可通过电话、在线留言或二维码联系园所。' },
    ], subFields: [
      { name: 'question', type: 'string', defaultValue: '常见问题' },
      { name: 'answer', type: 'longText', defaultValue: '回答内容' },
    ] },
  ],
})

Builder.registerComponent(AdmissionsSection, {
  name: 'AdmissionsSection',
  inputs: [
    { name: 'heading', type: 'string', defaultValue: '带孩子来园 看一看' },
    { name: 'description', type: 'string', defaultValue: '预约来园参观，看看教室和活动空间，与老师当面交流。' },
    { name: 'ageRange', type: 'string', defaultValue: '招生年龄范围' },
    { name: 'classInfo', type: 'string', defaultValue: '班级名额' },
    { name: 'admissionsDate', type: 'string', defaultValue: '报名时间' },
  ],
})
