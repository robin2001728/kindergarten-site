import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { CalendarCheck, ClipboardText, MapPin, Phone, EnvelopeSimple, Clock, BookOpenText, ArrowRight, CheckCircle } from '@phosphor-icons/react'
import { pages } from '../content/pages'
import { teacherGroups, teachers, type Teacher } from '../content/teachers'
import { primaryCta, site } from '../config/site'
import { GalleryStack } from '../components/GalleryStack'
import { OutlinePage, PageHeader } from './OutlinePage'
import { SimpleForm, type FieldGroup } from '../components/SimpleForm'
import { QrGroup } from '../components/Layout'
import { ButtonLink, Container, Fact, PlaceholderMedia, Reveal } from '../components/ui'
import { useSiteValues } from '../contexts/EditContext'

const titled = (t: string) => `${t}｜${site.name}`

const aboutTop = <>
      <section className="about-cover-section"><Container><Reveal><GalleryStack placeholderLabels={['园所环境全景', '室内环境', '户外活动场地']} editableIds={['about.cover.photo.1', 'about.cover.photo.2', 'about.cover.photo.3']} /></Reveal></Container></section>
  <section className="about-stats-section"><Container className="about-stats-grid">
    {[
      ['建园年份', '建园时间'],
      ['在园幼儿', '在园人数'],
      ['教职团队', '教职工人数'],
      ['家长反馈', '家长评价与评分'],
    ].map(([title, label], index) => <Reveal key={label} delay={200 + index * 150} rootMargin="0px 0px -160px 0px"><article className={`about-stat-card card-${['blue', 'green', 'pink', 'orange'][index]}`}><strong><Fact value={null} label={title} /></strong><span>{label}</span></article></Reveal>)}
  </Container></section>
  <section className="about-method-section"><Container>
    <Reveal><div className="about-method-heading"><span className="eyebrow eyebrow-blue">如何陪伴孩子</span><h2 className="heading-3">在日常里理解与支持</h2><p className="body-3 text-stone-700">园所的课程理念、教育方法与家庭协作方式待园所提供。</p></div></Reveal>
    <div className="about-method-grid appear-stagger">
      {[
        ['01', '观察与倾听', '具体观察方法与实践案例待园所提供。', 'blue'],
        ['02', '回应成长需要', '不同年龄阶段的支持方式待园所提供。', 'green'],
        ['03', '家园共同陪伴', '家园沟通与协作安排待园所提供。', 'orange'],
    ].map(([number, title, copy, color], index) => <Reveal key={number} delay={200 + index * 150}><article className={`about-method-card card-${color}`}><span className={`step-badge badge-${color}`}>{number}</span><h3>{title}</h3><p>{copy}</p></article></Reveal>)}
    </div>
  </Container></section>
</>

export const AboutPage = () => <OutlinePage data={pages.about} accent="幼儿园" topContent={aboutTop} />
const curriculumTop = <section className="program-page-preview"><Container>
  <div className="program-preview-grid">
    {[
      ['健康与体能', '身体动作、生活习惯与安全意识。', 'blue'],
      ['语言与阅读', '倾听表达、阅读故事与日常交流。', 'green'],
      ['艺术与创造', '通过绘画、音乐和表演表达感受。', 'orange'],
      ['科学与探索', '观察、提问，在动手中发现规律。', 'pink'],
    ].map(([name, text, color], index) => <Reveal key={name} delay={200 + index * 150} rootMargin="-80px 0px"><article className={`program-preview-card card-${color}`}><BookOpenText size={28} weight="duotone" aria-hidden /><h2>{name}</h2><p>{text}</p><PlaceholderMedia label={`${name}活动环境`} ratio="aspect-[4/3]" /></article></Reveal>)}
  </div>
</Container></section>

export const CurriculumPage = () => <OutlinePage data={pages.curriculum} accent="学习" topContent={curriculumTop} />

const teacherCardColors = ['green', 'pink', 'orange'] as const

