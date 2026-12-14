import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/noto-sans-devanagari/300.css'
import '@fontsource/noto-sans-devanagari/400.css'
import '@fontsource/noto-sans-devanagari/600.css'
import '@fontsource/noto-sans-oriya/300.css'
import '@fontsource/noto-sans-oriya/400.css'
import '@fontsource/noto-sans-oriya/600.css'
import './index.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import SettingsProvider from './context/SettingsProvider.jsx'
import HomePage from './pages/HomePage.jsx'
import WriteupsPage from './pages/WriteupsPage.jsx'
import WriteupPage from './pages/WriteupPage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SettingsProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/writeups" element={<WriteupsPage />} />
          <Route path="/writeups/:slug" element={<WriteupPage />} />
        </Routes>
      </BrowserRouter>
    </SettingsProvider>
  </StrictMode>
)
