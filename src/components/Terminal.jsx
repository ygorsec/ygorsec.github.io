import { useState, useRef, useEffect } from 'react'

const ui = {
  pt: {
    placeholder: 'digite um comando...',
    hint: 'tente: scan google.com · osint alvo.com · exploit servidor.io · whoami · help',
    cleared: 'Terminal limpo.',
    notFound: (cmd) => `comando não encontrado: ${cmd}. Digite "help".`,
  },
  en: {
    placeholder: 'type a command...',
    hint: 'try: scan google.com · osint target.com · exploit server.io · whoami · help',
    cleared: 'Terminal cleared.',
    notFound: (cmd) => `command not found: ${cmd}. Type "help".`,
  },
}

const cmdHelp = {
  pt: [
    '  scan <alvo>      — varredura de portas',
    '  osint <alvo>     — reconhecimento OSINT',
    '  exploit <alvo>   — verificação de vulnerabilidades',
    '  whoami           — identificar operador',
    '  clear            — limpar terminal',
  ],
  en: [
    '  scan <target>    — port scan',
    '  osint <target>   — OSINT recon',
    '  exploit <target> — vulnerability check',
    '  whoami           — identify operator',
    '  clear            — clear terminal',
  ],
}

const cmdWhoami = {
  pt: ['ygor@offensive-sec', 'alias: Crypt0r', 'função: operador red team', 'acesso: root'],
  en: ['ygor@offensive-sec', 'alias: Crypt0r', 'role: red team operator', 'clearance: root'],
}

function runScan(target, lang) {
  return lang === 'pt' ? [
    `[*] Iniciando varredura em ${target}...`,
    '[*] Resolvendo hostname...', '',
    'PORTA     ESTADO  SERVIÇO',
    '22/tcp    aberta  ssh',
    '80/tcp    aberta  http',
    '443/tcp   aberta  https',
    '8080/tcp  aberta  http-proxy', '',
    '[!] Vulnerabilidade detectada: OpenSSL desatualizado na porta 443',
    '[+] Varredura concluída.',
  ] : [
    `[*] Initializing scan on ${target}...`,
    '[*] Resolving hostname...', '',
    'PORT      STATE   SERVICE',
    '22/tcp    open    ssh',
    '80/tcp    open    http',
    '443/tcp   open    https',
    '8080/tcp  open    http-proxy', '',
    '[!] Vulnerability detected: Outdated OpenSSL on port 443',
    '[+] Scan complete.',
  ]
}

function runOsint(target, lang) {
  return lang === 'pt' ? [
    `[*] Iniciando reconhecimento OSINT em ${target}...`,
    '[*] Consultando registros DNS...', '',
    'Subdomínios encontrados:',
    `  api.${target}`, `  admin.${target}`, `  dev.${target}`, '',
    '[*] Verificando bases de dados de vazamentos...',
    '[!] 3 endereços de email expostos em vazamentos conhecidos.',
    '[+] OSINT concluído.',
  ] : [
    `[*] Starting OSINT recon on ${target}...`,
    '[*] Querying DNS records...', '',
    'Subdomains found:',
    `  api.${target}`, `  admin.${target}`, `  dev.${target}`, '',
    '[*] Checking breach databases...',
    '[!] 3 email addresses exposed in known breaches.',
    '[+] OSINT complete.',
  ]
}

function runExploit(target, lang) {
  return lang === 'pt' ? [
    `[*] Verificando vulnerabilidades em ${target}...`, '',
    'CVE-2023-4911  CRÍTICO  glibc buffer overflow',
    'CVE-2023-0386  ALTO     OverlayFS priv esc',
    'CVE-2021-4034  ALTO     Polkit local priv esc', '',
    '[!] 3 achados críticos. Gerando relatório...',
    '[+] Relatório salvo em /tmp/report.pdf',
  ] : [
    `[*] Scanning ${target} for vulnerabilities...`, '',
    'CVE-2023-4911  CRITICAL  glibc buffer overflow',
    'CVE-2023-0386  HIGH      OverlayFS privilege escalation',
    'CVE-2021-4034  HIGH      Polkit local privilege esc.', '',
    '[!] 3 critical findings. Generating report...',
    '[+] Report saved to /tmp/report.pdf',
  ]
}

