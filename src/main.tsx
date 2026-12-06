import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'
import './builder-registry'
import { BuilderWrapper } from './components/BuilderWrapper'
import './index.css'
import { Layout } from './components/Layout'
import { HomePage } from './pages/Home'
import { AdminPage } from './pages/Admin'
import { EditProvider } from './contexts/EditContext'
import {
  AboutPage,
  AdmissionsPage,
  ApplyPage,
  ContactPage,
  CurriculumDetailPage,
  CurriculumPage,
  NewsDetailPage,
  NewsPage,
  NotFoundPage,
  PrivacyPage,
  SafetyPage,
  TeachersPage,
  TeacherDetailPage,
  TermsPage,
  VisitPage,
} from './pages/Pages'

const router = createBrowserRouter([
  { path: '/admin', element: <AdminPage /> },
  {
    element: <Layout />,
    children: [
      { path: '/', element: <BuilderWrapper><HomePage /></BuilderWrapper> },
      { path: '/about', element: <BuilderWrapper><AboutPage /></BuilderWrapper> },
      { path: '/curriculum', element: <BuilderWrapper><CurriculumPage /></BuilderWrapper> },
      { path: '/curriculum/:slug', element: <BuilderWrapper><CurriculumDetailPage /></BuilderWrapper> },
      { path: '/teachers', element: <BuilderWrapper><TeachersPage /></BuilderWrapper> },
      { path: '/teachers/:slug', element: <BuilderWrapper><TeacherDetailPage /></BuilderWrapper> },
      { path: '/safety', element: <BuilderWrapper><SafetyPage /></BuilderWrapper> },
      { path: '/news', element: <BuilderWrapper><NewsPage /></BuilderWrapper> },
      { path: '/news/:slug', element: <BuilderWrapper><NewsDetailPage /></BuilderWrapper> },
      { path: '/admissions', element: <BuilderWrapper><AdmissionsPage /></BuilderWrapper> },
      { path: '/admissions/visit', element: <BuilderWrapper><VisitPage /></BuilderWrapper> },
      { path: '/admissions/apply', element: <BuilderWrapper><ApplyPage /></BuilderWrapper> },
      { path: '/contact', element: <BuilderWrapper><ContactPage /></BuilderWrapper> },
      { path: '/privacy', element: <BuilderWrapper><PrivacyPage /></BuilderWrapper> },
      { path: '/terms', element: <BuilderWrapper><TermsPage /></BuilderWrapper> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
], { basename: import.meta.env.BASE_URL.replace(/\/$/, '') || '/' })

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <EditProvider><RouterProvider router={router} /></EditProvider>
  </StrictMode>,
)