function TeacherCard({ teacher, index }: { teacher: Teacher; index: number }) {
  const card = <article className={`mentor-page-card teacher-card card-${teacherCardColors[index % teacherCardColors.length]}`}>
    {teacher.photo
      ? <img className="teacher-card-photo" src={teacher.photo} alt={`${teacher.role}照片`} />
      : <PlaceholderMedia label={`${teacher.role}照片（待园所提供并取得本人授权）`} ratio="aspect-[3/4]" />}
    <h3><Fact value={teacher.name} label="姓名" /></h3>
    <p className="teacher-card-role">{teacher.role}</p>
    <p><Fact value={teacher.intro} label="个人介绍" /></p>
    <p><Fact value={teacher.cert} label="资质证书" /></p>
    <p><Fact value={teacher.quote} label="一句话教育观" /></p>
  </article>

  return teacher.group === 'leaders'
    ? <Link className="teacher-card-link" to="/teachers/lead-teacher" aria-label={`查看${teacher.role}介绍`}>{card}</Link>
    : card
}

export const TeachersPage = () => <OutlinePage data={pages.teachers} accent="老师们" topContent={
  <section className="mentor-page-showcase" aria-label="师资团队展示"><Container>
    {teacherGroups.map((group) => <section key={group.id} className="teacher-group" aria-labelledby={`teacher-group-${group.id}`}>
      <Reveal><h2 id={`teacher-group-${group.id}`} className="heading-5">{group.label}</h2></Reveal>
      <div className="teacher-grid">
        {teachers.filter((teacher) => teacher.group === group.id).map((teacher, index) => <Reveal key={teacher.id} className="h-full"><TeacherCard teacher={teacher} index={index} /></Reveal>)}
      </div>
    </section>)}
    <Reveal delay={350}><div className="mentor-join-card"><div><span className="eyebrow eyebrow-blue">教师团队</span><h2 className="heading-5">加入我们的教师团队</h2><p className="body-3">招聘岗位与应聘方式待园所提供。</p></div><ButtonLink to="/contact">联系园所 <ArrowRight size={18} aria-hidden /></ButtonLink></div></Reveal>
  </Container></section>
} />
export const SafetyPage = () => <OutlinePage data={pages.safety} />

const curriculumDetails: Record<string, { title: string; description: string }> = {
  health: { title: '健康', description: '通过身体活动、生活习惯与安全意识，支持幼儿健康成长。' },
  language: { title: '语言', description: '在倾听、表达、阅读和讲故事中发展语言能力。' },
  social: { title: '社会', description: '在共同生活中学习交往、规则与关心他人。' },
  science: { title: '科学', description: '鼓励观察、提问与动手探索，发现身边的规律。' },
  art: { title: '艺术', description: '通过绘画、音乐和表演表达感受与想象。' },
}

export function CurriculumDetailPage() {
  const { slug = '' } = useParams()
  const subject = curriculumDetails[slug]
  if (!subject) return <NotFoundPage />
  return (
    <>
      <title>{titled(`${subject.title}课程领域`)}</title>
      <PageHeader eyebrow="课程领域" title={subject.title} description={subject.description} />
      <Container className="grid gap-6 pb-16 md:grid-cols-2 md:pb-24">
        <Reveal><section className="flex flex-col gap-5 rounded-2xl bg-surface p-6 ring-1 ring-stone-200 ring-inset md:p-8">
          <BookOpenText size={36} weight="duotone" className="text-brand-700" aria-hidden />
          <h2 className="heading-6">让学习发生在真实体验中</h2>
          <p className="body-3 text-stone-700">课程主题、活动安排与观察记录方式待园所提供。页面将呈现课程目标、日常活动示例和适龄说明。</p>
          <Fact value={null} label="适用年龄与阶段" />
        </section></Reveal>
        <Reveal><section className="flex flex-col gap-5 rounded-2xl bg-cream p-6 md:p-8">
          <h2 className="heading-6">课程内容</h2>
          <Fact value={null} label={`${subject.title}领域的主题活动与课程安排`} />
          <Fact value={null} label="教师观察与家园沟通方式" />
          <Link to="/curriculum" className="inline-flex min-h-11 items-center gap-2 body-5 text-brand-800">返回课程与生活 <ArrowRight size={18} aria-hidden /></Link>
        </section></Reveal>
      </Container>
      <Container className="pb-16">
        <Reveal><div className="flex flex-col gap-4 rounded-2xl bg-brand-50 p-6 md:flex-row md:items-center md:justify-between md:p-8">
          <div><h2 className="heading-6">了解孩子每天的课程与生活</h2><p className="body-3 text-stone-700">欢迎预约参观，和老师当面了解课程安排。</p></div>
          <ButtonLink to={primaryCta.to}>{primaryCta.label}</ButtonLink>
        </div></Reveal>
      </Container>
    </>
  )
}

