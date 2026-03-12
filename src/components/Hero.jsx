import { useState, useEffect } from 'react'

const content = {
  pt: {
    role: '// especialista em segurança ofensiva',
    subtitle: 'Pentest · OSINT · Red Team',
    lines: [
      'inicializando reconhecimento...',
      'mapeando superfície de ataque...',
      'descobrindo endpoints...',
      'enumerando subdomínios...',
      'vulnerabilidade detectada.',
      'acesso concedido.',
    ],
    btn1: './serviços',
    btn2: './terminal',
  },
  en: {
    role: '// offensive security specialist',
    subtitle: 'Pentest · OSINT · Red Team',
    lines: [
      'initializing recon...',
      'mapping attack surface...',
      'discovering endpoints...',
      'enumerating subdomains...',
      'vulnerability detected.',
      'access granted.',
    ],
    btn1: './services',
    btn2: './terminal',
  },
}

export default function Hero({ lang }) {
  const t = content[lang]
  const [displayed, setDisplayed] = useState([])
  const [current, setCurrent] = useState(0)
  const [charIdx, setCharIdx] = useState(0)

  useEffect(() => {
    setDisplayed([])
    setCurrent(0)
    setCharIdx(0)
  }, [lang])

  useEffect(() => {
    if (current >= t.lines.length) return
    if (charIdx < t.lines[current].length) {
      const timer = setTimeout(() => setCharIdx(c => c + 1), 38)
      return () => clearTimeout(timer)
    } else {
      const timer = setTimeout(() => {
        setDisplayed(d => [...d, t.lines[current]])
        setCurrent(c => c + 1)
        setCharIdx(0)
      }, 480)
      return () => clearTimeout(timer)
    }
  }, [current, charIdx, t.lines])

  const currentTyping = current < t.lines.length ? t.lines[current].slice(0, charIdx) : ''

  return (
    <section id="home" className="min-h-screen flex items-center pt-16 relative overflow-hidden">
      <div className="scanline" />

      <div className="section-container w-full">
        <div className="max-w-3xl">
          <p className="text-green-600 text-sm tracking-widest mb-4 uppercase">{t.role}</p>

          {/* Name + alias */}
          <div className="flex flex-wrap items-baseline gap-4 mb-2">
            <h1
              className="text-5xl md:text-7xl font-sans font-bold text-neon tracking-tight"
              style={{ textShadow: '0 0 20px rgba(0,255,65,0.4)' }}
            >
              YGOR COSTA
            </h1>
            <span
              className="text-2xl md:text-3xl font-mono font-bold tracking-widest"
              style={{ color: '#00ff41', opacity: 0.5 }}
            >
              ~Crypt0r
            </span>
          </div>

          <p className="text-green-500 text-xl md:text-2xl font-sans mb-10 tracking-widest">
            {t.subtitle}
          </p>

          {/* Terminal card */}
          <div className="neon-border bg-panel p-5 rounded font-mono text-sm max-w-lg">
            <div className="flex items-center gap-2 mb-3 border-b border-green-900 pb-2">
              <span className="w-3 h-3 rounded-full bg-red-500 opacity-70" />
              <span className="w-3 h-3 rounded-full bg-yellow-500 opacity-70" />
              <span className="w-3 h-3 rounded-full bg-green-500 opacity-70" />
              <span className="text-green-700 text-xs ml-2">terminal — bash</span>
            </div>
            <div className="space-y-1">
              {displayed.map((line, i) => (
                <p key={i} className="text-green-400">
                  <span className="text-green-700">$ </span>{line}
                </p>
              ))}
              {current < t.lines.length && (
                <p className="text-green-400">
                  <span className="text-green-700">$ </span>
                  {currentTyping}
                  <span className="cursor-blink">█</span>
                </p>
              )}
            </div>
          </div>

          <div className="flex gap-4 mt-10">
            <a href="#services" className="neon-border px-6 py-3 text-sm font-sans tracking-widest uppercase hover:bg-neon hover:text-black transition-all duration-200">
              {t.btn1}
            </a>
            <a href="#terminal" className="border border-green-800 px-6 py-3 text-sm font-sans tracking-widest uppercase text-green-600 hover:border-neon hover:text-neon transition-all duration-200">
              {t.btn2}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}