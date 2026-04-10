# ⚡ IdeaValidator

**Validate your startup idea before you build it.**

A modern React + Vite web app that lets users submit startup ideas and receive a detailed AI-powered validation report — including scores, strengths, weaknesses, gaps, and actionable improvement suggestions.

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env.local` and fill in your keys:

```bash
cp .env.example .env.local
```

```env
VITE_ANTHROPIC_API_KEY=sk-ant-api03-...
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
VITE_CLOUDINARY_UPLOAD_PRESET=your_upload_preset
```

> ⚠️ If you skip this step, the app runs in **demo mode** — all features work with simulated scoring.

### 3. Start the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🗂️ Project Structure

```
idea-validator/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Analyzing.jsx     # Animated analysis loading screen
│   │   ├── Dashboard.jsx     # My ideas board with sidebar + right panel
│   │   ├── Explore.jsx       # Community ideas grid with filters
│   │   ├── Landing.jsx       # Hero landing page
│   │   ├── Navbar.jsx        # Top navigation bar
│   │   ├── Report.jsx        # Full validation report page
│   │   ├── Shared.jsx        # ScoreCircle + IdeaCard components
│   │   ├── Toast.jsx         # Toast notification system (Context)
│   │   └── Wizard.jsx        # 4-step idea submission form
│   ├── styles/
│   │   └── index.css         # Global CSS with design tokens
│   ├── utils/
│   │   ├── ai.js             # Anthropic API scoring engine + demo fallback
│   │   ├── constants.js      # Sample data, categories, Cloudinary config
│   │   └── storage.js        # localStorage persistence layer
│   ├── App.jsx               # Root app with routing + state
│   └── main.jsx              # React entry point
├── index.html
├── vite.config.js
├── package.json
└── .env.example
```

---

## 🧠 Features

| Feature | Description |
|---|---|
| 4-step wizard | Title → Market → Business Model → Image Upload |
| AI scoring | 5-dimension analysis via Claude (Anthropic) |
| Demo mode | Works without API key using smart mock scores |
| Persistent storage | Ideas saved to `localStorage` — survive page refresh |
| Cloudinary upload | Drag & drop image upload with live preview |
| Validation report | Score circle, bar charts, strengths/weaknesses/gaps/suggestions |
| Dashboard | Filter by All / Saved / Strong / Weak ideas |
| Explore page | Browse all ideas, filter by category, like/save |
| Toast notifications | Real-time feedback for all user actions |

---

## 🔑 API Keys Setup

### Anthropic (AI Scoring)
1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Create an API key
3. Add to `.env.local` as `VITE_ANTHROPIC_API_KEY`

### Cloudinary (Image Upload)
1. Sign up at [cloudinary.com](https://cloudinary.com)
2. Go to **Settings → Upload → Add upload preset**
3. Set signing mode to **Unsigned**
4. Copy your **Cloud Name** and **Preset Name**
5. Add to `src/utils/constants.js` or `.env.local`

---

## 🏗️ Build for Production

```bash
npm run build
npm run preview
```

---

## 🛠️ Tech Stack

| Layer | Tech |
|---|---|
| Framework | React 18 |
| Bundler | Vite 5 |
| Styling | CSS Variables (no Tailwind dependency) |
| AI | Anthropic Claude API (`claude-sonnet-4-20250514`) |
| Image Storage | Cloudinary (unsigned upload) |
| Database | `localStorage` (zero-config, works offline) |
| Fonts | Outfit + JetBrains Mono (Google Fonts) |

---

## 📦 Future Enhancements

- [ ] MongoDB backend for multi-user support
- [ ] Shareable report links
- [ ] PDF export of validation report
- [ ] AI-powered idea comparison
- [ ] Community upvotes and comments
- [ ] Idea version history (track improvements over time)