const teacherProfiles: Record<string, string> = {
  'lead-teacher': '主班老师',
  'assistant-teacher': '配班老师',
  'care-teacher': '保育老师',
}

export function TeacherDetailPage() {
  const { slug = '' } = useParams()
  const role = teacherProfiles[slug]
  if (!role) return <NotFoundPage />
  return (
    <>
      <title>{titled(`${role}介绍`)}</title>
      <PageHeader eyebrow="师资团队" title={role} description="老师姓名、岗位经历与个人介绍待园所提供，并将在取得本人同意后展示。" />
      <Container className="grid gap-8 pb-16 md:grid-cols-[minmax(16rem,0.8fr)_1.2fr] md:pb-24">
        <Reveal><PlaceholderMedia label={`${role}照片（取得本人授权后展示）`} ratio="aspect-[4/5]" /></Reveal>
        <Reveal className="flex flex-col gap-6">
          <section className="rounded-2xl bg-surface p-6 ring-1 ring-stone-200 ring-inset">
            <h2 className="heading-6">老师介绍</h2>
            <p className="mt-3 body-3 text-stone-700">教育经历、从业年限、擅长领域与教育理念待园所提供。</p>
            <div className="mt-5 flex flex-wrap gap-2"><Fact value={null} label="姓名与岗位" /><Fact value={null} label="资质与教龄" /></div>
          </section>
          <section className="rounded-2xl bg-cream p-6">
            <h2 className="heading-6">专长与陪伴方式</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2"><Fact value={null} label="专长领域" /><Fact value={null} label="日常工作内容" /><Fact value={null} label="家园沟通方式" /><Fact value={null} label="家长评价（取得同意后展示）" /></div>
          </section>
          <ButtonLink to={primaryCta.to}><CalendarCheck size={18} aria-hidden />预约来园了解</ButtonLink>
          <Link to="/teachers" className="inline-flex min-h-11 items-center gap-2 body-5 text-brand-800">返回师资团队 <ArrowRight size={18} aria-hidden /></Link>
        </Reveal>
      </Container>
    </>
  )
}
const newsCategories = ['全部', '活动剪影', '特色活动', '家长开放日', '通知公告'] as const
const newsEntries = [
  { slug: 'activity-1', category: '活动剪影' },
  { slug: 'activity-2', category: '特色活动' },
  { slug: 'open-day', category: '家长开放日' },
  { slug: 'notice-1', category: '通知公告' },
  { slug: 'notice-2', category: '通知公告' },
  { slug: 'admissions-notice', category: '通知公告' },
]

