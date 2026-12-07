import type { ReactNode } from 'react'
import {
  ArrowRight,
  BookOpenText,
  CalendarCheck,
  CheckCircle,
  Palette,
  Plant,
  ShieldCheck,
  UsersFour,
} from '@phosphor-icons/react'
import { Link } from 'react-router'
import { primaryCta } from '../config/site'
import { ButtonLink, Container, Placeholder } from '../components/ui'
import { WaveDivider } from '../components/WaveDivider'
import { useAppear } from '../hooks/useAppear'
import { EditableText } from '../components/EditableText'
import { EditablePhoto } from '../components/EditablePhoto'
import { useSiteValues } from '../contexts/EditContext'
import { CourseCard3D } from '../components/CourseCard3D'
import { GalleryStack } from '../components/GalleryStack'
import { CardStack } from '../components/CardStack'

function Appear({ children, className = '', delay = 0, stagger = false }: { children: ReactNode; className?: string; delay?: number; stagger?: boolean }) {
  const ref = useAppear<HTMLDivElement>(delay)
  return <div ref={ref} className={`appear${stagger ? ' appear-stagger' : ''} ${className}`}>{children}</div>
}

function Eyebrow({ children, tone = 'pink' }: { children: ReactNode; tone?: 'pink' | 'green' | 'blue' | 'orange' | 'white' }) {
  return <span className={`eyebrow eyebrow-${tone}`}>{children}</span>
}

