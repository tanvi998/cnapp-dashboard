import { configureStore } from '@reduxjs/toolkit'
import dashboard from './dashboardSlice'

const KEY = 'cnapp-dashboard-v1'

// localStorage can be blocked or hold bad data, so fall back to the default JSON.
function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY))
    return Array.isArray(saved?.categories) ? { dashboard: saved } : undefined
  } catch {
    return undefined
  }
}

export const store = configureStore({ reducer: { dashboard }, preloadedState: load() })

store.subscribe(() => {
  try {
    localStorage.setItem(KEY, JSON.stringify(store.getState().dashboard))
  } catch {
    // Storage unavailable: changes last until the page is reloaded.
  }
})
