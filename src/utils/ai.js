// ── AI Scoring via Anthropic API ─────────────────────────
// If no API key is provided, falls back to a deterministic demo scorer.

export async function analyzeIdea(form, apiKey) {
  if (!apiKey) {
    return demoScore(form)
  }

  const prompt = `You are a senior startup mentor and idea validator. Analyze the following startup idea and return a structured JSON validation report.

IDEA TITLE: ${form.title}
DESCRIPTION: ${form.description}
TARGET CUSTOMER: ${form.customer}
PROBLEM BEING SOLVED: ${form.problem}
EXISTING ALTERNATIVES: ${form.alternatives || 'Not specified'}
BUSINESS MODEL: ${form.model}
PRICING IDEA: ${form.pricing}
UNFAIR ADVANTAGE: ${form.advantage || 'Not specified'}

Score each dimension from 0-100:
- problem: How painful and validated is the problem?
- market: How large and accessible is the target market?
- competition: How differentiated is this vs existing solutions?
- monetization: How clear, sustainable, and scalable is the revenue model?
- execution: How feasible is this to build and ship with a small team?

Return ONLY valid JSON (no markdown, no backticks, no preamble):
{
  "score": <weighted average 0-100>,
  "scores": {
    "problem": <0-100>,
    "market": <0-100>,
    "competition": <0-100>,
    "monetization": <0-100>,
    "execution": <0-100>
  },
  "strengths": ["specific strength 1", "specific strength 2", "specific strength 3"],
  "weaknesses": ["specific weakness 1", "specific weakness 2", "specific weakness 3"],
  "gaps": ["gap 1", "gap 2", "gap 3", "gap 4"],
  "suggestions": [
    "actionable suggestion 1 referencing their specific idea",
    "actionable suggestion 2",
    "actionable suggestion 3",
    "actionable suggestion 4"
  ],
  "tags": ["tag1", "tag2", "tag3"]
}`

  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1200,
      messages: [{ role: 'user', content: prompt }],
    }),
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err?.error?.message || `API error ${res.status}`)
  }

  const data = await res.json()
  const text = data.content[0].text.trim()

  // Strip any accidental markdown fences
  const clean = text.replace(/^```json\n?/, '').replace(/\n?```$/, '')
  return JSON.parse(clean)
}

// ── Demo scorer (no API key required) ────────────────────
async function demoScore(form) {
  await new Promise(r => setTimeout(r, 2800))

  const rnd = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min

  // Weight scores by completeness of the form
  const hasAlternatives = !!form.alternatives?.trim()
  const hasAdvantage    = !!form.advantage?.trim()

  const scores = {
    problem:       rnd(hasAlternatives ? 60 : 50, 92),
    market:        rnd(50, 88),
    competition:   rnd(hasAlternatives ? 55 : 45, 85),
    monetization:  rnd(50, 90),
    execution:     rnd(hasAdvantage ? 60 : 50, 85),
  }
  const score = Math.round(Object.values(scores).reduce((a, b) => a + b, 0) / 5)

  return {
    score,
    scores,
    strengths: [
      'Clear problem definition for a specific audience',
      'Pricing model is straightforward and easy to understand',
      'Target customer segment is well-defined',
    ],
    weaknesses: [
      'Market size validation is missing',
      'No mention of existing traction or early users',
      'Competitive differentiation could be stronger',
    ],
    gaps: [
      'No customer validation data provided',
      'Revenue projections are absent',
      'Go-to-market strategy not defined',
      'Technical feasibility not addressed',
    ],
    suggestions: [
      `Run 5–10 customer discovery calls with "${form.customer}" this week to validate the core pain.`,
      `Research top 5 alternatives to "${form.alternatives || 'existing solutions'}" — identify one clear gap your solution fills.`,
      `Build a no-code landing page for "${form.title}" and run a small ad test to measure real demand.`,
      'Define your single riskiest assumption and design a 1-week experiment to test it.',
    ],
    tags: [form.category || 'Startup', form.model?.split('/')[0]?.trim() || 'SaaS', 'Validated'],
  }
}

// ── Helpers ───────────────────────────────────────────────
export function scoreColor(s) {
  return s >= 75 ? 'green' : s >= 50 ? 'yellow' : 'red'
}

export function scoreLabel(s) {
  return s >= 75 ? 'Strong Idea 🚀' : s >= 50 ? 'Needs Work ⚡' : 'Weak Concept 🔴'
}
