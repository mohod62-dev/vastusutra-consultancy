import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { MotionConfig } from 'motion/react'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'
import { ExpertsPage } from './pages/ExpertsPage'
import { ExpertDetailPage } from './pages/ExpertDetailPage'
import { ServicesPage } from './pages/ServicesPage'
import { ApproachPage } from './pages/ApproachPage'
import { GlobalVastuPage } from './pages/GlobalVastuPage'
import { ProjectsPage } from './pages/ProjectsPage'
import { KnowledgeCentrePage } from './pages/KnowledgeCentrePage'
import { ArticleDetailPage } from './pages/ArticleDetailPage'
import { ContactPage } from './pages/ContactPage'
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage'
import { TermsPage } from './pages/TermsPage'

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/experts" element={<ExpertsPage />} />
          <Route path="/experts/:slug" element={<ExpertDetailPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/approach" element={<ApproachPage />} />
          <Route path="/global-vastu" element={<GlobalVastuPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/knowledge-centre" element={<KnowledgeCentrePage />} />
          <Route path="/knowledge-centre/:slug" element={<ArticleDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  )
}

export default App
