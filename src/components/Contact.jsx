const content = {
  pt: {
    tag: '// entre em contato',
    title: 'CONTATO',
    subtitle: 'Disponível para oportunidades remotas e internacionais em Offensive Security, Red Team, Application Security e Security Research.',
    available: '// disponível para contratação',
    open: 'Aberto a Oportunidades',
    roles: 'Offensive Security · Red Team · AppSec · Security Research',
    hire: 'CONTRATE-ME',
  },
  en: {
    tag: '// get in touch',
    title: 'CONTACT',
    subtitle: 'Available for remote and international opportunities in Offensive Security, Red Team, Application Security, and Security Research.',
    available: '// available for hire',
    open: 'Open to Opportunities',
    roles: 'Offensive Security · Red Team · AppSec · Security Research',
    hire: 'HIRE ME',
  },
}

const contacts = [
  { label: 'Email', value: 'ygorcostax@outlook.com', href: 'mailto:ygorcostax@outlook.com', icon: '✉' },
  { label: 'LinkedIn', value: 'linkedin.com/in/ygor-costa18', href: 'https://linkedin.com/in/ygor-costa18', icon: '⌗' },
  { label: 'GitHub', value: 'github.com/Crypt00r', href: 'https://github.com/Crypt00r', icon: '⌥' },
  { label: 'TryHackMe', value: 'tryhackme.com/p/crypt00rr', href: 'https://tryhackme.com/p/crypt00rr', icon: '⚑' },
  { label: 'WhatsApp', value: '+55 24 97403-9403', href: 'https://wa.me/5524974039403', icon: '◈' },
  { label: 'Portfolio', value: 'github.com/Crypt00r/offensive-security-portfolio', href: 'https://github.com/Crypt00r/offensive-security-portfolio', icon: '⌘' },
]

export default function Contact({ lang }) {
  const t = content[lang]
  return (
    <section id="contact" className="py-24 bg-panel/30">
      <div className="section-container">
        <p className="text-green-700 text-xs tracking-widest uppercase mb-2">{t.tag}</p>
        <h2 className="text-3xl font-sans font-bold text-neon mb-4 tracking-wider">{t.title}</h2>
        <p className="text-green-600 text-sm mb-12 max-w-xl">{t.subtitle}</p>

        <div className="grid md:grid-cols-2 gap-4">
          {contacts.map((c) => (
            <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer"
              className="neon-border bg-panel p-4 rounded flex items-center gap-4 hover:bg-green-950/20 hover:border-neon transition-all duration-200 group">
              <div className="w-10 h-10 flex items-center justify-center border border-green-900 rounded text-lg group-hover:border-neon group-hover:text-neon transition-all shrink-0">
                {c.icon}
              </div>
              <div className="min-w-0">
                <p className="text-green-700 text-xs uppercase tracking-widest">{c.label}</p>
                <p className="text-green-400 text-sm truncate group-hover:text-neon transition-colors">{c.value}</p>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-10 neon-border p-6 rounded text-center relative overflow-hidden">
          <div className="scanline opacity-20" />
          <p className="text-green-700 text-xs tracking-widest mb-2 uppercase">{t.available}</p>
          <p className="text-neon font-sans font-bold text-xl mb-1">{t.open}</p>
          <p className="text-green-600 text-sm mb-6">{t.roles}</p>
          <a href="mailto:ygorcostax@outlook.com"
            className="inline-block bg-neon text-black font-sans font-bold px-10 py-3 text-sm tracking-widest uppercase hover:bg-green-400 transition-colors">
            {t.hire}
          </a>
        </div>
      </div>
    </section>
  )
}