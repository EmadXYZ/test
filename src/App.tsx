import { useLayoutEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { SiteLayout } from './components/nav/SiteLayout'
import { scrollToInstant } from './lib/hooks'
import Home from './routes/Home'
import About from './routes/About'
import Portfolio from './routes/Portfolio'
import ProjectDetail from './routes/ProjectDetail'
import Services from './routes/Services'
import Contact from './routes/Contact'
import NotFound from './routes/NotFound'

/**
 * Resets the window scroll before the next page paints, so a route change never
 * flashes the previous page's scroll offset. Hash deep links are left alone.
 */
function ScrollManager() {
  const { pathname, hash } = useLocation()

  useLayoutEffect(() => {
    if (hash) return
    scrollToInstant(0)
  }, [pathname, hash])

  return null
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route element={<SiteLayout />}>
          <Route path="about" element={<About />} />
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="portfolio/:slug" element={<ProjectDetail />} />
          <Route path="services" element={<Services />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}
