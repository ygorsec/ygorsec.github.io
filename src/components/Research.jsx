import { useState } from 'react'

const makeCases = (lang) => [
  {
    id: '001',
    title: lang === 'pt' ? 'Investigação OSINT — Infraestrutura de Fraude' : 'OSINT Fraud Infrastructure Investigation',
    type: 'OSINT Investigation',
    risk: 'HIGH',
    year: '2025',
    summary: lang === 'pt'
      ? 'Investigação real envolvendo infraestrutura de pagamento PIX maliciosa direcionada a usuários de marketplace no Brasil.'
      : 'Real-world fraud investigation involving malicious PIX payment infrastructure targeting marketplace users in Brazil.',
    capabilities: lang === 'pt' ? [
      'Mapeamento de infraestrutura (DNS, WHOIS, análise de registrador)',
      'Identificação de mascaramento via CDN',
      'Extração forense de artefatos JWT',
      'Pivotamento em fluxo de pagamentos e compilação de IOCs',
      'Metodologia de preservação de evidências',
      'Relatório executivo pronto para escalonamento',
    ] : [
      'Infrastructure mapping (DNS, WHOIS, registrar analysis)',
      'CDN masking identification and bypass',
      'JWT forensic artifact extraction',
      'Payment flow pivoting and IOC compilation',
      'Evidence preservation methodology',
      'Escalation-ready executive reporting',
    ],
    methodology: lang === 'pt'
      ? 'Investigação OSINT passiva — sem exploração ativa. Todos os achados obtidos por técnicas de inteligência de fontes abertas e análise forense de artefatos.'
      : 'Passive OSINT Investigation — no active exploitation performed. All findings obtained through open-source intelligence techniques and forensic artifact analysis.',
    impact: lang === 'pt'
      ? 'Identificada infraestrutura de fraude ativa capaz de redirecionar transações financeiras. IOCs compilados e documentados para equipes de resposta a incidentes.'
      : 'Identified active fraud infrastructure capable of redirecting financial transactions. IOCs compiled and documented for incident response teams.',
    tags: ['OSINT', 'WHOIS', 'DNS', 'JWT', 'Fraud Detection', 'PIX'],
    engagementType: lang === 'pt' ? 'Pesquisa Independente' : 'Independent Research',
    disclosure: lang === 'pt' ? 'Achados documentados para escalonamento responsável. Nenhum dado sensível exposto.' : 'Findings documented for responsible escalation. No sensitive data exposed.',
  },
  {
    id: '002',
    title: lang === 'pt' ? 'Avaliação de Segurança Web' : 'Web Application Security Assessment',
    type: 'Web Pentest',
    risk: 'CRITICAL',
    year: '2025',
    summary: lang === 'pt'
      ? 'Avaliação autorizada de aplicação web demonstrando cadeia de exploração, do acesso inicial à exposição de dados críticos de negócio.'
      : 'Authorized web application security assessment demonstrating chained vulnerability exploitation, from initial access to business-critical data exposure.',
    capabilities: lang === 'pt' ? [
      'Broken Access Control — exploração e validação de IDOR',
      'Cross-Site Scripting persistente (XSS) com cadeia de impacto',
      'Má configuração de validação JWT — falsificação de token',
      'Bypass de rate limiting em endpoints de autenticação',
      'Scoring CVSS e classificação de impacto de negócio',
      'Entrega de roadmap estruturado de remediação',
    ] : [
      'Broken Access Control — IDOR exploitation and validation',
      'Stored Cross-Site Scripting (XSS) with impact chain',
      'JWT validation misconfiguration — token forgery',
      'Rate limiting bypass on authentication endpoints',
      'CVSS scoring and business impact classification',
      'Structured remediation roadmap delivery',
    ],
    methodology: lang === 'pt'
      ? 'Teste manual alinhado ao OWASP Testing Guide. Cada achado validado individualmente e depois encadeado para demonstrar caminhos realistas de ataque.'
      : 'Manual testing aligned with OWASP Testing Guide. Each finding validated independently and then chained to demonstrate realistic attacker paths.',
    impact: lang === 'pt'
      ? 'Cenário de cadeia de vulnerabilidades demonstrou potencial para acesso cross-account, execução persistente do lado cliente e bypass de autenticação — classificado como risco CRÍTICO.'
      : 'Chained vulnerability scenario demonstrated potential for cross-account data access, persistent client-side execution, and authentication bypass — classified as CRITICAL business risk.',
    tags: ['OWASP', 'IDOR', 'XSS', 'JWT', 'Auth Bypass', 'CVSS'],
    engagementType: lang === 'pt' ? 'Avaliação Autorizada' : 'Authorized Assessment',
    disclosure: lang === 'pt' ? 'Relatório técnico completo com roadmap de remediação entregue ao stakeholder.' : 'Full technical report with remediation roadmap delivered to stakeholder.',
  },
  {
    id: '003',
    title: lang === 'pt' ? 'Simulação de Ataque em Active Directory' : 'Active Directory Attack Path Simulation',
    type: 'Red Team Simulation',
    risk: 'HIGH',
    year: '2026',
    summary: lang === 'pt'
      ? 'Simulação controlada modelando movimentação lateral e escalonamento de privilégios em ambiente Active Directory mal configurado.'
      : 'Controlled lab simulation modeling realistic attacker lateral movement and privilege escalation within a misconfigured Active Directory environment.',
    capabilities: lang === 'pt' ? [
      'Enumeração LDAP e mapeamento de objetos AD',
      'Análise e visualização de caminhos de ataque com BloodHound',
      'Identificação de exposição a Kerberoasting',
      'Modelagem de abuso de contas de serviço',
      'Caminho de escalonamento de privilégios até Domain Admin',
      'Alinhamento com técnicas do MITRE ATT&CK',
    ] : [
      'LDAP enumeration and AD object mapping',
      'BloodHound attack path analysis and visualization',
      'Kerberoasting exposure identification',
      'Service account abuse modeling',
      'Privilege escalation path to Domain Admin',
      'MITRE ATT&CK technique alignment',
    ],
    methodology: lang === 'pt'
      ? 'Simulação completa em ambiente isolado. Caminhos de ataque modelados desde acesso com baixo privilégio até comprometimento do domínio. Lacunas defensivas mapeadas contra o MITRE ATT&CK.'
      : 'Full simulation in isolated lab environment. Attack paths modeled from initial low-privilege access to domain compromise. Defensive gaps mapped against MITRE ATT&CK framework.',
    impact: lang === 'pt'
      ? 'Caminho viável demonstrado de conta de usuário padrão até controle de domínio por meio de contas de serviço mal configuradas. Achados incluem remediação priorizada para cada segmento.'
      : 'Demonstrated viable path from standard user account to domain-level control through misconfigured service accounts. Findings include prioritized remediation for each attack path segment.',
    tags: ['Active Directory', 'BloodHound', 'Kerberoasting', 'MITRE ATT&CK', 'Lateral Movement'],
    engagementType: lang === 'pt' ? 'Simulação em Lab' : 'Lab Simulation',
    disclosure: lang === 'pt' ? 'Ambiente controlado — nenhum sistema de produção envolvido.' : 'Controlled environment — no production systems involved.',
  },
  {
    id: '004',
    title: lang === 'pt' ? 'Responsible Disclosure — Pesquisa Multi-Setor' : 'Responsible Disclosure — Multi-Sector Research',
    type: 'Responsible Disclosure',
    risk: 'MULTIPLE',
    year: '2024–2026',
    summary: lang === 'pt'
      ? '30+ relatórios de divulgação responsável submetidos a organizações brasileiras em múltiplos setores após pesquisa independente identificando exposições de configuração e riscos de superfície de ataque.'
      : '30+ responsible disclosure reports submitted to Brazilian organizations across multiple sectors after independent security research identifying configuration exposures and attack surface risks.',
    capabilities: lang === 'pt' ? [
      'Enumeração de superfície de ataque em infraestruturas públicas',
      'Detecção de exposição de configuração sensível',
      'Identificação de subdomain takeover',
      'Análise de exposição de dados sensíveis',
      'Redação de relatórios profissionais de divulgação',
      'Coordenação responsável com organizações afetadas',
    ] : [
      'Attack surface enumeration on public infrastructures',
      'Sensitive configuration exposure detection',
      'Subdomain takeover identification',
      'Sensitive data exposure analysis',
      'Professional disclosure report writing',
      'Responsible coordination with affected organizations',
    ],
    methodology: lang === 'pt'
      ? 'Pesquisa independente passiva e semi-ativa em infraestrutura acessível publicamente. Todos os achados reportados diretamente a contatos de segurança ou TI das organizações afetadas antes de qualquer divulgação pública.'
      : 'Independent passive and semi-active research on publicly accessible infrastructure. All findings reported directly to security or IT contacts of affected organizations before any public disclosure.',
    impact: lang === 'pt'
      ? 'Relatórios submetidos a setores incluindo portais governamentais, tecnologia corporativa, setor industrial, plataformas de food service e infraestrutura de saúde. Múltiplos reconhecimentos recebidos.'
      : 'Reports submitted to sectors including government portals, corporate technology, industrial sector, food service platforms, and healthcare infrastructure. Multiple acknowledgments received.',
    tags: ['Responsible Disclosure', 'OSINT', 'Recon', 'Attack Surface', 'Government', 'Multi-Sector'],
    engagementType: lang === 'pt' ? 'Pesquisa Independente' : 'Independent Research',
    disclosure: lang === 'pt' ? 'Todas as vulnerabilidades reportadas com responsabilidade. Nenhuma exploração realizada. Nenhum dado exfiltrado.' : 'All vulnerabilities reported responsibly. No exploitation performed. No data exfiltrated.',
    highlights: lang === 'pt' ? [
      'Infraestrutura governamental brasileira',
      'Empresas do setor industrial',
      'Provedores de tecnologia corporativa',
      'Plataformas de food service',
      'Organizações de saúde',
      '+ 25 outras infraestruturas',
    ] : [
      'Brazilian government infrastructure',
      'Industrial sector companies',
      'Corporate technology providers',
      'Food service platforms',
      'Healthcare organizations',
      '+ 25 other infrastructures',
    ],
  },
]

