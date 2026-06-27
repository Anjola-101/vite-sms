import { useState, useEffect, useRef } from 'react'
import './App.css'

/* ─── Static data (deterministic, no Math.random so no flicker) ──── */

const PARTICLES = Array.from({ length: 70 }, (_, i) => ({
  id: i,
  x: (i * 137.508) % 100,
  y: (i * 97.317) % 100,
  size: (i % 4) + 1,
  delay: -(i * 0.27) % 9,
  dur: 14 + (i % 12),
  color: i % 3 === 0 ? '#a78bfa' : i % 3 === 1 ? '#22d3ee' : '#f472b6',
  opacity: 0.08 + (i % 6) * 0.055,
}))

const FEATURES = [
  {
    icon: '⚡',
    title: 'Stupid Fast',
    desc: 'Sub-millisecond response times globally. Built on the edge — your users won\'t wait a second.',
    from: 'from-yellow-500',
    to: 'to-orange-500',
    glow: 'rgba(234,179,8,0.15)',
  },
  {
    icon: '🧠',
    title: 'AI-Native',
    desc: 'Not bolted-on. Baked-in. Every feature is powered by adaptive intelligence that learns your stack.',
    from: 'from-violet-500',
    to: 'to-pink-500',
    glow: 'rgba(139,92,246,0.15)',
  },
  {
    icon: '🔐',
    title: 'Zero-Trust Security',
    desc: 'End-to-end encryption, zero-knowledge architecture, and SOC2 Type II. Sleep well at night.',
    from: 'from-cyan-500',
    to: 'to-blue-500',
    glow: 'rgba(6,182,212,0.15)',
  },
  {
    icon: '🌍',
    title: 'Globally Distributed',
    desc: '300+ edge nodes. 99.99% uptime SLA. Your app is everywhere users are, always.',
    from: 'from-emerald-500',
    to: 'to-teal-500',
    glow: 'rgba(16,185,129,0.15)',
  },
  {
    icon: '🔄',
    title: 'Instant Rollbacks',
    desc: 'Deployed a bug? One click. Any deployment in history. We got you.',
    from: 'from-pink-500',
    to: 'to-rose-500',
    glow: 'rgba(236,72,153,0.15)',
  },
  {
    icon: '📊',
    title: 'Real-time Analytics',
    desc: 'Every metric, every event, every user — streamed live. Dashboards that actually make sense.',
    from: 'from-purple-500',
    to: 'to-indigo-500',
    glow: 'rgba(168,85,247,0.15)',
  },
]

const STATS = [
  { value: '99.99%', label: 'Uptime SLA', sub: 'guaranteed' },
  { value: '1.2ms', label: 'P99 Latency', sub: 'global average' },
  { value: '500K+', label: 'Developers', sub: 'and counting' },
  { value: '300+', label: 'Edge Nodes', sub: 'worldwide' },
]

const MARQUEE = ['BLAZING FAST', 'AI-POWERED', 'ZERO CONFIG', 'EDGE-NATIVE', 'OPEN SOURCE', 'TYPESAFE', 'SERVERLESS', 'REAL-TIME']

const TERMINAL_LINES = [
  { prompt: '$', text: 'npx nexus@latest init my-killer-app', color: 'text-violet-300' },
  { prompt: ' ', text: '✓ Scaffolded project in 0.3s', color: 'text-emerald-400' },
  { prompt: ' ', text: '✓ AI optimized your config', color: 'text-emerald-400' },
  { prompt: ' ', text: '✓ Deployed to 300 edge nodes', color: 'text-emerald-400' },
  { prompt: ' ', text: '🚀 Live → nexus.app/my-killer-app', color: 'text-violet-400' },
]

const TESTIMONIALS = [
  { text: 'Nexus cut our deploy time from 12 minutes to 8 seconds. I literally cried.', name: 'Sara K.', role: 'CTO @ Verflow' },
  { text: 'I shipped 3 products in a week using Nexus. My co-founder thought I cloned myself.', name: 'Marcus T.', role: 'Indie Hacker' },
  { text: 'The AI config thing is witchcraft. I haven\'t touched a config file in months.', name: 'Priya M.', role: 'Lead Engineer @ Draftbit' },
]

