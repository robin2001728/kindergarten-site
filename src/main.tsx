import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'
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
      { path: '/', element: <HomePage /> },
      { path: '/about', element: <AboutPage /> },
      { path: '/curriculum', element: <CurriculumPage /> },
      { path: '/curriculum/:slug', element: <CurriculumDetailPage /> },
      { path: '/teachers', element: <TeachersPage /> },
      { path: '/teachers/:slug', element: <TeacherDetailPage /> },
      { path: '/safety', element: <SafetyPage /> },
      { path: '/news', element: <NewsPage /> },
      { path: '/news/:slug', element: <NewsDetailPage /> },
      { path: '/admissions', element: <AdmissionsPage /> },
      { path: '/admissions/visit', element: <VisitPage /> },
      { path: '/admissions/apply', element: <ApplyPage /> },
      { path: '/contact', element: <ContactPage /> },
      { path: '/privacy', element: <PrivacyPage /> },
      { path: '/terms', element: <TermsPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
], { basename: import.meta.env.BASE_URL.replace(/\/$/, '') || '/' })

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <EditProvider><RouterProvider router={router} /></EditProvider>
  </StrictMode>,
)
