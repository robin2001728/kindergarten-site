export type Teacher = {
  id: string
  role: '园长' | '保教主任' | '主班老师' | '配班老师' | '保育老师'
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
  { id: 'principal', role: '园长', group: 'leaders', name: null, intro: null, cert: null, quote: null, photo: null },
  { id: 'director', role: '保教主任', group: 'leaders', name: null, intro: null, cert: null, quote: null, photo: null },
  { id: 'lead-1', role: '主班老师', group: 'lead', name: null, intro: null, cert: null, quote: null, photo: null },
  { id: 'lead-2', role: '主班老师', group: 'lead', name: null, intro: null, cert: null, quote: null, photo: null },
  { id: 'lead-3', role: '主班老师', group: 'lead', name: null, intro: null, cert: null, quote: null, photo: null },
  { id: 'asst-1', role: '配班老师', group: 'assistant', name: null, intro: null, cert: null, quote: null, photo: null },
  { id: 'asst-2', role: '配班老师', group: 'assistant', name: null, intro: null, cert: null, quote: null, photo: null },
  { id: 'care-1', role: '保育老师', group: 'care', name: null, intro: null, cert: null, quote: null, photo: null },
  { id: 'care-2', role: '保育老师', group: 'care', name: null, intro: null, cert: null, quote: null, photo: null },
]