/* ─── Sub-components ─────────────────────────────────────────────── */

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-[#05050a]/80 backdrop-blur-xl border-b border-white/5 shadow-xl shadow-black/20' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3 animate-slide-down">
          <div className="relative w-9 h-9 rounded-xl bg-linear-to-br from-violet-500 to-pink-500 flex items-center justify-center shadow-lg shadow-violet-500/30">
            <span className="text-white font-black text-base">N</span>
          </div>
          <span className="text-white font-black text-xl tracking-tight">nexus</span>
          <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full bg-violet-500/20 border border-violet-500/30 text-violet-300 text-[10px] font-bold tracking-widest uppercase">
            Beta
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm text-gray-400 animate-slide-down">
          {['Product', 'Docs', 'Pricing', 'Blog', 'Changelog'].map(link => (
            <a key={link} href="#" className="hover:text-white hover:-translate-y-px inline-block transition-all duration-200">
              {link}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3 animate-slide-down">
          <a href="#" className="hidden sm:block text-sm text-gray-400 hover:text-white transition-colors px-3 py-2">
            Sign in
          </a>
          <button className="relative group px-5 py-2.5 text-sm font-bold rounded-xl overflow-hidden">
            <div className="absolute inset-0 bg-linear-to-r from-violet-600 to-pink-600 transition-all duration-300 group-hover:from-violet-500 group-hover:to-pink-500" />
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-linear-to-r from-violet-600 to-pink-600 blur-md transition-opacity duration-300" />
            <span className="relative text-white">Get started free</span>
          </button>
        </div>
      </div>
    </nav>
  )
}

function ParticleField() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {PARTICLES.map(p => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            background: p.color,
            opacity: p.opacity,
            ['--delay' as string]: `${p.delay}s`,
            ['--dur' as string]: `${p.dur}s`,
            ['--p-opacity' as string]: `${p.opacity}`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  )
}

function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 pb-16 overflow-hidden">
      {/* background orbs */}
      <div className="absolute top-1/3 left-1/4 w-125 h-125 rounded-full bg-violet-700/10 blur-[100px] orb-pulse pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-100 h-100 rounded-full bg-pink-700/10 blur-[80px] pointer-events-none" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-75 h-75 rounded-full bg-cyan-700/8 blur-[60px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* badge */}
        <div className="animate-badge inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-violet-500/25 bg-violet-500/10 text-violet-300 text-sm mb-10 cursor-default">
          <span className="flex w-2 h-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-400" />
          </span>
          New: AI Config Assistant is now live →
        </div>

        {/* headline */}
        <h1 className="font-black leading-none tracking-tight mb-8">
          <span
            className="block text-white text-6xl sm:text-7xl md:text-[100px] animate-slide-up"
            style={{ animationDelay: '0.1s' }}
          >
            Build the
          </span>
          <span
            className="block text-7xl sm:text-8xl md:text-[110px] gradient-text animate-slide-up"
            style={{ animationDelay: '0.2s' }}
          >
            future.
          </span>
          <span
            className="block text-white text-6xl sm:text-7xl md:text-[100px] animate-slide-up"
            style={{ animationDelay: '0.3s' }}
          >
            Ship it
          </span>
          <span
            className="block text-7xl sm:text-8xl md:text-[110px] gradient-text-2 animate-slide-up"
            style={{ animationDelay: '0.4s' }}
          >
            yesterday.
          </span>
        </h1>

        <p
          className="text-gray-400 text-xl md:text-2xl max-w-2xl mx-auto mb-12 leading-relaxed animate-slide-up"
          style={{ animationDelay: '0.55s' }}
        >
          The developer platform that moves at the speed of thought.
          Zero config. Infinite scale. <span className="text-white">Stupidly simple.</span>
        </p>

        {/* CTAs */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20 animate-slide-up"
          style={{ animationDelay: '0.7s' }}
        >
          <button className="group relative w-full sm:w-auto px-8 py-4 text-lg font-bold rounded-2xl overflow-hidden">
            <div className="absolute inset-0 bg-linear-to-r from-violet-600 via-purple-600 to-pink-600" />
            <div className="absolute inset-0 opacity-0 group-hover:opacity-60 transition-opacity duration-500 bg-linear-to-r from-violet-600 to-pink-600 blur-xl" />
            <span className="relative text-white flex items-center justify-center gap-2">
              Start building — it's free
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
          </button>
          <button className="group w-full sm:w-auto px-8 py-4 text-lg font-semibold rounded-2xl border border-white/10 hover:border-violet-500/40 hover:bg-white/5 transition-all duration-300 text-gray-300 hover:text-white flex items-center justify-center gap-2">
            <span className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-sm group-hover:bg-violet-500/20 transition-colors duration-300">▶</span>
            Watch the 90-second demo
          </button>
        </div>

        {/* Terminal */}
        <div
          className="terminal-card rounded-2xl overflow-hidden max-w-2xl mx-auto animate-slide-up border-glow"
          style={{ animationDelay: '0.9s' }}
        >
          {/* title bar */}
          <div className="px-5 py-3 flex items-center gap-2 border-b border-white/5 bg-white/2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/60 hover:bg-red-500 transition-colors cursor-default" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/60 hover:bg-yellow-500 transition-colors cursor-default" />
              <div className="w-3 h-3 rounded-full bg-green-500/60 hover:bg-green-500 transition-colors cursor-default" />
            </div>
            <div className="flex-1 flex items-center justify-center">
              <span className="text-xs text-gray-600 font-mono">nexus — zsh — 80×24</span>
            </div>
            {/* scanline effect */}
            <div className="relative overflow-hidden w-4 h-4 opacity-30">
              <div className="scanline absolute inset-x-0 h-0.5 bg-linear-to-r from-transparent via-violet-400 to-transparent" />
            </div>
          </div>

          {/* content */}
          <div className="p-6 font-mono text-sm text-left space-y-2.5 bg-linear-to-b from-transparent to-violet-950/10">
            {TERMINAL_LINES.map((line, i) => (
              <div key={i} className={`terminal-line flex gap-3 ${line.color}`}>
                <span className="text-gray-600 select-none">{line.prompt}</span>
                {i === 0 ? (
                  <span className="typing-text">{line.text}</span>
                ) : (
                  <span>{line.text}</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* social proof */}
        <div
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 text-gray-500 text-sm animate-fade-in"
          style={{ animationDelay: '1.5s' }}
        >
          <div className="flex -space-x-2">
            {['🧑‍💻', '👩‍💻', '🧑‍🎨', '👨‍🔬', '🧑‍🚀'].map((emoji, i) => (
              <div key={i} className="w-8 h-8 rounded-full bg-linear-to-br from-violet-800 to-pink-800 border-2 border-[#05050a] flex items-center justify-center text-sm">
                {emoji}
              </div>
            ))}
          </div>
          <span>Joined by <span className="text-white font-semibold">500,000+</span> developers this month</span>
          <div className="flex items-center gap-1 text-yellow-400">
            {'★★★★★'.split('').map((s, i) => <span key={i}>{s}</span>)}
            <span className="text-gray-500 ml-1">5.0</span>
          </div>
        </div>
      </div>

      {/* scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in" style={{ animationDelay: '2s' }}>
        <span className="text-gray-600 text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-6 h-10 rounded-full border-2 border-white/10 flex items-start justify-center pt-1.5">
          <div className="w-1.5 h-2.5 rounded-full bg-violet-400/60 scroll-dot" />
        </div>
      </div>
    </section>
  )
}

function Marquee() {
  const doubled = [...MARQUEE, ...MARQUEE]
  return (
    <div className="py-7 border-y border-white/5 overflow-hidden relative">
      <div className="absolute inset-y-0 left-0 w-32 bg-linear-to-r from-[#05050a] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-32 bg-linear-to-l from-[#05050a] to-transparent z-10 pointer-events-none" />
      <div className="marquee-track flex gap-10 whitespace-nowrap items-center">
        {doubled.map((word, i) => (
          <span key={i} className="flex items-center gap-10 text-gray-600 font-black text-sm tracking-[0.25em] uppercase select-none shrink-0 hover:text-gray-400 transition-colors duration-300 cursor-default">
            {word}
            <span className="gradient-text-sm w-1.5 h-1.5 rounded-full bg-violet-500 inline-block" />
          </span>
        ))}
      </div>
    </div>
  )
}

function Features() {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.06)_0%,transparent_60%)] pointer-events-none" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <p className="gradient-text-sm text-sm font-bold tracking-[0.2em] uppercase mb-5 animate-fade-in">Why Developers Choose Nexus</p>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6">
            Everything you need.<br />
            <span className="gradient-text">Nothing you don't.</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto leading-relaxed">
            We obsessed over developer experience so you can obsess over your product. Every feature is deliberate.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f, i) => (
            <div
              key={i}
              className="feature-card group rounded-2xl p-8 cursor-default relative overflow-hidden"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                style={{ background: `radial-gradient(circle at bottom right, ${f.glow}, transparent 70%)` }}
              />
              <div className="relative z-10">
                <div className="text-4xl mb-5 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 inline-block">
                  {f.icon}
                </div>
                <h3 className="text-white text-lg font-bold mb-3 group-hover:gradient-text transition-colors">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed group-hover:text-gray-400 transition-colors duration-300">{f.desc}</p>
              </div>
              <div className={`absolute bottom-0 left-0 right-0 h-px bg-linear-to-r ${f.from} ${f.to} opacity-0 group-hover:opacity-60 transition-opacity duration-500`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Stats() {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="glass-card rounded-3xl p-12 md:p-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.12)_0%,transparent_65%)] pointer-events-none" />
          <div className="absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-violet-500/50 to-transparent" />
          <div className="absolute bottom-0 inset-x-0 h-px bg-linear-to-r from-transparent via-pink-500/30 to-transparent" />

          <div className="relative grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
            {STATS.map((s, i) => (
              <div
                key={i}
                className={`group transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                <div className="text-4xl md:text-5xl font-black gradient-text mb-2 group-hover:scale-110 transition-transform duration-300 cursor-default">
                  {s.value}
                </div>
                <div className="text-white text-sm font-semibold mb-1">{s.label}</div>
                <div className="text-gray-600 text-xs uppercase tracking-wider">{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(236,72,153,0.06)_0%,transparent_60%)] pointer-events-none" />
      <div className="max-w-6xl mx-auto">
        <p className="gradient-text-sm text-sm font-bold tracking-[0.2em] uppercase text-center mb-4">What Devs Say</p>
        <h2 className="text-4xl md:text-5xl font-black text-white text-center mb-16">
          Don't take our word for it.<br />
          <span className="gradient-text-2">Take theirs.</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="glass-card rounded-2xl p-8 relative group hover:border-violet-500/20 transition-all duration-500 cursor-default">
              <div className="absolute top-0 left-8 -translate-y-1/2 text-5xl text-violet-500/30 font-black leading-none select-none group-hover:text-violet-500/50 transition-colors">"</div>
              <p className="text-gray-300 text-base leading-relaxed mb-6 pt-4">
                {t.text}
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-linear-to-br from-violet-600 to-pink-600 flex items-center justify-center text-white font-black text-sm">
                  {t.name[0]}
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">{t.name}</div>
                  <div className="text-gray-500 text-xs">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CTA() {
  return (
    <section className="py-32 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.15)_0%,transparent_65%)] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-75 rounded-full bg-violet-700/10 blur-[80px] pointer-events-none orb-pulse" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <p className="gradient-text-sm text-sm font-bold tracking-[0.2em] uppercase mb-6">Start today</p>
        <h2 className="text-6xl md:text-7xl lg:text-8xl font-black text-white mb-8 leading-tight">
          Ready to go<br />
          <span className="gradient-text">supersonic?</span>
        </h2>
        <p className="text-gray-400 text-xl mb-12 max-w-lg mx-auto leading-relaxed">
          Join half a million developers shipping with confidence.
          No credit card. No vendor lock-in. <span className="text-white">Just vibes and velocity.</span>
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <button className="group relative w-full sm:w-auto px-10 py-5 text-xl font-black rounded-2xl overflow-hidden">
            <div className="absolute inset-0 bg-linear-to-r from-violet-600 via-purple-600 to-pink-600" />
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-linear-to-r from-violet-600 to-pink-600 blur-2xl" />
            <span className="relative text-white flex items-center justify-center gap-2">
              Launch your first app — free forever
              <span className="group-hover:rotate-12 transition-transform duration-300 inline-block">🚀</span>
            </span>
          </button>
        </div>

        <p className="text-gray-600 text-sm">
          Free tier includes 3 projects, 100K req/month, and unlimited collaborators.
        </p>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-white/5 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start justify-between gap-12 mb-16">
          <div className="max-w-xs">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-xl bg-linear-to-br from-violet-500 to-pink-500 flex items-center justify-center">
                <span className="text-white font-black text-sm">N</span>
              </div>
              <span className="text-white font-black text-lg">nexus</span>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              The developer platform for teams that refuse to be slow.
            </p>
          </div>

          {[
            { title: 'Product', links: ['Features', 'Pricing', 'Changelog', 'Roadmap'] },
            { title: 'Developers', links: ['Docs', 'API Reference', 'CLI', 'SDKs'] },
            { title: 'Company', links: ['Blog', 'Careers', 'About', 'Contact'] },
          ].map(col => (
            <div key={col.title}>
              <h4 className="text-white font-semibold text-sm mb-4">{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map(link => (
                  <li key={link}>
                    <a href="#" className="text-gray-500 text-sm hover:text-white transition-colors duration-200">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-sm">© 2026 Nexus Inc. Built with excessive coffee ☕ and unhealthy passion.</p>
          <div className="flex items-center gap-6 text-gray-600 text-sm">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Security</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ─── Root App ───────────────────────────────────────────────────── */

export default function App() {
  const orbRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fn = (e: MouseEvent) => {
      if (orbRef.current) {
        orbRef.current.style.left = `${e.clientX}px`
        orbRef.current.style.top = `${e.clientY}px`
      }
    }
    window.addEventListener('mousemove', fn)
    return () => window.removeEventListener('mousemove', fn)
  }, [])

  return (
    <div className="min-h-screen bg-[#05050a] text-white overflow-x-hidden">
      <ParticleField />
      <div ref={orbRef} className="mouse-orb" />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Features />
        <Stats />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
