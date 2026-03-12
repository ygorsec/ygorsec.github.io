const data = {
  pt: [
    {
      role: 'Pentester de Aplicações Web',
      company: 'Freelance / Clientes',
      period: '2021 – Presente',
      items: [
        'Identificação de vulnerabilidades OWASP Top 10',
        'Relatórios detalhados com CVSS scoring',
        'Testes em APIs REST e GraphQL',
      ],
    },
    {
      role: 'Bug Bounty Hunter',
      company: 'HackerOne · Bugcrowd',
      period: '2020 – Presente',
      items: [
        'XSS, IDOR, SQLi em programas públicos',
        'Análise de lógica de negócios',
        'Disclosure responsável com 30+ bounties',
      ],
    },
    {
      role: 'Investigador OSINT',
      company: 'Investigação Digital',
      period: '2022 – Presente',
      items: [
        'Mapeamento de infraestrutura e identidades digitais',
        'Análise de vazamentos de dados',
        'Threat intelligence e footprinting',
      ],
    },
  ],
  en: [
    {
      role: 'Web Application Pentester',
      company: 'Freelance / Clients',
      period: '2021 – Present',
      items: [
        'OWASP Top 10 vulnerability identification',
        'Detailed reports with CVSS scoring',
        'REST and GraphQL API testing',
      ],
    },
    {
      role: 'Bug Bounty Hunter',
      company: 'HackerOne · Bugcrowd',
      period: '2020 – Present',
      items: [
        'XSS, IDOR, SQLi on public programs',
        'Business logic analysis',
        'Responsible disclosure — 30+ bounties',
      ],
    },
    {
      role: 'OSINT Investigator',
      company: 'Digital Investigation',
      period: '2022 – Present',
      items: [
        'Infrastructure and digital identity mapping',
        'Data breach analysis',
        'Threat intelligence and footprinting',
      ],
    },
  ],
}

export default function Experience({ lang }) {
  const xp = data[lang]
  return (
    <section id="experience" className="py-24">
      <div className="section-container">
        <p className="text-green-700 text-xs tracking-widest uppercase mb-2">
          {lang === 'pt' ? '// histórico' : '// log history'}
        </p>
        <h2 className="text-3xl font-sans font-bold text-neon mb-12 tracking-wider">
          {lang === 'pt' ? 'EXPERIÊNCIA' : 'EXPERIENCE'}
        </h2>

        <div className="space-y-6">
          {xp.map((e, i) => (
            <div key={i} className="neon-border bg-panel p-6 rounded relative overflow-hidden">
              <div className="scanline opacity-30" />
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h3 className="text-neon font-sans font-bold text-lg">{e.role}</h3>
                  <p className="text-green-600 text-sm">{e.company}</p>
                </div>
                <span className="text-green-800 text-xs border border-green-900 px-3 py-1 rounded mt-2 md:mt-0 w-fit">
                  {e.period}
                </span>
              </div>
              <ul className="space-y-1">
                {e.items.map((item, j) => (
                  <li key={j} className="text-green-500 text-sm flex gap-2">
                    <span className="text-green-800">//</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}