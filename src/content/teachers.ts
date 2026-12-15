export type Teacher = {
  id: string
  role: '园长' | '后勤园长' | '保教主任' | '主班老师' | '配班老师' | '保育老师'
  group: 'leaders' | 'lead' | 'assistant' | 'care'
  name: string | null
  intro: string | null
  cert: string | null
  quote: string | null
  photo: string | null
}

export const teacherGroups = [
  { id: 'leaders', label: '园长与管理团队' },
  { id: 'lead', label: '主班老师' },
  { id: 'assistant', label: '配班老师' },
  { id: 'care', label: '保育老师' },
] as const

export const teachers: Teacher[] = [
  {
    id: 'principal', role: '园长', group: 'leaders',
    name: '邓友荣',
    intro: '从事幼儿教育20年，原周淑群家庭教育名师工作室成员、蒙台梭利高级教师、DIC家长教育指导师。',
    cert: '蒙台梭利高级教师 · DIC家长教育指导师',
    quote: '岳麓区十佳民办教育工作者',
    photo: null,
  },
  {
    id: 'logistics', role: '后勤园长', group: 'leaders',
    name: '喻卫华',
    intro: '从事幼教工作20年，负责园所后勤全盘管理，统筹安全管理、食品安全、环境卫生与物资采购。',
    cert: null,
    quote: null,
    photo: null,
  },
  {
    id: 'director', role: '保教主任', group: 'leaders',
    name: '周澳',
    intro: '从事幼教工作7年，曾获长沙高新区幼儿园教学活动组织片区一等奖、区级二等奖。',
    cert: null,
    quote: '长沙高新区幼儿园教学活动组织片区一等奖',
    photo: null,
  },
  { id: 'lead-1', role: '主班老师', group: 'lead', name: null, intro: null, cert: null, quote: null, photo: null },
  { id: 'lead-2', role: '主班老师', group: 'lead', name: null, intro: null, cert: null, quote: null, photo: null },
  { id: 'lead-3', role: '主班老师', group: 'lead', name: null, intro: null, cert: null, quote: null, photo: null },
  { id: 'asst-1', role: '配班老师', group: 'assistant', name: null, intro: null, cert: null, quote: null, photo: null },
  { id: 'asst-2', role: '配班老师', group: 'assistant', name: null, intro: null, cert: null, quote: null, photo: null },
  { id: 'care-1', role: '保育老师', group: 'care', name: null, intro: null, cert: null, quote: null, photo: null },
  { id: 'care-2', role: '保育老师', group: 'care', name: null, intro: null, cert: null, quote: null, photo: null },
]