export function NewsPage() {
  const [category, setCategory] = useState<(typeof newsCategories)[number]>('全部')
  const entries = category === '全部' ? newsEntries : newsEntries.filter((item) => item.category === category)

  return (
    <>
      <PageHeader eyebrow="园所动态" title="最近在园里发生的事" description="新闻活动与通知公告会在这里发布，具体内容待园所提供。" />
      <Container className="grid gap-10 pb-16 md:pb-24 lg:grid-cols-[1fr_18rem]">
        <div className="min-w-0">
        <Reveal className="flex flex-wrap gap-2 pb-8">
          {newsCategories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
              className={`rounded-full px-4 py-2 body-5 ring-1 ring-inset transition-colors duration-300 ease-soft focus-visible:outline-2 focus-visible:outline-brand-700 ${category === item ? 'bg-brand-700 text-white ring-brand-700' : 'bg-surface text-stone-800 ring-stone-300 hover:bg-brand-50'}`}
            >
              {item}
            </button>
          ))}
        </Reveal>
        <ul className="grid gap-4 md:grid-cols-2">
          {entries.map((entry) => (
            <li key={entry.slug}><Reveal className="h-full">
              <Link to={`/news/${entry.slug}`} className="group flex h-full flex-col gap-4 rounded-2xl bg-surface p-5 ring-1 ring-stone-200 ring-inset transition-transform duration-300 ease-soft hover:-translate-y-0.5">
                <PlaceholderMedia label={`${entry.category}照片`} ratio="aspect-[4/3]" />
                <span className="caption-2 text-stone-600">{entry.category} · 日期待园所提供</span>
                <span className="title-1 text-stone-900">动态标题待园所提供</span>
                <span className="body-3 text-stone-700">正文摘要待园所提供。查看详情</span>
              </Link></Reveal>
            </li>
          ))}
        </ul>
        </div>
        <Reveal className="flex flex-col gap-4">
          <h2 className="heading-6">关注园所动态</h2>
          <QrGroup className="sm:grid-cols-1" />
        </Reveal>
      </Container>
    </>
  )
}

export function NewsDetailPage() {
  const { slug } = useParams()
  const index = newsEntries.findIndex((entry) => entry.slug === slug)
  const entry = newsEntries[index]
  const previous = index > 0 ? newsEntries[index - 1] : null
  const next = index >= 0 && index < newsEntries.length - 1 ? newsEntries[index + 1] : null

  if (!entry) return <NotFoundPage />

  return (
    <>
      <title>{`动态详情｜${site.name}`}</title>
      <PageHeader eyebrow={entry.category} title="动态标题待园所提供" description="发布日期待园所提供。" />
      <article>
        <Container className="grid gap-8 pb-16 md:grid-cols-[1fr_2fr] md:pb-24">
          <Reveal><PlaceholderMedia label={`${entry.category}照片`} ratio="aspect-[4/3]" /></Reveal>
          <Reveal className="flex flex-col gap-5">
            <p className="body-3 text-stone-700">正文内容待园所提供。</p>
            <p className="body-3 text-stone-700">更多活动安排与具体信息，请以园所正式通知为准。</p>
            <nav aria-label="上一篇和下一篇" className="mt-4 flex flex-wrap justify-between gap-4 border-t border-stone-300 pt-4">
              {previous ? <Link to={`/news/${previous.slug}`} className="body-5 text-brand-800">上一篇：动态标题待园所提供</Link> : <span className="body-6 text-stone-500">已经是第一篇</span>}
              {next ? <Link to={`/news/${next.slug}`} className="body-5 text-brand-800">下一篇：动态标题待园所提供</Link> : <span className="body-6 text-stone-500">已经是最后一篇</span>}
            </nav>
            <Link to="/news" className="body-4 text-brand-800 underline underline-offset-4">返回园所动态</Link>
          </Reveal>
        </Container>
      </article>
    </>
  )
}

