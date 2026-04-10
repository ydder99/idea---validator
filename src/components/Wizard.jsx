import React, { useState, useRef } from 'react'
import { useToast } from './Toast'
import { BUSINESS_MODELS, CATEGORIES, CLOUDINARY_CONFIG } from '../utils/constants'

const STEPS = ['Idea', 'Market', 'Business', 'Media']

export default function Wizard({ onComplete }) {
  const toast = useToast()
  const [step, setStep]   = useState(0)
  const [form, setForm]   = useState({
    title: '', description: '', category: '',
    customer: '', problem: '', alternatives: '',
    pricing: '', model: '', advantage: '',
    imageUrl: '', imageFile: null,
  })
  const [uploading, setUploading] = useState(false)
  const [uploadPct, setUploadPct] = useState(0)
  const [dragging,  setDragging]  = useState(false)
  const fileRef = useRef()

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const canNext = [
    form.title.trim() && form.description.trim(),
    form.customer.trim() && form.problem.trim(),
    form.pricing.trim() && form.model,
    true,
  ]

  async function handleFile(file) {
    if (!file || !file.type.startsWith('image/')) {
      toast('Please upload an image file', 'error'); return
    }
    if (file.size > 5 * 1024 * 1024) {
      toast('Image must be under 5MB', 'error'); return
    }
    setUploading(true); setUploadPct(0)

    const { cloudName, uploadPreset } = CLOUDINARY_CONFIG
    try {
      const fd = new FormData()
      fd.append('file', file)
      fd.append('upload_preset', uploadPreset)

      // Simulate progress bar
      let p = 0
      const iv = setInterval(() => { p = Math.min(p + 12, 90); setUploadPct(p) }, 200)

      const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
        method: 'POST', body: fd,
      })
      clearInterval(iv); setUploadPct(100)

      if (!res.ok) throw new Error('Upload failed')
      const data = await res.json()
      set('imageUrl', data.secure_url)
      toast('Image uploaded to Cloudinary!', 'success')
    } catch {
      // Fallback: local object URL for preview
      const url = URL.createObjectURL(file)
      set('imageUrl', url)
      toast('Using local preview — configure Cloudinary in src/utils/constants.js', 'info')
    } finally {
      setUploading(false)
    }
  }

  function renderStep() {
    if (step === 0) return (
      <>
        <div style={sectionTitle}>📝 Basic Information</div>
        <div className="form-group">
          <label className="form-label">Idea Title <span>*</span></label>
          <input className="form-input" value={form.title} maxLength={80}
            onChange={e => set('title', e.target.value)}
            placeholder="e.g. AI-powered invoice automation for freelancers" />
          <div className="char-count">{form.title.length}/80</div>
        </div>
        <div className="form-group">
          <label className="form-label">Short Description <span>*</span></label>
          <textarea className="form-textarea" value={form.description} maxLength={400}
            onChange={e => set('description', e.target.value)}
            placeholder="Describe what your startup does in 2–3 sentences. Be specific about the core value proposition." />
          <div className="char-count">{form.description.length}/400</div>
        </div>
        <div className="form-group">
          <label className="form-label">Category</label>
          <select className="form-select" value={form.category} onChange={e => set('category', e.target.value)}>
            <option value="">Select a category…</option>
            {CATEGORIES.filter(c => c !== 'All').map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
      </>
    )

    if (step === 1) return (
      <>
        <div style={sectionTitle}>🎯 Market & Problem</div>
        <div className="form-group">
          <label className="form-label">Target Customer <span>*</span></label>
          <input className="form-input" value={form.customer}
            onChange={e => set('customer', e.target.value)}
            placeholder="e.g. Freelance designers earning $50k–$150k/year" />
        </div>
        <div className="form-group">
          <label className="form-label">Problem Being Solved <span>*</span></label>
          <textarea className="form-textarea" value={form.problem} maxLength={500}
            onChange={e => set('problem', e.target.value)}
            placeholder="What specific pain point does your idea address? How big is this problem?" />
        </div>
        <div className="form-group">
          <label className="form-label">Existing Alternatives</label>
          <textarea className="form-textarea" style={{ minHeight: 80 }} value={form.alternatives}
            onChange={e => set('alternatives', e.target.value)}
            placeholder="What do people use today? What's wrong with existing solutions?" />
        </div>
      </>
    )

    if (step === 2) return (
      <>
        <div style={sectionTitle}>💰 Business Model</div>
        <div className="form-group">
          <label className="form-label">Business Model <span>*</span></label>
          <select className="form-select" value={form.model} onChange={e => set('model', e.target.value)}>
            <option value="">Select a model…</option>
            {BUSINESS_MODELS.map(m => <option key={m}>{m}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Pricing Idea <span>*</span></label>
          <input className="form-input" value={form.pricing}
            onChange={e => set('pricing', e.target.value)}
            placeholder="e.g. $29/month for individuals, $99/month for teams" />
        </div>
        <div className="form-group">
          <label className="form-label">Unfair Advantage (optional)</label>
          <textarea className="form-textarea" style={{ minHeight: 80 }} value={form.advantage}
            onChange={e => set('advantage', e.target.value)}
            placeholder="What makes you uniquely positioned to build this? Network, data, tech, team?" />
        </div>
      </>
    )

    if (step === 3) return (
      <>
        <div style={sectionTitle}>🖼️ Upload Image (Optional)</div>
        <p style={{ fontSize: 14, color: 'var(--text2)', marginBottom: 16 }}>
          Add a visual — mockup, logo, or concept image — to make your report more complete.
        </p>
        {!form.imageUrl ? (
          <div
            style={{
              border: `2px dashed ${dragging ? 'var(--blue)' : 'var(--border2)'}`,
              borderRadius: 'var(--r)', padding: '40px 24px', textAlign: 'center',
              cursor: 'pointer',
              background: dragging ? 'rgba(59,130,246,0.05)' : 'var(--bg3)',
              transition: 'all 0.2s',
            }}
            onClick={() => fileRef.current.click()}
            onDragOver={e => { e.preventDefault(); setDragging(true) }}
            onDragLeave={() => setDragging(false)}
            onDrop={e => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer.files[0]) }}
          >
            <input ref={fileRef} type="file" accept="image/*" style={{ display: 'none' }}
              onChange={e => handleFile(e.target.files[0])} />
            {uploading ? (
              <>
                <div style={{ fontSize: 40, marginBottom: 12 }}>⏳</div>
                <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 12 }}>Uploading…</div>
                <div style={{ height: 4, background: 'var(--border)', borderRadius: 2, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: uploadPct + '%', background: 'linear-gradient(90deg,var(--blue),var(--violet))', transition: 'width 0.3s' }} />
                </div>
                <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 6, fontFamily: 'var(--mono)' }}>{uploadPct}%</div>
              </>
            ) : (
              <>
                <div style={{ fontSize: 40, marginBottom: 12 }}>📸</div>
                <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 6 }}>Drag & drop or click to upload</div>
                <div style={{ fontSize: 13, color: 'var(--text3)' }}>PNG, JPG, WebP up to 5MB</div>
              </>
            )}
          </div>
        ) : (
          <div style={{ position: 'relative' }}>
            <img src={form.imageUrl} alt="Preview"
              style={{ width: '100%', height: 220, objectFit: 'cover', borderRadius: 'var(--r)', border: '1.5px solid var(--border)' }} />
            <button
              onClick={() => set('imageUrl', '')}
              style={{
                position: 'absolute', top: 10, right: 10,
                width: 28, height: 28, borderRadius: '50%',
                background: 'rgba(0,0,0,0.7)', border: 'none',
                color: 'white', cursor: 'pointer', fontSize: 14,
              }}>✕</button>
            <div style={{ fontSize: 13, color: 'var(--green)', marginTop: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
              ✅ Image ready
            </div>
          </div>
        )}

        {/* Summary */}
        <div style={{ marginTop: 24, padding: 16, background: 'var(--bg3)', borderRadius: 'var(--r-sm)', border: '1px solid var(--border)' }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text3)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.06em' }}>📋 Summary</div>
          <div style={{ fontSize: 13, color: 'var(--text2)', display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div><b style={{ color: 'var(--text)' }}>Idea:</b> {form.title || <em style={{ color: 'var(--text3)' }}>Not set</em>}</div>
            <div><b style={{ color: 'var(--text)' }}>Customer:</b> {form.customer || <em style={{ color: 'var(--text3)' }}>Not set</em>}</div>
            <div><b style={{ color: 'var(--text)' }}>Model:</b> {form.model || <em style={{ color: 'var(--text3)' }}>Not set</em>}</div>
          </div>
        </div>
      </>
    )
  }

  const sectionTitle = {
    fontSize: 12, fontWeight: 700, letterSpacing: '0.08em',
    textTransform: 'uppercase', color: 'var(--blue2)',
    marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8,
  }

  return (
    <div style={{ maxWidth: 680, margin: '0 auto', padding: '48px 32px', position: 'relative', zIndex: 1 }}>
      {/* Header */}
      <div className="fade-up" style={{ marginBottom: 40 }}>
        <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>Submit Your Idea</h2>
        <p style={{ fontSize: 15, color: 'var(--text2)' }}>Complete the form in 4 quick steps — takes under 3 minutes.</p>
      </div>

      {/* Progress */}
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: 40 }}>
        {STEPS.map((s, i) => (
          <React.Fragment key={s}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1 }}>
              <div style={{
                width: 32, height: 32, borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 12, fontWeight: 700, flexShrink: 0, transition: 'all 0.3s',
                background: i < step ? 'linear-gradient(135deg,var(--blue),var(--violet))' : 'var(--card)',
                border: i < step ? 'none' : i === step ? '2px solid var(--blue)' : '2px solid var(--border2)',
                color: i < step ? 'white' : i === step ? 'var(--blue)' : 'var(--text3)',
                boxShadow: i === step ? '0 0 0 4px rgba(59,130,246,0.15)' : 'none',
              }}>
                {i < step ? '✓' : i + 1}
              </div>
              <span style={{ fontSize: 12, fontWeight: 500, color: i === step ? 'var(--blue2)' : 'var(--text3)', whiteSpace: 'nowrap' }}>{s}</span>
            </div>
            {i < STEPS.length - 1 && (
              <div style={{
                flex: 1, height: 2, margin: '0 8px', transition: 'background 0.3s',
                background: i < step ? 'linear-gradient(90deg,var(--blue),var(--violet))' : 'var(--border)',
              }} />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Card */}
      <div className="fade-up d1" style={{
        background: 'var(--card)', border: '1px solid var(--border)',
        borderRadius: 'var(--r-lg)', padding: 36, boxShadow: 'var(--shadow)',
      }}>
        {renderStep()}

        {/* Footer */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          marginTop: 32, paddingTop: 24, borderTop: '1px solid var(--border)',
        }}>
          <button
            style={{
              padding: '12px 28px', borderRadius: 8, fontSize: 15, fontWeight: 600,
              background: 'var(--bg3)', color: 'var(--text2)',
              border: '1.5px solid var(--border)',
              visibility: step === 0 ? 'hidden' : 'visible',
            }}
            onClick={() => step > 0 && setStep(s => s - 1)}
          >← Back</button>

          <span style={{ fontSize: 12, color: 'var(--text3)', fontFamily: 'var(--mono)' }}>
            Step {step + 1} of {STEPS.length}
          </span>

          {step < STEPS.length - 1 ? (
            <button
              style={{
                padding: '12px 28px', borderRadius: 8, fontSize: 15, fontWeight: 600,
                background: 'linear-gradient(135deg,var(--blue),var(--violet))', color: 'white', border: 'none',
                opacity: canNext[step] ? 1 : 0.4, cursor: canNext[step] ? 'pointer' : 'not-allowed',
              }}
              onClick={() => setStep(s => s + 1)}
              disabled={!canNext[step]}
            >Next →</button>
          ) : (
            <button
              style={{
                padding: '12px 28px', borderRadius: 8, fontSize: 15, fontWeight: 600,
                background: 'linear-gradient(135deg,var(--blue),var(--violet))', color: 'white', border: 'none',
                opacity: form.title ? 1 : 0.4, cursor: form.title ? 'pointer' : 'not-allowed',
              }}
              onClick={() => onComplete(form)}
              disabled={!form.title}
            >Analyze Idea 🚀</button>
          )}
        </div>
      </div>
    </div>
  )
}
