const data = {
  pt: [
    { icon: '🌐', title: 'Web Pentest', desc: 'Teste completo de aplicações web, APIs e autenticação com relatório CVSS e roadmap de remediação.' },
    { icon: '🔍', title: 'Investigação OSINT', desc: 'Mapeamento de infraestrutura, identidades digitais e exposição pública de ativos.' },
    { icon: '💾', title: 'Análise de Data Breach', desc: 'Verificação de vazamentos, análise de credenciais expostas e risco regulatório (LGPD/GDPR).' },
    { icon: '🗺️', title: 'Análise de Superfície de Ataque', desc: 'Enumeração de subdomínios, portas, serviços e vetores de entrada.' },
    { icon: '🏢', title: 'Simulação AD', desc: 'Simulação de ataques em Active Directory com mapeamento de caminhos via BloodHound.' },
    { icon: '📄', title: 'Pesquisa de Segurança', desc: 'Pesquisa independente com responsible disclosure e relatórios executivos para stakeholders.' },
  ],
  en: [
    { icon: '🌐', title: 'Web Pentest', desc: 'Full web application, API, and authentication testing with CVSS report and remediation roadmap.' },
    { icon: '🔍', title: 'OSINT Investigation', desc: 'Infrastructure mapping, digital identity analysis and public asset exposure.' },
    { icon: '💾', title: 'Data Breach Analysis', desc: 'Breach verification, exposed credential analysis, and regulatory risk (LGPD/GDPR).' },
    { icon: '🗺️', title: 'Attack Surface Analysis', desc: 'Subdomain enumeration, port scanning, service fingerprinting and entry vector mapping.' },
    { icon: '🏢', title: 'AD Attack Simulation', desc: 'Active Directory attack simulation with BloodHound attack path mapping.' },
    { icon: '📄', title: 'Security Research', desc: 'Independent research with responsible disclosure and executive reports for stakeholders.' },
  ],
}

export default function Services({ lang }) {
  const services = data[lang]
  return (
    <section id="services" className="py-24 bg-panel/30">
      <div className="section-container">
        <p className="text-green-700 text-xs tracking-widest uppercase mb-2">// available modules</p>
        <h2 className="text-3xl font-sans font-bold text-neon mb-12 tracking-wider">
          {lang === 'pt' ? 'SERVIÇOS' : 'SERVICES'}
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <div key={i} className="neon-border bg-panel p-5 rounded hover:bg-green-950/20 transition-all duration-200 group">
              <div className="flex items-start gap-4">
                <div className="text-xl w-9 h-9 flex items-center justify-center border border-green-900 rounded group-hover:border-neon transition-colors shrink-0">
                  {s.icon}
                </div>
                <div>
                  <h3 className="text-neon font-sans font-bold text-sm mb-1">{s.title}</h3>
                  <p className="text-green-600 text-xs leading-relaxed">{s.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 neon-border p-5 rounded text-center">
          <p className="text-green-600 text-sm mb-3">
            {lang === 'pt' ? '// pronto para iniciar um engajamento?' : '// ready to start an engagement?'}
          </p>
          <a href="mailto:ygorcostax@outlook.com"
            className="inline-block bg-neon text-black font-sans font-bold px-8 py-3 text-sm tracking-widest uppercase hover:bg-green-400 transition-colors">
            {lang === 'pt' ? 'FALE COMIGO' : 'CONTACT ME'}
          </a>
        </div>
      </div>
    </section>
  )
}