/* ---------- 招生入园 ---------- */
export function AdmissionsPage() {
  return (
    <OutlinePage data={pages.admissions}>
      <section aria-labelledby="forms-title" className="py-12 md:py-16">
        <Container className="flex flex-col gap-8">
          <h2 id="forms-title" className="heading-5">
            在线办理
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            <Reveal className="h-full">
              <div className="flex h-full flex-col gap-3 rounded-2xl bg-brand-50 p-6">
                <CalendarCheck size={32} weight="duotone" className="text-brand-700" aria-hidden />
                <h3 className="heading-6">预约来园参观</h3>
                <p className="body-3 text-stone-700">还没来过园里，建议先参观，再决定是否报名。</p>
                <ButtonLink to={primaryCta.to} className="mt-auto self-start">
                  {primaryCta.label}
                </ButtonLink>
              </div>
            </Reveal>
            <Reveal delay={60} className="h-full">
              <div className="flex h-full flex-col gap-3 rounded-2xl bg-surface p-6 ring-1 ring-stone-200 ring-inset">
                <ClipboardText size={32} weight="duotone" className="text-brand-700" aria-hidden />
                <h3 className="heading-6">提交入园报名</h3>
                <p className="body-3 text-stone-700">已经参观过，可以在线提交报名信息。</p>
                <ButtonLink to="/admissions/apply" variant="secondary" className="mt-auto self-start">
                  填写入园报名
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
      <Container className="pb-12 md:pb-16">
        <Reveal><h2 className="heading-5">招生常见问题</h2></Reveal>
        <dl className="mt-6 grid gap-4 md:grid-cols-2">
          {[
            ['可以中途插班吗？', '插班政策'],
            ['可以先试读吗？', '试读安排'],
            ['每天接送时间是什么？', '接送时间'],
            ['过敏或特殊饮食如何安排？', '过敏饮食处理方式'],
            ['退费规则是什么？', '退费规则'],
          ].map(([question, fact]) => (
            <Reveal key={question}><div className="flex flex-col gap-3 bg-surface p-5 ring-1 ring-stone-200 ring-inset">
              <dt className="title-3">{question}</dt>
              <dd><Fact value={null} label={fact} /></dd>
            </div></Reveal>
          ))}
        </dl>
      </Container>
    </OutlinePage>
  )
}

/* ---------- 预约参观 ---------- */
const visitGroups: FieldGroup[] = [
  {
    legend: '家长信息',
    fields: [
      { name: 'parentName', label: '家长姓名', type: 'text', required: true, autoComplete: 'name' },
      { name: 'phone', label: '手机号', type: 'tel', required: true, autoComplete: 'tel', hint: '招生老师会通过这个号码和您确认参观时间' },
    ],
  },
  {
    legend: '孩子信息',
    fields: [
      { name: 'childName', label: '孩子姓名或小名', type: 'text' },
      { name: 'childBirth', label: '孩子出生年月', type: 'month', required: true, hint: '用于推荐合适的班级' },
      { name: 'classIntent', label: '意向班级', type: 'radio', options: ['托班', '小班', '中班', '大班', '还不确定'] },
    ],
  },
  {
    legend: '参观安排',
    fields: [
      { name: 'visitDate', label: '希望参观的日期', type: 'date', required: true, futureOnly: true, hint: '最终时间以招生老师电话确认为准' },
      { name: 'visitSlot', label: '时段', type: 'radio', required: true, options: ['上午', '下午'] },
      { name: 'visitors', label: '来访人数', type: 'select', options: ['1 人', '2 人', '3 人', '4 人及以上'] },
      { name: 'note', label: '想了解的问题', type: 'textarea', placeholder: '例如：孩子有过敏，想了解饮食安排' },
    ],
  },
]

export function VisitPage() {
  return (
    <>
      <title>{titled('预约来园参观')}</title>
      <PageHeader
        eyebrow="预约参观"
        title="预约来园参观"
        description="填写约需 1 分钟。提交后招生老师会电话和您确认具体时间。"
      />
      <Container className="grid gap-10 pb-16 md:pb-24 lg:grid-cols-[1.6fr_1fr]">
        <SimpleForm
          formType="visit"
          groups={visitGroups}
          submitLabel="提交预约"
          successTitle="预约已收到"
          successText="招生老师会尽快通过您留下的手机号确认参观时间。参观当天请带上孩子一起来。"
        />
        <Reveal className="flex flex-col gap-4 lg:sticky lg:top-24 lg:self-start">
          <h2 className="heading-6">也可以直接联系</h2>
          <QrGroup className="sm:grid-cols-1" />
        </Reveal>
      </Container>
    </>
  )
}