const riskBadge = {
  CRITICAL: 'bg-red-950/60 text-red-400 border border-red-800',
  HIGH: 'bg-yellow-950/60 text-yellow-400 border border-yellow-800',
  MULTIPLE: 'bg-green-950/60 text-neon border border-green-800',
}

export default function Research({ lang }) {
  const [open, setOpen] = useState(null)
  const cases = makeCases(lang)

  const labels = {
    pt: {
      tag: '// estudos de caso & divulgações',
      title: 'PESQUISA',
      subtitle: 'Engajamentos de segurança e pesquisa independente. Detalhes sensíveis removidos. Metodologia, impacto e estrutura de achados preservados para revisão técnica.',
      exec: '// sumário executivo',
      caps: '// capacidades demonstradas',
      method: '// metodologia',
      impact: '// impacto de negócio',
      targets: '// setores pesquisados',
      stats: [
        { v: '30+', l: 'Divulgações Responsáveis' },
        { v: 'CRITICAL', l: 'Maior Risco Encontrado' },
        { v: '4+', l: 'Anos de Pesquisa' },
        { v: 'MITRE', l: 'ATT&CK Alinhado' },
      ],
    },
    en: {
      tag: '// case studies & disclosures',
      title: 'RESEARCH',
      subtitle: 'Security engagements and independent research. All sensitive details redacted. Methodology, impact, and findings structure preserved for technical review.',
      exec: '// executive summary',
      caps: '// capabilities demonstrated',
      method: '// methodology',
      impact: '// business impact',
      targets: '// sectors researched',
      stats: [
        { v: '30+', l: 'Responsible Disclosures' },
        { v: 'CRITICAL', l: 'Highest Risk Found' },
        { v: '4+', l: 'Years Research' },
        { v: 'MITRE', l: 'ATT&CK Aligned' },
      ],
    },
  }

  const lb = labels[lang]

  return (
    <section id="research" className="py-24">
      <div className="section-container">
        <p className="text-green-700 text-xs tracking-widest uppercase mb-2">{lb.tag}</p>
        <h2 className="text-3xl font-sans font-bold text-neon mb-4 tracking-wider">{lb.title}</h2>
        <p className="text-green-600 text-sm mb-12 max-w-2xl">{lb.subtitle}</p>

        <div className="space-y-4">
          {cases.map((c) => (
            <div key={c.id} className="neon-border bg-panel rounded overflow-hidden">
              <button
                className="w-full text-left p-5 flex items-start justify-between gap-4 hover:bg-green-950/10 transition-colors"
                onClick={() => setOpen(open === c.id ? null : c.id)}
              >
                <div className="flex items-start gap-4 flex-1 min-w-0">
                  <span className="text-green-800 text-xs font-mono mt-0.5 shrink-0">#{c.id}</span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="text-neon font-sans font-bold text-base">{c.title}</h3>
                      <span className={`text-xs px-2 py-0.5 rounded font-mono ${riskBadge[c.risk]}`}>{c.risk}</span>
                    </div>
                    <p className="text-green-600 text-xs">{c.type} · {c.year} · {c.engagementType}</p>
                  </div>
                </div>
                <span className={`text-green-600 text-lg transition-transform duration-200 shrink-0 ${open === c.id ? 'rotate-180' : ''}`}>▾</span>
              </button>

              {open === c.id && (
                <div className="border-t border-green-900 p-5 space-y-6 text-sm">
                  <div>
                    <p className="text-green-700 text-xs uppercase tracking-widest mb-2">{lb.exec}</p>
                    <p className="text-green-400 leading-relaxed">{c.summary}</p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-green-700 text-xs uppercase tracking-widest mb-2">{lb.caps}</p>
                      <ul className="space-y-1">
                        {c.capabilities.map((cap, i) => (
                          <li key={i} className="text-green-500 flex gap-2">
                            <span className="text-green-800 shrink-0">▸</span>{cap}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <p className="text-green-700 text-xs uppercase tracking-widest mb-2">{lb.method}</p>
                        <p className="text-green-500 leading-relaxed">{c.methodology}</p>
                      </div>
                      <div>
                        <p className="text-green-700 text-xs uppercase tracking-widest mb-2">{lb.impact}</p>
                        <p className="text-green-500 leading-relaxed">{c.impact}</p>
                      </div>
                    </div>
                  </div>

                  {c.highlights && (
                    <div>
                      <p className="text-green-700 text-xs uppercase tracking-widest mb-2">{lb.targets}</p>
                      <div className="flex flex-wrap gap-2">
                        {c.highlights.map((h, i) => (
                          <span key={i} className="text-xs border border-green-900 text-green-600 px-2 py-1 rounded font-mono">{h}</span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-t border-green-900 pt-4">
                    <div className="flex flex-wrap gap-2">
                      {c.tags.map((tag, i) => (
                        <span key={i} className="text-xs bg-green-950/40 text-green-700 px-2 py-0.5 rounded">{tag}</span>
                      ))}
                    </div>
                    <p className="text-green-800 text-xs italic shrink-0">⚑ {c.disclosure}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
          {lb.stats.map(s => (
            <div key={s.l} className="border border-green-900 p-4 rounded text-center">
              <p className="text-neon font-sans font-bold text-lg">{s.v}</p>
              <p className="text-green-700 text-xs mt-1">{s.l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}