import { STORAGE_KEYS, SAMPLE_IDEAS } from './constants'

// ── localStorage-based persistence ───────────────────────
// In the Claude artifact environment, window.storage is used.
// In a real browser / VS Code dev server, we use localStorage.

function getStorage() {
  // If running inside Claude artifact environment
  if (typeof window !== 'undefined' && window.storage) {
    return window.storage
  }
  return null
}

export async function loadIdeas() {
  const storage = getStorage()
  try {
    if (storage) {
      const res = await storage.get(STORAGE_KEYS.ideas)
      return res ? JSON.parse(res.value) : null
    } else {
      // Standard browser localStorage
      const raw = localStorage.getItem(STORAGE_KEYS.ideas)
      return raw ? JSON.parse(raw) : null
    }
  } catch {
    return null
  }
}

export async function saveIdeas(ideas) {
  const storage = getStorage()
  try {
    if (storage) {
      await storage.set(STORAGE_KEYS.ideas, JSON.stringify(ideas))
    } else {
      localStorage.setItem(STORAGE_KEYS.ideas, JSON.stringify(ideas))
    }
  } catch (e) {
    console.error('Failed to save ideas:', e)
  }
}

export async function loadSettings() {
  const storage = getStorage()
  try {
    if (storage) {
      const res = await storage.get(STORAGE_KEYS.settings)
      return res ? JSON.parse(res.value) : {}
    } else {
      const raw = localStorage.getItem(STORAGE_KEYS.settings)
      return raw ? JSON.parse(raw) : {}
    }
  } catch {
    return {}
  }
}

export async function saveSettings(settings) {
  const storage = getStorage()
  try {
    if (storage) {
      await storage.set(STORAGE_KEYS.settings, JSON.stringify(settings))
    } else {
      localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings))
    }
  } catch (e) {
    console.error('Failed to save settings:', e)
  }
}

export async function clearAllData() {
  const storage = getStorage()
  try {
    if (storage) {
      await storage.delete(STORAGE_KEYS.ideas)
      await storage.delete(STORAGE_KEYS.settings)
    } else {
      localStorage.removeItem(STORAGE_KEYS.ideas)
      localStorage.removeItem(STORAGE_KEYS.settings)
    }
  } catch (e) {
    console.error('Failed to clear data:', e)
  }
}

// ── Seed database with sample data on first run ───────────
export async function initDatabase() {
  const existing = await loadIdeas()
  if (!existing || existing.length === 0) {
    await saveIdeas(SAMPLE_IDEAS)
    return { ideas: SAMPLE_IDEAS, isFirstRun: true }
  }
  return { ideas: existing, isFirstRun: false }
}
