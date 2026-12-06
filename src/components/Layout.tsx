import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, ScrollRestoration, useLocation } from 'react-router'
import { ArrowRight, CalendarCheck, Phone } from '@phosphor-icons/react'
import { nav, primaryCta, site } from '../config/site'
import { ButtonLink, Container, Fact, QrCard, Reveal } from './ui'
import { cx } from '../lib/cls'
import { WaveDivider } from './WaveDivider'

function LogoMark() {
  return <span className="brand-mark" aria-hidden="true"><svg viewBox="0 0 40 40"><rect x="1" y="1" width="38" height="38" rx="10" fill="currentColor" /><path d="M12 20h16M20 12v16" stroke="white" strokeWidth="3" strokeLinecap="round" /></svg></span>
}

function Brand({ onClick }: { onClick?: () => void }) {
  return <Link to="/" onClick={onClick} className="brand-lockup" aria-label={`${site.name}首页`}><LogoMark /><span>{site.name}</span></Link>
}

function MenuToggle({ open, onClick }: { open: boolean; onClick: () => void }) {
  return <button type="button" onClick={onClick} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? '关闭菜单' : '打开菜单'} className={cx('menu-toggle', open && 'is-open')}><span /><span /></button>
}

function SiteNav() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(() => typeof window !== 'undefined' && window.scrollY > 120)
  const [openAt, setOpenAt] = useState<string | null>(null)
  const open = openAt === pathname
  const visibleNav = nav.filter((item) => ['/', '/about', '/curriculum', '/teachers', '/contact'].includes(item.to))

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 120)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpenAt(null)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open])

  const items = [...nav, { to: '/admissions/visit', label: primaryCta.label }]
  return <>
    <header className={cx('site-nav', scrolled && 'is-scrolled')}>
      <nav aria-label="主导航" className="nav-inner">
        <Brand />
        <ul className="desktop-nav">{visibleNav.map((item) => <li key={item.to}><NavLink to={item.to} end={item.to === '/'} className={({ isActive }) => cx('nav-link', isActive && 'is-active')}>{item.label}</NavLink></li>)}</ul>
        <div className="nav-actions"><ButtonLink to={primaryCta.to} className="nav-cta"><span className="mobile-cta-label">预约参观</span><span className="desktop-cta-label">{primaryCta.label}</span></ButtonLink><MenuToggle open={open} onClick={() => setOpenAt(open ? null : pathname)} /></div>
      </nav>
    </header>
    <div id="mobile-menu" aria-hidden={!open} inert={!open} className={cx('mobile-menu', open && 'is-open')}>
      <ul>{items.map((item) => <li key={item.to}><NavLink to={item.to} end={item.to === '/'} onClick={() => setOpenAt(null)}>{item.label}</NavLink></li>)}</ul>
    </div>
  </>
}

export function QrGroup({ className }: { className?: string }) {
  return <div className={cx('qr-group', className)}>
    <QrCard src={site.qr.officialAccount} title="园所公众号" note="关注公众号，获取园所最新动态和通知" />
    <QrCard src={site.qr.admissionsTeacher} title="招生咨询老师" note="扫码添加招生老师，一对一咨询" extra={<span className="qr-extra"><Fact value={site.qr.admissionsTeacherName} label="老师称呼" /><Fact value={site.qr.admissionsTeacherHours} label="咨询时间" /></span>} />
  </div>
}

function PhoneAction() {
  return site.phone ? <ButtonLink to={`tel:${site.phone}`} variant="secondary"><Phone size={18} aria-hidden />电话咨询</ButtonLink> : <span className="phone-placeholder"><Phone size={18} aria-hidden /><Fact value={null} label="咨询电话" /></span>
}

function CtaBand() {
  return <section className="global-cta"><Container className="global-cta-inner">
    <Reveal className="global-cta-copy"><span className="eyebrow eyebrow-orange">欢迎来园了解</span><h2>带孩子来园里 <em className="accent-word">走一走</em></h2><p>看看教室、操场和餐厅，和老师当面聊聊。提交预约后，招生老师会与您确认时间。</p><p className="cta-fact">招生安排：<Fact value={null} label="招生状态与报名截止时间" /></p><div className="cta-buttons"><ButtonLink to={primaryCta.to}><CalendarCheck size={18} aria-hidden />{primaryCta.label}</ButtonLink><PhoneAction /></div></Reveal>
    <Reveal><QrGroup className="global-cta-qrs" /></Reveal>
  </Container></section>
}

function SiteFooter() {
  const year = new Date().getFullYear()
  return <footer className="site-footer">
    <WaveDivider topColor="#F4F0E5" bottomColor="#14261D" className="footer-wave" />
    <Container className="footer-main">
      <Reveal className="footer-brand-column"><Brand /><dl><div><dt>地址</dt><dd>{site.city}{site.district} <Fact value={site.address} label="详细地址" /></dd></div><div><dt>电话</dt><dd>{site.phone ? <a href={`tel:${site.phone}`}>{site.phone}</a> : <Fact value={null} label="咨询电话" />}</dd></div><div><dt>邮箱</dt><dd><Fact value={site.email} label="邮箱" /></dd></div><div><dt>接待时间</dt><dd><Fact value={site.receptionHours} label="接待时间" /></dd></div></dl></Reveal>
      <Reveal><nav className="footer-links" aria-label="页脚导航"><h2>Pages</h2><ul>{nav.map((item) => <li key={item.to}><Link to={item.to}>{item.label}</Link></li>)}<li><Link to="/admissions/visit">预约参观</Link></li><li><Link to="/admissions/apply">入园报名</Link></li></ul></nav></Reveal>
      <Reveal className="footer-follow"><h2>关注园所，获取最新动态</h2><p>公众号与招生咨询二维码</p><QrGroup className="footer-qrs" /><ButtonLink to={primaryCta.to}>{primaryCta.label} <ArrowRight size={17} aria-hidden /></ButtonLink></Reveal>
    </Container>
    <Container className="footer-legal"><p>© {year} {site.name}</p><div className="footer-social" aria-label="社交媒体链接待园所提供"><span>•</span><span>•</span><span>•</span></div><div className="footer-legal-links"><Link to="/terms">使用条款</Link><Link to="/privacy">隐私政策</Link><span>{site.icp ?? 'ICP 备案号待园所提供'}</span></div></Container>
    <div className="footer-bottom-wave" aria-hidden />
  </footer>
}

function MobileActionBar() {
  return <div className="mobile-action-bar"><PhoneAction /><ButtonLink to={primaryCta.to}>{primaryCta.label}</ButtonLink></div>
}

export function Layout() {
  const { pathname } = useLocation()
  return <>
    <a href="#main" className="skip-link">跳到主要内容</a>
    <SiteNav />
    <main id="main" tabIndex={-1}><Outlet /></main>
    {pathname !== '/' && <CtaBand />}
    <SiteFooter />
    <MobileActionBar />
    <ScrollRestoration />
  </>
}