function SectionTitle({ eyebrow, title, description, action, tone = 'pink' }: { eyebrow: string; title: ReactNode; description?: string; action?: ReactNode; tone?: 'pink' | 'green' | 'blue' | 'orange' }) {
  return (
    <div className="section-title-row">
      <div className="section-title-copy">
        <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
        <h2 className="display-title">{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {action}
    </div>
  )
}

function PhotoPlaceholder({ label, className = '' }: { label: string; className?: string }) {
  return <div role="img" aria-label={`${label}，待园所提供`} className={`photo-placeholder ${className}`}><span className="photo-placeholder-icon" aria-hidden>✳</span><span>{label}</span><small>待园所提供 · 环境照片</small></div>
}

export function HeroSection({
  title = '给孩子一个每天都想去的幼儿园',
  subtitle = '来园里走一走，看看教室、操场和老师们怎样陪孩子度过一天。',
  photoMain = '',
  photoLeft = '',
  photoRight = '',
}: {
  title?: string
  subtitle?: string
  photoMain?: string
  photoLeft?: string
  photoRight?: string
} = {}) {
  const formatHeroTitle = (value: string) => {
    const tail = '幼儿园'
    const end = value.endsWith(tail) ? value.length - tail.length : -1
    if (end < 0) return value
    const firstBreak = Math.min(8, end)
    return <>{value.slice(0, firstBreak)}<br className="hero-mobile-break" />{value.slice(firstBreak, end)}<br /><em className="accent-word">{tail}</em></>
  }
  return (
    <section className="home-hero" aria-labelledby="hero-title">
      <Container className="hero-content">
        <Appear className="hero-copy">
          <EditableText id="hero.title" htmlId="hero-title" fallback={title} as="h1" className="hero-title" format={formatHeroTitle} />
          <EditableText id="hero.subtitle" fallback={subtitle} as="p" className="hero-subtitle" />
          <div className="hero-actions">
            <ButtonLink to={primaryCta.to}><CalendarCheck size={18} weight="bold" aria-hidden />{primaryCta.label}</ButtonLink>
            <ButtonLink to="/curriculum" variant="secondary">了解课程</ButtonLink>
          </div>
        </Appear>
        <Appear delay={0.2} className="hero-frames">
          <EditablePhoto id="hero.photo.left" className="hero-frame hero-frame-small hero-frame-left" fallback={photoLeft ? <img src={photoLeft} alt="园所环境一角" className="hero-frame hero-frame-small hero-frame-left" /> : <PhotoPlaceholder label="园所环境一角" className="hero-frame hero-frame-small hero-frame-left" />} />
          <EditablePhoto id="hero.photo.main" className="hero-frame hero-frame-main" fallback={photoMain ? <img src={photoMain} alt="孩子日常活动环境" className="hero-frame hero-frame-main" /> : <PhotoPlaceholder label="孩子日常活动环境" className="hero-frame hero-frame-main" />} />
          <EditablePhoto id="hero.photo.right" className="hero-frame hero-frame-small hero-frame-right" fallback={photoRight ? <img src={photoRight} alt="户外活动空间" className="hero-frame hero-frame-small hero-frame-right" /> : <PhotoPlaceholder label="户外活动空间" className="hero-frame hero-frame-small hero-frame-right" />} />
        </Appear>
      </Container>
      <WaveDivider topColor="#F4F0E5" bottomColor="#F4F0E5" className="hero-wave" />
    </section>
  )
}

const courses = [
  { icon: ShieldCheck, title: '健康与体能', text: '身体动作、生活习惯与安全意识。', color: 'blue', linkTo: '/curriculum' },
  { icon: BookOpenText, title: '语言与社会', text: '倾听表达、阅读故事、交朋友并学习关心他人。', color: 'green', linkTo: '/curriculum' },
  { icon: Plant, title: '科学与探索', text: '观察、提问，在动手中发现身边的规律。', color: 'pink', linkTo: '/curriculum' },
  { icon: Palette, title: '艺术与创造', text: '通过绘画、音乐和表演表达感受；特色课程待园所提供。', color: 'orange', linkTo: '/curriculum' },
]
const courseAccentColors: Record<string, string> = { blue: '#C9E0F2', green: '#D6E59A', pink: '#F6D7E8', orange: '#F9D8C0' }

export function CoursesSection({ heading = '探索 课程', healthDescription = courses[0].text, languageDescription = courses[1].text, scienceDescription = courses[2].text, artDescription = courses[3].text }: { heading?: string; healthDescription?: string; languageDescription?: string; scienceDescription?: string; artDescription?: string } = {}) {
  const courseDescriptions: Record<string, string> = { '健康与体能': healthDescription, '语言与社会': languageDescription, '科学与探索': scienceDescription, '艺术与创造': artDescription }
  const courseContentIds: Record<string, string> = {
    '健康与体能': 'courses.health.text',
    '语言与社会': 'courses.language.text',
    '科学与探索': 'courses.science.text',
    '艺术与创造': 'courses.art.text',
  }
  return (
    <section className="home-section section-cream" aria-labelledby="courses-title">
      <Container>
        <Appear><SectionTitle eyebrow="课程领域" tone="green" title={heading === '探索 课程' ? <>探索 <em className="accent-word">课程</em></> : heading} action={<ButtonLink to="/curriculum" variant="primary" className="section-action">全部课程 <ArrowRight size={18} aria-hidden /></ButtonLink>} /></Appear>
        <Appear stagger className="course-grid">
          {courses.map(({ icon: Icon, title, text, color }) => <CourseCard3D
            key={title}
            icon={<Icon size={28} weight="duotone" aria-hidden />}
            title={title}
            description={<EditableText id={courseContentIds[title]} fallback={courseDescriptions[title] ?? text} as="p" />}
            image={<PhotoPlaceholder label={`${title}活动环境`} className="course-image" />}
            link={<Link to="/curriculum" aria-label={`了解${title}`} className="round-arrow"><ArrowRight size={20} aria-hidden /></Link>}
            colorClass={`card-${color}`}
            accentColor={courseAccentColors[color]}
          />)}
        </Appear>
      </Container>
      <WaveDivider topColor="#F4F0E5" bottomColor="#F4F0E5" />
    </section>
  )
}

const results = [
  ['招生年龄、班级数与班额', '招生年龄范围与班级规模'],
  ['师生比例与园区面积', '师资配置与园区数据'],
  ['家长评价与评分', '家长真实反馈'],
]

export function BeliefSection({ heading = '通过用心陪伴，为每个孩子建立成长自信', photo = '' }: { heading?: string; photo?: string } = {}) {
  const formatBeliefHeading = (value: string) => {
    const tail = '成长自信'
    const end = value.endsWith(tail) ? value.length - tail.length : -1
    if (end < 0) return value
    return <>{value.slice(0, end)}<br /><em className="accent-word">{tail}</em></>
  }
  return (
    <section className="home-section belief-section" aria-labelledby="belief-title">
      <Container>
        <Appear className="belief-intro">
          <Eyebrow tone="orange">办园理念</Eyebrow>
          <EditableText id="belief.heading" htmlId="belief-title" fallback={heading} as="h2" className="belief-heading" format={formatBeliefHeading} />
          <ButtonLink to="/about" variant="secondary">我们的故事 <ArrowRight size={18} aria-hidden /></ButtonLink>
        </Appear>
        <div className="belief-layout">
          <Appear className="belief-card">
            <p className="belief-card-eyebrow"><span>•</span> 家长信赖，成长有据</p>
            <div className="belief-stat-list">
              {results.map(([metric, label]) => <div className="belief-stat" key={label}><strong><Placeholder label={metric} /></strong><span>{label}</span></div>)}
            </div>
          </Appear>
          <Appear delay={0.2}>{photo ? <img src={photo} alt="园所空间与日常环境" className="belief-photo" /> : <GalleryStack placeholderLabels={['园所空间一角', '园所日常环境', '户外活动空间', '特色活动现场']} className="belief-photo" />}</Appear>
        </div>
      </Container>
      <WaveDivider topColor="#F4F0E5" bottomColor="#F4F0E5" />
    </section>
  )
}

const steps = [
  { title: '预约参观', text: '提交预约信息，招生老师会与您确认来园时间。', color: 'blue' },
  { title: '面谈了解', text: '与老师交流孩子情况和家长关心的问题，具体安排待园所提供。', color: 'green' },
  { title: '报名入园', text: '报名材料、审核及入园适应流程以当年招生通知为准。', color: 'pink' },
]
const features = ['日常陪伴', '小组互动', '家园沟通', '户外探索']

export function ProcessSection({ heading = '我们 怎么做', description = '从第一次来园了解，到熟悉环境开启新生活，具体流程以园所当年招生安排为准。', photo = '' }: { heading?: string; description?: string; photo?: string } = {}) {
  return (
    <section className="home-section process-section" aria-labelledby="process-title">
      <Container>
        <div className="process-layout">
          <Appear className="process-intro">
            <Eyebrow tone="pink">入园流程</Eyebrow>
            <h2 id="process-title" className="display-title">{heading === '我们 怎么做' ? <>我们 <em className="accent-word">怎么做</em></> : heading}</h2>
            <p>{description}</p>
            {photo ? <img src={photo} alt="家长参观园所环境" className="process-photo" /> : <CardStack placeholderLabels={['参观园所环境', '家长交流现场', '教室环境展示', '户外活动空间']} ratio="4 / 3" offset={4} className="process-photo" />}
          </Appear>
          <Appear stagger className="step-list">
            {steps.map((step, index) => <article className="step-card" key={step.title}>
              <span className={`step-badge badge-${step.color}`}>0{index + 1}</span>
              <div><h3>{step.title}</h3><p>{step.text}</p></div>
              <ArrowRight size={20} className="step-arrow" aria-hidden />
            </article>)}
          </Appear>
        </div>
        <Appear className="feature-strip appear-stagger">
          {features.map((feature) => <div key={feature}><CheckCircle size={20} weight="fill" aria-hidden /><span>{feature}</span><small>具体做法待园所提供</small></div>)}
        </Appear>
      </Container>
    </section>
  )
}

const teachers = ['园长 / 管理团队', '主班教师', '配班教师', '保育教师']
const teacherColors = ['mentor-primary', 'card-green', 'card-pink', 'card-orange']

export function TeachersSection({ heading = '认识我们的老师们', description = '教师姓名、岗位、资质与介绍待园所提供；照片在取得本人授权后展示。', photo = '' }: { heading?: string; description?: string; photo?: string } = {}) {
  return (
    <section className="home-section mentors-section builder-section-root" aria-labelledby="teachers-title">
      <Container>
        <Appear className="center-heading"><Eyebrow tone="orange">师资团队</Eyebrow><h2 id="teachers-title" className="display-title">{heading === '认识我们的老师们' ? <>认识我们的 <em className="accent-word">老师们</em></> : heading}</h2><p>{description}</p></Appear>
        <Appear stagger className="mentor-grid">
          {teachers.map((role, index) => <article key={role} className={`mentor-card ${teacherColors[index]}`}>
            {photo && index === 0 ? <img src={photo} alt={`${role}照片`} className="mentor-photo" /> : <PhotoPlaceholder label={`${role}照片`} className="mentor-photo" />}
            <h3><Placeholder label={`${role}姓名`} /></h3>
            <p><Placeholder label={`${role}岗位与一句话介绍`} /></p>
            {index === 0 && <Link to="/teachers" className="mentor-link">了解详情 <ArrowRight size={16} aria-hidden /></Link>}
          </article>)}
        </Appear>
        <p className="mentor-more"><Link to="/teachers">了解师资团队 <ArrowRight size={18} aria-hidden /></Link></p>
      </Container>
      <WaveDivider topColor="#F4F0E5" bottomColor="#F4F0E5" />
    </section>
  )
}

const classes = [
  ['托班', 'blue', '托班开设情况、年龄范围与培养重点待园所提供。'],
  ['小班', 'green', '小班年龄范围、班额与课程安排待园所提供。'],
  ['中班', 'pink', '中班年龄范围、班额与课程安排待园所提供。'],
  ['大班', 'orange', '大班年龄范围、班额与课程安排待园所提供。'],
]

export function ClassSection({ heading = '从孩子现在所在出发', description = '每个年龄阶段都有不同的生活与学习需要。招生年龄、班级设置和培养重点待园所提供。' }: { heading?: string; description?: string } = {}) {
  return (
    <section className="home-section class-section builder-section-root" aria-labelledby="class-title">
      <Container>
        <div className="class-heading">
          <div><Eyebrow tone="green">年龄班</Eyebrow><h2 id="class-title" className="display-title">{heading === '从孩子现在所在出发' ? <>从孩子 <em className="accent-word">现在</em><br /><em className="accent-word">所在</em> 出发</> : heading}</h2></div>
          <p>{description}</p>
        </div>
        <Appear stagger className="class-grid">
          {classes.map(([name, color, text]) => <Link to="/curriculum#classes" className="class-card" key={name}>
            <span className={`class-icon card-${color}`}><UsersFour size={24} weight="duotone" aria-hidden /></span>
            <span><strong>{name}</strong><small>{text}</small></span><span className="class-arrow"><ArrowRight size={18} aria-hidden /></span>
          </Link>)}
        </Appear>
      </Container>
      <WaveDivider topColor="#F4F0E5" bottomColor="#F4F0E5" />
    </section>
  )
}

export function LifeSection({ heading = '在适合孩子 成长的地方', description = '在游戏、生活与户外活动中探索。每日安排与环境照片待园所提供。', photo = '' }: { heading?: string; description?: string; photo?: string } = {}) {
  const moments = ['晨间活动', '区域探究', '户外运动', '午餐与午休']
  return (
    <section className="home-section life-section builder-section-root" aria-labelledby="life-title">
      <Container className="life-layout">
        <Appear>{photo ? <img src={photo} alt="园内生活与活动环境" className="life-photo" /> : <CardStack placeholderLabels={['晨间活动', '区域探究', '户外运动', '午餐与午休']} ratio="4 / 3" offset={4} className="life-photo" />}</Appear>
        <Appear className="life-copy life-action-container">
          <Eyebrow tone="pink">园内生活</Eyebrow>
          <h2 id="life-title" className="display-title">{heading === '在适合孩子 成长的地方' ? <>在适合孩子 <em className="accent-word">成长的地方</em></> : heading}</h2>
          <p>{description}</p>
          <div className="life-tags">{moments.map((moment) => <span key={moment}>{moment}</span>)}</div>
          <ButtonLink to="/curriculum#day">查看一日作息 <ArrowRight size={18} aria-hidden /></ButtonLink>
        </Appear>
      </Container>
      <WaveDivider topColor="#F4F0E5" bottomColor="#F4F0E5" />
    </section>
  )
}

export function ReviewsSection({ heading = '家长们 怎么说', description = '评价内容将在取得家长同意并收到真实反馈后发布。' }: { heading?: string; description?: string } = {}) {
  return (
    <section className="home-section reviews-section builder-section-root" aria-labelledby="reviews-title">
      <Container>
        <Appear className="center-heading"><Eyebrow tone="blue">家长评价</Eyebrow><h2 id="reviews-title" className="display-title">{heading === '家长们 怎么说' ? <>家长们 <em className="accent-word">怎么说</em></> : heading}</h2><p>{description}</p></Appear>
        <Appear stagger className="review-grid">
          {['blue', 'pink', 'orange'].map((color) => <article className={`review-card card-${color}`} key={color}>
            <span className="review-stars" aria-label="评分待园所提供">★★★★★</span>
            <blockquote><Placeholder label="家长真实评价内容" /></blockquote>
            <div className="review-author"><span className="review-avatar"><UsersFour size={21} aria-hidden /></span><span><strong><Placeholder label="家长称呼" /></strong><small>班级与评价信息待园所提供</small></span></div>
            <span className="review-mark" aria-hidden>“</span>
          </article>)}
        </Appear>
        <p className="review-score">★★★★★ <Placeholder label="家长评分与评价数量" /></p>
      </Container>
      <WaveDivider topColor="#F4F0E5" bottomColor="#F4F0E5" />
    </section>
  )
}

const faqItems = [
  { question: '园所招收多大年龄的孩子？', answer: '招生年龄范围与班级设置待园所提供。' },
  { question: '怎样预约参观？', answer: '可在线提交预约，具体时间由老师与您确认。' },
  { question: '报名需要准备哪些资料？', answer: '报名资料清单待园所提供。' },
  { question: '如何咨询课程和招生安排？', answer: '可通过电话、在线留言或二维码联系园所。' },
]

export function FaqSection({ heading = '家长关心的问题', description = '更多信息可以在参观时向老师了解。', items = faqItems }: { heading?: string; description?: string; items?: { question: string; answer: string }[] } = {}) {
  return <section className="home-section faq-section builder-section-root" aria-labelledby="faq-title"><Container className="faq-layout">
    <Appear><Eyebrow tone="orange">常见问题</Eyebrow><h2 id="faq-title" className="display-title">{heading === '家长关心的问题' ? <>家长关心的 <em className="accent-word">问题</em></> : heading}</h2><p>{description}</p><Link to="/contact" className="text-link">联系园所 <ArrowRight size={18} aria-hidden /></Link></Appear>
    <Appear stagger className="faq-list">{items.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</Appear>
    </Container></section>
}

export function AdmissionsSection({ heading = '带孩子来园 看一看', description = '预约来园参观，看看教室和活动空间，与老师当面交流。', ageRange = '招生年龄范围', classInfo = '班级名额', admissionsDate = '报名时间' }: { heading?: string; description?: string; ageRange?: string; classInfo?: string; admissionsDate?: string } = {}) {
  return <section className="home-section admissions-cta builder-section-root" aria-labelledby="admissions-title">
    <div className="cta-color-field" aria-hidden><span /><span /><span /></div>
    <Container className="cta-content"><Appear>
      <Eyebrow tone="white">招生入园 · 具体安排待园所提供</Eyebrow>
      <h2 id="admissions-title">{heading === '带孩子来园 看一看' ? <>带孩子来园 <em className="accent-word">看一看</em></> : heading}</h2>
      <p>{description}</p>
      <div className="cta-fact-chips">{[ageRange, classInfo, admissionsDate].map((label) => <span key={label}>{label}<Placeholder label={label} /></span>)}</div>
      <div className="hero-actions"><ButtonLink to={primaryCta.to}>{primaryCta.label}</ButtonLink><ButtonLink to="/admissions/apply" variant="secondary" className="cta-secondary">在线报名</ButtonLink></div>
    </Appear></Container>
    <WaveDivider topColor="#14261D" bottomColor="#14261D" className="cta-wave" />
  </section>
}

export function HomePage() {
  const { name } = useSiteValues()
  return <>
    <title>{`${name}｜长沙岳麓区幼儿园`}</title>
    <HeroSection />
    <CoursesSection />
    <BeliefSection />
    <ProcessSection />
    <TeachersSection />
    <ClassSection />
    <LifeSection />
    <ReviewsSection />
    <FaqSection />
    <AdmissionsSection />
  </>
}
