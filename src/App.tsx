import { lazy, Suspense, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Layout from './components/Layout'
import PageTransition from './components/PageTransition'
import { usePageMeta } from './hooks/usePageMeta'

// Code splitting — each page loads as a separate chunk
const Home      = lazy(() => import('./pages/Home'))
const OurTeam   = lazy(() => import('./pages/OurTeam'))
const Projects  = lazy(() => import('./pages/Projects'))
const Documents = lazy(() => import('./pages/Documents'))
const NotFound  = lazy(() => import('./pages/NotFound'))
const Admin        = lazy(() => import('./pages/Admin'))
const Partnerships = lazy(() => import('./pages/Partnerships'))

function PageLoader() {
  return (
    <div className="page-loader" aria-label="Loading page" role="status">
      <div className="page-loader-bar" />
    </div>
  )
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

function AppMeta() {
  usePageMeta()
  return null
}


export default function App() {
  return (
    <Layout>
      <ScrollToTop />
      <AppMeta />
      <Suspense fallback={<PageLoader />}>
        <PageTransition>
          <Routes>
            <Route path="/"          element={<Home />} />
            <Route path="/projects"  element={<Projects />} />
            <Route path="/documents" element={<Documents />} />
            <Route path="/our-team"      element={<OurTeam />} />
            <Route path="/partnerships" element={<Partnerships />} />
            <Route path="/admin"     element={<Admin />} />
            <Route path="*"          element={<NotFound />} />
          </Routes>
        </PageTransition>
      </Suspense>
    </Layout>
  )
}
