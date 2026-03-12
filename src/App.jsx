import { useEffect, useState } from 'react'
import Navbar from './components/navbar'
import Hero from './components/Hero'
import About from './components/About'
import Tools from './components/Tools'
import Experience from './components/Experience'
import Research from './components/Research'
import Services from './components/Services'
import Terminal from './components/Terminal'
import Contact from './components/Contact'

function MatrixBackground() {
  useEffect(() => {
    const canvas = document.getElementById('matrix-bg')
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()

    const chars = '01アイウエオカキクケコサシスセソタチツテトABCDEFGHIJKLMNOP><{}[]|/\\'
    const fontSize = 13
    let cols = Math.floor(window.innerWidth / fontSize)
    let drops = Array(cols).fill(0).map(() => Math.random() * -50)

    let animId
    const draw = () => {
      ctx.fillStyle = 'rgba(10, 10, 10, 0.04)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = '#00ff41'
      ctx.font = `${fontSize}px 'Share Tech Mono', monospace`

      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)]
        ctx.fillText(char, i * fontSize, drops[i] * fontSize)
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0
        }
        drops[i] += 0.5
      }
      animId = requestAnimationFrame(draw)
    }

    animId = requestAnimationFrame(draw)

    const handleResize = () => {
      resize()
      cols = Math.floor(window.innerWidth / fontSize)
      drops = Array(cols).fill(0).map(() => Math.random() * -50)
    }
    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <canvas
      id="matrix-bg"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        opacity: 0.09,
        pointerEvents: 'none',
        display: 'block',
      }}
    />
  )
}

export default function App() {
  const [lang, setLang] = useState('pt')

  return (
    <div style={{ position: 'relative', minHeight: '100vh', backgroundColor: '#0a0a0a' }}>
      <MatrixBackground />
      <div style={{ position: 'relative', zIndex: 10 }}>
        <Navbar lang={lang} setLang={setLang} />
        <Hero lang={lang} />
        <About lang={lang} />
        <Tools lang={lang} />
        <Experience lang={lang} />
        <Research lang={lang} />
        <Services lang={lang} />
        <Terminal lang={lang} />
        <Contact lang={lang} />
        <footer className="text-center py-8 text-green-700 text-sm border-t border-green-900">
          <p>// Ygor Costa · Crypt0r © {new Date().getFullYear()} — root@offensive-sec:~#</p>
        </footer>
      </div>
    </div>
  )
}