import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import Hero from './components/Hero'
import GlobeSection from './components/GlobeSection'
import Activities from './components/Activities'
import Story from './components/Story'
import Connect from './components/Connect'
import OmaturiPage from './pages/OmaturiPage'

function MainPage() {
  return (
    <div className="min-h-screen bg-navy">
      <Hero />
      <GlobeSection />
      <Activities />
      <Story />
      <Connect />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/omaturi" element={<OmaturiPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
