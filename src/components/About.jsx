const content = {
  pt: {
    tag: '// quem sou eu',
    title: 'SOBRE',
    p1: 'é especialista em Offensive Security com foco em pentest de aplicações web, investigação OSINT e análise de superfície de ataque.',
    p2: 'Identifica vulnerabilidades reais antes que atores maliciosos o façam — transformando fraquezas em relatórios acionáveis com CVSS scoring, impacto de negócio e roadmap de remediação.',
    p3: 'Com 30+ responsible disclosures submetidos a empresas e portais governamentais, combina metodologia técnica rigorosa com comunicação clara para stakeholders.',
    skills: 'habilidades',
    focus: 'foco',
    langs: 'linguagens',
    compliance: 'conformidade',
  },
  en: {
    tag: '// whoami',
    title: 'ABOUT',
    p1: 'is an Offensive Security specialist focused on web application pentesting, OSINT investigation, and attack surface analysis.',
    p2: 'Identifies real vulnerabilities before malicious actors do — turning weaknesses into actionable reports with CVSS scoring, business impact, and remediation roadmaps.',
    p3: 'With 30+ responsible disclosures submitted to companies and government portals, combines rigorous technical methodology with clear communication for stakeholders.',
    skills: 'skills',
    focus: 'focus',
    langs: 'languages',
    compliance: 'compliance',
  },
}

const stats = {
  pt: [
    { label: 'Divulgações Responsáveis', value: '30+' },
    { label: 'CVEs / Achados', value: '12+' },
    { label: 'Bug Bounties', value: '30+' },
    { label: 'Anos Ativos', value: '4+' },
  ],
  en: [
    { label: 'Responsible Disclosures', value: '30+' },
    { label: 'CVEs / Findings', value: '12+' },
    { label: 'Bug Bounties', value: '30+' },
    { label: 'Years Active', value: '4+' },
  ],
}

export default function About({ lang }) {
  const t = content[lang]
  const s = stats[lang]

  const links = [
    { label: 'GitHub', href: 'https://github.com/Crypt00r', icon: '⌥' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/ygor-costa18', icon: '⌗' },
    { label: 'TryHackMe', href: 'https://tryhackme.com/p/crypt00rr', icon: '⚑' },
    { label: 'Portfolio', href: 'https://github.com/Crypt00r/offensive-security-portfolio', icon: '⌘' },
  ]

  return (
    <section id="about" className="py-24">
      <div className="section-container">
        <p className="text-green-700 text-xs tracking-widest uppercase mb-2">{t.tag}</p>
        <h2 className="text-3xl font-sans font-bold text-neon mb-12 tracking-wider">{t.title}</h2>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-5 text-green-400 text-sm leading-relaxed">
            <p><span className="text-neon">Ygor Costa</span> {t.p1}</p>
            <p>{t.p2}</p>
            <p>{t.p3}</p>
            <div className="mt-6 neon-border p-4 rounded text-xs space-y-1">
              <p><span className="text-green-700">{t.skills}:</span> Web Pentest, OSINT, Recon, AD Attack Simulation</p>
              <p><span className="text-green-700">{t.focus}:</span> Offensive Security, Red Team, Bug Bounty</p>
              <p><span className="text-green-700">{t.langs}:</span> Python, Bash, JavaScript, SQL</p>
              <p><span className="text-green-700">{t.compliance}:</span> CVSS, MITRE ATT&CK, LGPD/GDPR</p>
            </div>
            <div className="flex flex-wrap gap-3 mt-4">
              {links.map(l => (
                <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 border border-green-900 hover:border-neon hover:text-neon text-green-600 px-3 py-1.5 text-xs transition-all duration-200 rounded">
                  <span>{l.icon}</span>{l.label}
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {s.map(stat => (
              <div key={stat.label} className="neon-border bg-panel p-5 rounded text-center">
                <p className="text-3xl font-sans font-bold text-neon">{stat.value}</p>
                <p className="text-green-700 text-xs tracking-widest mt-1 uppercase">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}