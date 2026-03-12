import { useState, useEffect } from 'react'

const navLinks = {
  pt: ['início', 'sobre', 'ferramentas', 'experiência', 'pesquisa', 'serviços', 'terminal', 'contato'],
  en: ['home', 'about', 'tools', 'experience', 'research', 'services', 'terminal', 'contact'],
}
const anchors = ['home', 'about', 'tools', 'experience', 'research', 'services', 'terminal', 'contact']

export default function Navbar({ lang, setLang }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const links = navLinks[lang]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-black/90 backdrop-blur border-b border-green-900' : ''}`}>
      <div className="section-container flex items-center justify-between h-16">
        <span className="neon-text font-bold text-lg tracking-widest">
          <span className="text-green-600">root</span>@<span className="text-green-400">crypt0r</span>:~#
        </span>

        <div className="hidden md:flex items-center gap-6">
          <ul className="flex gap-4 text-xs">
            {links.map((l, i) => (
              <li key={l}>
                <a href={`#${anchors[i]}`} className="text-green-600 hover:text-neon transition-colors tracking-widest uppercase">
                  ./{l}
                </a>
              </li>
            ))}
          </ul>
          {/* Lang toggle desktop */}
          <div className="flex items-center gap-0 border border-green-900 rounded overflow-hidden ml-2">
            {['pt', 'en'].map(l => (
              <button key={l} onClick={() => setLang(l)}
                className={`px-3 py-1 text-xs font-mono tracking-widest uppercase transition-all duration-200
                  ${lang === l ? 'bg-neon text-black font-bold' : 'text-green-600 hover:text-neon'}`}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <button className="md:hidden text-neon text-xl" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-black/95 border-t border-green-900 px-6 py-4">
          {links.map((l, i) => (
            <a key={l} href={`#${anchors[i]}`} onClick={() => setMenuOpen(false)}
              className="block py-2 text-green-600 hover:text-neon tracking-widest uppercase text-xs">
              ./{l}
            </a>
          ))}
          <div className="flex gap-2 mt-3 pt-3 border-t border-green-900">
            {['pt', 'en'].map(l => (
              <button key={l} onClick={() => { setLang(l); setMenuOpen(false) }}
                className={`px-4 py-1 text-xs font-mono border border-green-900 rounded transition-all
                  ${lang === l ? 'bg-neon text-black' : 'text-green-600 hover:text-neon'}`}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}