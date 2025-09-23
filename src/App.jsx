import { Routes, Route } from 'react-router-dom'
import { ROUTES } from './utils/routes'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home/Home'
import About from './pages/About/About/About'
import Services from './pages/Services'
import VATraining from './pages/About/VATraining/VATraining'
import Blogs from './pages/About/Blogs/Blogs'
import GetSupport from './pages/GetSupport/GetSupport'
import SuccessStories from './pages/SuccessStories/SuccessStories'
import ClientReviews from './pages/ClientReviews'
import BookStrategyCall from './pages/BookStrategyCall'
import WorkWithUs from './pages/WorkWithUs/WorkWithUs'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsAndConditions from './pages/TermsAndConditions'
import TempoTech from './pages/TempoTech/TempoTech'
import NotFound from './pages/NotFound'

// Get Support subsections
import Construction from './pages/GetSupport/Construction'
import HealthWellness from './pages/GetSupport/HealthWellness'
import Administration from './pages/GetSupport/Administration'
import Marketing from './pages/GetSupport/Marketing'
import FreeResources from './pages/GetSupport/FreeResources'

// About subsections
import WhoWeAre from './pages/About/WhoWeAre'
import ImpactAbout from './pages/About/Impact'
import ContactAbout from './pages/About/Contact'
import JoinOurTeamAbout from './pages/About/JoinOurTeam'

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path={ROUTES.HOME} element={<Home />} />
          
          {/* Main About section */}
          <Route path={ROUTES.ABOUT} element={<About />} />
          
          {/* About subsections */}
          <Route path={ROUTES.WHO_WE_ARE} element={<WhoWeAre />} />
          <Route path={ROUTES.IMPACT} element={<ImpactAbout />} />
          <Route path={ROUTES.CONTACT_ABOUT} element={<ContactAbout />} />
          <Route path={ROUTES.JOIN_OUR_TEAM} element={<JoinOurTeamAbout />} />
          
          {/* Main Get Support section */}
          <Route path={ROUTES.SUPPORT} element={<GetSupport />} />
          
          {/* Get Support subsections */}
          <Route path={ROUTES.CONSTRUCTION} element={<Construction />} />
          <Route path={ROUTES.HEALTH_WELLNESS} element={<HealthWellness />} />
          <Route path={ROUTES.ADMINISTRATION} element={<Administration />} />
          <Route path={ROUTES.MARKETING} element={<Marketing />} />
          <Route path={ROUTES.FREE_RESOURCES} element={<FreeResources />} />
          
          {/* Standalone pages */}
          <Route path={ROUTES.TEMPO_TECH} element={<TempoTech />} />
          <Route path={ROUTES.SUCCESS_STORIES} element={<SuccessStories />} />
          
          {/* Legacy routes for backward compatibility */}
          <Route path={ROUTES.SERVICES} element={<Services />} />
          <Route path={ROUTES.CONTACT} element={<ContactAbout />} />
          <Route path={ROUTES.CAREER} element={<JoinOurTeamAbout />} />
          <Route path={ROUTES.VA_TRAINING} element={<VATraining />} />
          <Route path={ROUTES.BLOGS} element={<Blogs />} />
          <Route path={ROUTES.CLIENT_REVIEWS} element={<ClientReviews />} />
          <Route path={ROUTES.STRATEGY_CALL} element={<BookStrategyCall />} />
          <Route path={ROUTES.WORK_WITH_US} element={<WorkWithUs />} />
          <Route path={ROUTES.PRIVACY_POLICY} element={<PrivacyPolicy />} />
          <Route path={ROUTES.TERMS_CONDITIONS} element={<TermsAndConditions />} />
          
          {/* 404 Page - must be last */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
