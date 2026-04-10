import React, { useState, useEffect } from 'react'
import { ToastProvider, useToast } from './components/Toast'
import Navbar from './components/Navbar'
import Landing from './components/Landing'
import Wizard from './components/Wizard'
import Analyzing from './components/Analyzing'
import Report from './components/Report'
import Dashboard from './components/Dashboard'
import Explore from './components/Explore'
import { analyzeIdea } from './utils/ai'
import { initDatabase, saveIdeas, loadSettings, saveSettings } from './utils/storage'
import { SAMPLE_IDEAS } from './utils/constants'

const ANALYZE_STEPS = [
  'Parsing your idea details…',
  'Scoring problem strength…',
  'Evaluating market demand…',
  'Analyzing competition & moat…',
  'Generating improvement report…',
]

function AppInner() {
  const toast = useToast()
  const [page, setPage]               = useState('loading')
  const [ideas, setIdeas]             = useState([])
  const [currentReport, setReport]    = useState(null)
  const [apiKey, setApiKeyState]      = useState('')
  const [analyzeStep, setAnalyzeStep] = useState(0)
  const [dbReady, setDbReady]         = useState(false)

  // ── Boot: load persisted data ──────────────────────────
  useEffect(() => {
    ;(async () => {
      try {
        const { ideas: loaded, isFirstRun } = await initDatabase()
        setIdeas(loaded)
        if (isFirstRun) {
          toast('👋 Welcome! Sample ideas loaded and saved to database.', 'info')
        } else {
          toast(`📦 Loaded ${loaded.length} saved idea${loaded.length !== 1 ? 's' : ''} from database`, 'success')
        }

        // Restore API key from settings
        const settings = await loadSettings()
        if (settings.apiKey) setApiKeyState(settings.apiKey)
      } catch (e) {
        console.error('DB init failed:', e)
        setIdeas(SAMPLE_IDEAS)
        toast('⚠️ Storage unavailable — running in memory mode', 'error')
      }
      setDbReady(true)
      setPage('landing')
    })()
  }, [])

  // ── Auto-save ideas on every change ───────────────────
  useEffect(() => {
    if (!dbReady) return
    saveIdeas(ideas)
  }, [ideas, dbReady])

  // ── Persist API key ────────────────────────────────────
  async function handleSetApiKey(key) {
    setApiKeyState(key)
    await saveSettings({ apiKey: key })
    toast('🔑 API key saved to database', 'success')
  }

  // ── Submit idea → analyze → save report ───────────────
  async function handleSubmit(form) {
    setPage('analyzing')

    // Animate through steps
    for (let i = 0; i < ANALYZE_STEPS.length; i++) {
      setAnalyzeStep(i)
      await new Promise(r => setTimeout(r, 600))
    }

    try {
      const result = await analyzeIdea(form, apiKey)

      const newIdea = {
        id:          Date.now(),
        title:       form.title,
        description: form.description,
        category:    form.category  || 'SaaS',
        model:       form.model     || 'SaaS',
        imageUrl:    form.imageUrl  || null,
        score:       result.score,
        scores:      result.scores,
        strengths:   result.strengths,
        weaknesses:  result.weaknesses,
        gaps:        result.gaps,
        suggestions: result.suggestions,
        tags:        result.tags || [form.category, 'Startup'],
        date:        new Date().toISOString().split('T')[0],
        saved:       false,
      }

      setIdeas(prev => [newIdea, ...prev])
      setReport(newIdea)
      setPage('report')
      toast(`✅ Validation complete! Score: ${result.score}`, 'success')
    } catch (err) {
      toast('Analysis failed: ' + err.message, 'error')
      setPage('wizard')
    }
  }

  // ── Toggle save/like ──────────────────────────────────
  function handleLike(id) {
    setIdeas(prev => prev.map(i => i.id === id ? { ...i, saved: !i.saved } : i))
  }

  // ── Loading screen ────────────────────────────────────
  if (page === 'loading') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', gap: 16 }}>
        <div className="spinner" />
        <div style={{ fontSize: 15, color: 'var(--text2)' }}>Loading your idea database…</div>
      </div>
    )
  }

  return (
    <>
      {/* Mesh background blobs */}
      <div className="mesh-bg" />

      <Navbar page={page} setPage={setPage} />

      {page === 'landing'   && <Landing   onStart={() => setPage('wizard')} />}
      {page === 'wizard'    && <Wizard    onComplete={handleSubmit} />}
      {page === 'analyzing' && <Analyzing currentStep={analyzeStep} />}
      {page === 'report'    && currentReport && (
        <Report
          idea={currentReport}
          onBack={() => setPage('dashboard')}
          onNewIdea={() => setPage('wizard')}
        />
      )}
      {page === 'dashboard' && (
        <Dashboard
          ideas={ideas}
          onViewReport={idea => { setReport(idea); setPage('report') }}
          onNewIdea={() => setPage('wizard')}
          apiKey={apiKey}
          setApiKey={handleSetApiKey}
        />
      )}
      {page === 'explore' && (
        <Explore
          ideas={ideas}
          onViewReport={idea => { setReport(idea); setPage('report') }}
          onLike={handleLike}
        />
      )}
    </>
  )
}

export default function App() {
  return (
    <ToastProvider>
      <AppInner />
    </ToastProvider>
  )
}
