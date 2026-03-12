const tools = [
  { name: 'Burp Suite', desc: { pt: 'Teste de segurança web', en: 'Web app security testing' } },
  { name: 'Nmap', desc: { pt: 'Descoberta de rede', en: 'Network discovery & scanning' } },
  { name: 'Metasploit', desc: { pt: 'Framework de exploração', en: 'Exploitation framework' } },
  { name: 'SQLmap', desc: { pt: 'Automação de SQL injection', en: 'SQL injection automation' } },
  { name: 'Gobuster', desc: { pt: 'Brute-force de diretórios', en: 'Directory & DNS brute-force' } },
  { name: 'Amass', desc: { pt: 'Mapeamento de superfície', en: 'Attack surface mapping' } },
  { name: 'Subfinder', desc: { pt: 'Enumeração de subdomínios', en: 'Subdomain enumeration' } },
  { name: 'Wireshark', desc: { pt: 'Análise de protocolo', en: 'Network protocol analysis' } },
  { name: 'Maltego', desc: { pt: 'OSINT e análise de links', en: 'OSINT & link analysis' } },
  { name: 'BloodHound', desc: { pt: 'Mapeamento de AD', en: 'AD attack path mapping' } },
  { name: 'Ffuf', desc: { pt: 'Fuzzing de endpoints', en: 'Web fuzzing & endpoint discovery' } },
  { name: 'Nuclei', desc: { pt: 'Scanner de vulnerabilidades', en: 'Vulnerability template scanner' } },
]

export default function Tools({ lang }) {
  return (
    <section id="tools" className="py-24 bg-panel/30">
      <div className="section-container">
        <p className="text-green-700 text-xs tracking-widest uppercase mb-2">
          {lang === 'pt' ? '// arsenal' : '// arsenal'}
        </p>
        <h2 className="text-3xl font-sans font-bold text-neon mb-12 tracking-wider">
          {lang === 'pt' ? 'FERRAMENTAS' : 'TOOLS'}
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {tools.map((t) => (
            <div key={t.name}
              className="neon-border bg-panel p-4 rounded hover:bg-green-950/20 transition-all duration-200 group cursor-default">
              <div className="flex items-start gap-2">
                <span className="text-green-700 text-xs mt-0.5 group-hover:text-neon transition-colors">▶</span>
                <div>
                  <p className="text-neon font-sans font-semibold text-sm">{t.name}</p>
                  <p className="text-green-700 text-xs mt-0.5">{t.desc[lang]}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}