/* ---------- 入园报名 ---------- */
const applyGroups: FieldGroup[] = [
  {
    legend: '幼儿信息',
    fields: [
      { name: 'childName', label: '幼儿姓名', type: 'text', required: true },
      { name: 'gender', label: '性别', type: 'radio', required: true, options: ['男', '女'] },
      { name: 'birth', label: '出生日期', type: 'date', required: true },
      { name: 'health', label: '过敏或健康情况', type: 'textarea', placeholder: '没有可以不填' },
    ],
  },
  {
    legend: '家长信息',
    fields: [
      { name: 'parentName', label: '家长姓名', type: 'text', required: true, autoComplete: 'name' },
      { name: 'relation', label: '与幼儿关系', type: 'select', required: true, options: ['父亲', '母亲', '祖父母', '外祖父母', '其他监护人'] },
      { name: 'phone', label: '手机号', type: 'tel', required: true, autoComplete: 'tel' },
      { name: 'address', label: '现居住地址', type: 'text', autoComplete: 'street-address' },
    ],
  },
  {
    legend: '入园意向',
    fields: [
      { name: 'term', label: '计划入园时间', type: 'month', required: true },
      { name: 'classIntent', label: '意向班级', type: 'radio', required: true, options: ['托班', '小班', '中班', '大班'] },
      { name: 'visited', label: '是否已来园参观', type: 'radio', options: ['已参观', '还没有'] },
    ],
  },
]

export function ApplyPage() {
  return (
    <>
      <title>{titled('入园报名')}</title>
      <PageHeader
        eyebrow="入园报名"
        title="提交入园报名"
        description={
          <>
            提交后园所会审核并通知后续安排。还没来过园里，建议先
            <Link to={primaryCta.to} className="text-brand-800 underline underline-offset-2">
              预约参观
            </Link>
            。
          </>
        }
      />
      <Container className="max-w-3xl pb-16 md:pb-24">
        <SimpleForm
          formType="apply"
          groups={applyGroups}
          submitLabel="提交报名"
          successTitle="报名信息已收到"
          successText="园所会审核您提交的信息，并通过手机号通知面谈与体检安排。"
        />
      </Container>
    </>
  )
}

/* ---------- 联系我们 ---------- */
const messageGroups: FieldGroup[] = [
  {
    legend: '在线留言',
    fields: [
      { name: 'name', label: '您的称呼', type: 'text', required: true },
      { name: 'phone', label: '手机号', type: 'tel', required: true },
      { name: 'topic', label: '问题类型', type: 'select', options: ['招生入园', '参观预约', '收费', '课程与生活', '其他'] },
      { name: 'message', label: '留言内容', type: 'textarea', required: true },
    ],
  },
]

export function ContactPage() {
  const { phone, address } = useSiteValues()
  const rows = [
    { icon: MapPin, label: '地址', node: <>{site.city}{site.district} <Fact value={address || null} label="详细地址" /></> },
    {
      icon: Phone,
      label: '电话',
      node: phone ? <a href={`tel:${phone}`} className="text-brand-800 underline underline-offset-2">{phone}</a> : <Fact value={null} label="咨询电话" />,
    },
    { icon: EnvelopeSimple, label: '邮箱', node: <Fact value={site.email} label="邮箱" /> },
    { icon: Clock, label: '接待时间', node: <Fact value={site.receptionHours} label="接待时间" /> },
  ]
  return (
    <>
      <title>{titled('联系我们')}</title>
      <PageHeader eyebrow="联系我们" title="让我们找到适合孩子的入园方式" accent="入园方式" description="电话、地址和二维码都在这里，也可以在线留言。" />
      <Container className="grid gap-10 pb-12 lg:grid-cols-2">
        <Reveal className="flex flex-col gap-5" aria-labelledby="contact-form-title">
          <h2 id="contact-form-title" className="heading-6">告诉我们您想了解什么</h2>
          <p className="body-3 text-stone-700">留下称呼和联系方式，园所收到后会按实际情况跟进。回复时间待园所提供。</p>
          <SimpleForm formType="message" groups={messageGroups} submitLabel="提交留言" successTitle="留言已收到" successText="园所收到留言后将按实际安排联系您。" />
        </Reveal>
        <aside className="flex flex-col gap-6">
          <Reveal><dl className="flex flex-col gap-4 rounded-2xl bg-surface p-6 ring-1 ring-stone-200 ring-inset">
            {rows.map(({ icon: Icon, label, node }) => (
              <div key={label} className="flex items-start gap-3">
                <Icon size={22} weight="duotone" className="mt-0.5 shrink-0 text-brand-700" aria-hidden />
                <dt className="w-16 shrink-0 body-5 text-stone-600">{label}</dt>
                <dd className="body-3">{node}</dd>
              </div>
            ))}
          </dl></Reveal>
          <Reveal><QrGroup /></Reveal>
          <Reveal><PlaceholderMedia label="地图与交通指引（公交、地铁、停车）" ratio="aspect-[4/3]" /></Reveal>
        </aside>
      </Container>
      <section className="contact-next-section py-12 md:py-16" aria-labelledby="contact-next-title">
        <Container>
          <Reveal><h2 id="contact-next-title" className="heading-5">提交后会怎样</h2><p className="mt-3 max-w-[680px] body-3 text-stone-700">后续联系与办理安排以园所实际流程为准，具体信息待园所提供。</p></Reveal>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 appear-stagger">
            {[
              ['01', '收到留言', '提交后页面会显示处理状态。'],
              ['02', '查看需求', '具体受理安排待园所提供。'],
              ['03', '联系家长', '联系方式与时间待园所提供。'],
              ['04', '确认安排', '根据您咨询的事项沟通后续步骤。'],
            ].map(([number, title, text], index) => (
              <li key={number}><Reveal delay={200 + (index % 4) * 150}><article className="rounded-2xl bg-cream p-5">
                <span className="inline-flex size-10 items-center justify-center rounded-full bg-brand-50 text-brand-900">{number}</span>
                <h3 className="mt-4 title-1">{title}</h3>
                <p className="mt-2 body-6 text-stone-700">{text}</p>
                <CheckCircle size={22} weight="duotone" className="mt-4 text-brand-700" aria-hidden />
              </article></Reveal></li>
            ))}
          </ol>
        </Container>
      </section>
    </>
  )
}

