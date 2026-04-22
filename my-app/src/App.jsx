import { Routes, Route, useNavigate } from 'react-router-dom'
import bgImg from './assets/bg.png'
import './App.css'
import Auth from './Auth.jsx'

function Home() {
  const navigate = useNavigate()

  return (
    <div className="app-container">
      <div className="bg-mesh" style={{ backgroundImage: `url(${bgImg})` }}></div>
      
      <main className="animate-fade-up" style={{ textAlign: 'center', zIndex: 1 }}>
        <h1>Experience the <br/>Future of Web</h1>
        <p className="subtitle">
          A premium design system built for speed, <br/> 
          elegance, and seamless user experiences.
        </p>
        
        <button 
          className="btn-primary" 
          onClick={() => navigate('/auth')}
        >
          Get Started
        </button>
      </main>

      <footer style={{ position: 'absolute', bottom: '2rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
        &copy; 2024 ModernApp. All rights reserved.
      </footer>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/auth" element={<Auth />} />
    </Routes>
  )
}

export default App