export default function Terminal({ lang }) {
  const t = ui[lang]

  const [history, setHistory] = useState([
    { type: 'system', text: 'Offensive Security Terminal v1.0 — Crypt0r' },
    { type: 'system', text: lang === 'pt' ? 'Digite "help" para ver os comandos disponíveis.' : 'Type "help" for available commands.' },
    { type: 'system', text: '' },
  ])
  const [input, setInput] = useState('')

  // Refs
  const outputRef = useRef(null)   // the scrollable div — scroll INSIDE it only
  const inputRef = useRef(null)

  // Scroll only the terminal output box, never the page
  useEffect(() => {
    const el = outputRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [history])

  const handleCommand = (cmd) => {
    const parts = cmd.trim().split(' ')
    const base = parts[0].toLowerCase()
    const arg = parts[1] || 'target.com'
    const newEntries = [{ type: 'input', text: cmd }]

    if (base === 'clear') {
      setHistory([{ type: 'system', text: t.cleared }])
      return
    } else if (base === 'help') {
      cmdHelp[lang].forEach(l => newEntries.push({ type: 'output', text: l }))
    } else if (base === 'whoami') {
      cmdWhoami[lang].forEach(l => newEntries.push({ type: 'output', text: l }))
    } else if (base === 'scan') {
      runScan(arg, lang).forEach(l => newEntries.push({ type: 'output', text: l }))
    } else if (base === 'osint') {
      runOsint(arg, lang).forEach(l => newEntries.push({ type: 'output', text: l }))
    } else if (base === 'exploit') {
      runExploit(arg, lang).forEach(l => newEntries.push({ type: 'output', text: l }))
    } else {
      newEntries.push({ type: 'error', text: t.notFound(base) })
    }

    setHistory(h => [...h, ...newEntries])
  }

  return (
    <section id="terminal" className="py-24">
      <div className="section-container">
        <p className="text-green-700 text-xs tracking-widest uppercase mb-2">// interactive shell</p>
        <h2 className="text-3xl font-sans font-bold text-neon mb-8 tracking-wider">TERMINAL</h2>

        <div
          className="neon-border rounded overflow-hidden"
          onClick={() => inputRef.current?.focus()}
        >
          {/* Title bar */}
          <div className="bg-panel border-b border-green-900 px-4 py-2 flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500/70" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
            <span className="w-3 h-3 rounded-full bg-green-500/70" />
            <span className="text-green-700 text-xs ml-2 font-mono">root@crypt0r:~# bash</span>
          </div>

          {/* Output — scroll happens HERE, not on the page */}
          <div
            ref={outputRef}
            className="bg-black/60 p-5 text-sm space-y-0.5"
            style={{ height: '320px', overflowY: 'auto', overflowX: 'hidden' }}
          >
            {history.map((line, i) => (
              <div key={i}>
                {line.type === 'input' && (
                  <p className="text-green-400">
                    <span className="text-green-700">root@crypt0r:~$ </span>{line.text}
                  </p>
                )}
                {line.type === 'output' && (
                  <p className="text-green-600 pl-4 font-mono">{line.text || '\u00A0'}</p>
                )}
                {line.type === 'system' && (
                  <p className="text-green-800 font-mono">{line.text || '\u00A0'}</p>
                )}
                {line.type === 'error' && (
                  <p className="text-red-400 pl-4 font-mono">{line.text}</p>
                )}
              </div>
            ))}
          </div>

          {/* Input line */}
          <div className="bg-black/60 border-t border-green-900 px-5 py-3 flex items-center gap-2">
            <span className="text-green-700 text-sm whitespace-nowrap font-mono">root@crypt0r:~$</span>
            <input
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter' && input.trim()) {
                  handleCommand(input.trim())
                  setInput('')
                }
              }}
              className="flex-1 bg-transparent text-neon text-sm outline-none caret-neon placeholder-green-900 font-mono"
              placeholder={t.placeholder}
              autoComplete="off"
              spellCheck="false"
            />
            <span className="cursor-blink text-neon text-sm">█</span>
          </div>
        </div>

        <p className="text-green-800 text-xs mt-3 text-center font-mono">{t.hint}</p>
      </div>
    </section>
  )
}