/* ---------- 隐私政策 / 使用条款（正文待园所与法务确认） ---------- */
function LegalPage({ title, points }: { title: string; points: string[] }) {
  return (
    <>
      <title>{titled(title)}</title>
      <PageHeader eyebrow="说明" title={title} description="正式文本待园所确认后发布，以下为将要涵盖的内容。" />
      <Container className="max-w-3xl pb-16 md:pb-24">
        <Reveal><ul className="flex flex-col gap-3 rounded-2xl bg-cream p-6 ring-1 ring-stone-200 ring-inset">
          {points.map((p) => (
            <li key={p} className="body-3 text-stone-700">
              {p}
            </li>
          ))}
        </ul></Reveal>
      </Container>
    </>
  )
}

export const PrivacyPage = () => (
  <LegalPage
    title="隐私政策"
    points={[
      '收集哪些信息：预约、报名、留言表单中家长主动填写的信息。',
      '用途：仅用于联系家长、安排参观和办理入园。',
      '保存期限与删除方式：待园所确认。',
      '儿童信息与照片：涉及儿童的照片和信息，在取得家长授权后才会使用。',
      '联系方式：如需查询或删除个人信息，可通过联系我们页面的电话联系园所。',
    ]}
  />
)

export const TermsPage = () => (
  <LegalPage
    title="使用条款"
    points={[
      '网站内容以园所当年正式通知和招生简章为准。',
      '网站中的文字、图片版权归园所所有，转载需经同意。',
      '在线预约与报名不代表录取，录取结果以园所正式通知为准。',
    ]}
  />
)

/* ---------- 404 ---------- */
export function NotFoundPage() {
  return (
    <>
      <title>{titled('页面没有找到')}</title>
      <Container className="not-found-page"><Reveal className="not-found-content">
        <span className="not-found-sticker not-found-sticker-left">待园所提供<br />环境图</span>
        <span className="not-found-sticker not-found-sticker-right">回到熟悉的<br />地方看看</span>
        <h1 aria-label="404">4<span>0</span>4</h1>
        <h2>这个页面逃学了</h2>
        <p>我们找遍了每个角落，带你去一个真实存在的地方。</p>
        <div className="not-found-actions">
          <ButtonLink to="/">回到首页</ButtonLink>
          <ButtonLink to="/curriculum" variant="secondary">了解课程</ButtonLink>
        </div>
      </Reveal></Container>
    </>
  )
}
