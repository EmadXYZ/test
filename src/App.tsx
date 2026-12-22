import { Route, Routes } from 'react-router-dom'
import { SiteLayout } from './components/nav/SiteLayout'
import Home from './routes/Home'
import About from './routes/About'
import Portfolio from './routes/Portfolio'
import ProjectDetail from './routes/ProjectDetail'
import Services from './routes/Services'
import Contact from './routes/Contact'
import NotFound from './routes/NotFound'

export default function App() {
  return (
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
  )
}
