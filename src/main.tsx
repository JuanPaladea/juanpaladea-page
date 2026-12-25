import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/jetbrains-mono'
import App from './App.tsx'
import './index.css'
import './motion.css'
import PreferencesProvider from './preferences/PreferencesProvider.tsx'
import { alignUrlWithPreferredLang } from './preferences/preferredLang.ts'
import { listenForClicks, renameClicks } from './analytics.ts'
import { Analytics } from "@vercel/analytics/react"

// Before the first render, so the router and the analytics see the final address.
alignUrlWithPreferredLang()
listenForClicks()

const root = document.getElementById('root')!
const page = (
  <StrictMode>
    <PreferencesProvider>
      <App />
    </PreferencesProvider>
    <Analytics beforeSend={renameClicks} />
  </StrictMode>
)

// The build wrote this page into the HTML and says for which address. A
// visitor moved to the Spanish twin of "/" got the English one, so that page
// is drawn from scratch; in development there is nothing to pick up either.
if (root.dataset.page === (window.location.pathname.replace(/\/$/, '') || '/')) {
  hydrateRoot(root, page)
} else {
  root.textContent = ''
  createRoot(root).render(page)
}
document.documentElement.classList.remove('swap-lang')
