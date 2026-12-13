import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter, Route, Routes} from "react-router-dom";
import HomePage from "./pages/HomePage.jsx";
import WriteupsPage from "./pages/WriteupsPage.jsx";
import WriteupPage from "./pages/WriteupPage.jsx";

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/writeups" element={<WriteupsPage />} />
      <Route path="/writeups/:slug" element={<WriteupPage />} />
    </Routes>
  </BrowserRouter>
)
