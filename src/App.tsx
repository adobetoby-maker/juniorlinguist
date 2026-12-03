import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Pricing from './pages/Pricing'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import FreeDownloads from './pages/FreeDownloads'
import Login from './pages/Login'
import SubscribeSuccess from './pages/SubscribeSuccess'
import SplashLoader from './components/learn/SplashLoader'
import UpdateBanner from './components/UpdateBanner'
import { GoogleAnalytics } from './components/GoogleAnalytics'
import { SubscriptionProvider } from './state/subscription-state'
import { SubscriptionGate } from './components/SubscriptionGate'

const AdventureLibrary = lazy(() => import('./features/adventures/AdventurePages').then(m => ({ default: m.AdventureLibrary })))
const AdventureOverview = lazy(() => import('./features/adventures/AdventurePages').then(m => ({ default: m.AdventureOverview })))
const AdventureLessonPage = lazy(() => import('./features/adventures/AdventurePages').then(m => ({ default: m.AdventureLessonPage })))

const SnapshotPage      = lazy(() => import('./pages/SnapshotPage'))
const OnboardingFlow    = lazy(() => import('./pages/OnboardingFlow'))
const ModulePicker      = lazy(() => import('./pages/learn/ModulePicker'))
const ModuleHub         = lazy(() => import('./pages/learn/ModuleHub'))
const GamesHub          = lazy(() => import('./pages/learn/GamesHub'))
const FlashcardGame     = lazy(() => import('./pages/learn/FlashcardGame'))
const WordMatchGame     = lazy(() => import('./pages/learn/WordMatchGame'))
const QuizGame          = lazy(() => import('./pages/learn/QuizGame'))
const TutorChat         = lazy(() => import('./pages/learn/TutorChat'))
const KidsReader        = lazy(() => import('./pages/learn/KidsReader'))
const SpeakLearn        = lazy(() => import('./pages/learn/SpeakLearn'))
const ListeningDrill    = lazy(() => import('./pages/learn/ListeningDrill'))
const SentenceBuild     = lazy(() => import('./pages/learn/SentenceBuild'))
const MemoryGame        = lazy(() => import('./pages/learn/MemoryGame'))
const DailyStory        = lazy(() => import('./pages/learn/DailyStory'))
const VocabIntelligence = lazy(() => import('./pages/learn/VocabIntelligence'))
const Dashboard         = lazy(() => import('./pages/learn/Dashboard'))
const PenPal            = lazy(() => import('./pages/learn/PenPal'))
const CognateBooster        = lazy(() => import('./pages/learn/CognateBooster'))
const PronunciationCoach    = lazy(() => import('./pages/learn/PronunciationCoach'))

export default function App() {
  return (
    <SubscriptionProvider>
      <GoogleAnalytics />
      <UpdateBanner />
      <Routes>
        {/* /learn/* — gated game app, no marketing nav/footer */}
        <Route
          path="/learn/*"
          element={
            <Suspense fallback={<SplashLoader />}>
              <SubscriptionGate>
                <Routes>
                  <Route index element={<ModulePicker />} />
                  <Route path="series" element={<AdventureLibrary />} />
                  <Route path="series/:seriesId" element={<AdventureOverview />} />
                  <Route path="series/:seriesId/:lessonNumber" element={<AdventureLessonPage />} />
                  <Route path="dashboard" element={<Dashboard />} />
                  <Route path=":moduleId/vocab" element={<VocabIntelligence />} />
                  <Route path=":moduleId" element={<ModuleHub />} />
                  <Route path=":moduleId/games" element={<GamesHub />} />
                  <Route path=":moduleId/flashcards" element={<FlashcardGame />} />
                  <Route path=":moduleId/match" element={<WordMatchGame />} />
                  <Route path=":moduleId/quiz" element={<QuizGame />} />
                  <Route path=":moduleId/tutor" element={<TutorChat />} />
                  <Route path=":moduleId/reader" element={<KidsReader />} />
                  <Route path=":moduleId/speak" element={<SpeakLearn />} />
                  <Route path=":moduleId/listening" element={<ListeningDrill />} />
                  <Route path=":moduleId/sentence-build" element={<SentenceBuild />} />
                  <Route path=":moduleId/memory" element={<MemoryGame />} />
                  <Route path=":moduleId/daily-story" element={<DailyStory />} />
                  <Route path=":moduleId/penpal" element={<PenPal />} />
                  <Route path=":moduleId/cognates" element={<CognateBooster />} />
                  <Route path=":moduleId/pronunciation" element={<PronunciationCoach />} />
                </Routes>
              </SubscriptionGate>
            </Suspense>
          }
        />

        <Route path="/adventures" element={<Suspense fallback={<SplashLoader />}><AdventureLibrary preview /></Suspense>} />
        <Route path="/adventures/:seriesId" element={<Suspense fallback={<SplashLoader />}><AdventureOverview preview /></Suspense>} />
        <Route path="/adventures/:seriesId/preview" element={<Suspense fallback={<SplashLoader />}><AdventureLessonPage preview /></Suspense>} />

        {/* Subscription flow — no nav/footer */}
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/subscribe/success" element={<SubscribeSuccess />} />

        {/* Marketing site */}
        <Route
          path="*"
          element={
            <>
              <Nav />
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/free-downloads" element={<FreeDownloads />} />
                <Route path="/snapshot" element={<SnapshotPage />} />
                <Route path="/onboarding" element={<OnboardingFlow />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
              <Footer />
            </>
          }
        />
      </Routes>
    </SubscriptionProvider>
  )
}
