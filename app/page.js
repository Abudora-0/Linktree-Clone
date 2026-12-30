"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"

const features = [
  {
    emoji: "🔗",
    bg: "#ffe3e8",
    accent: "#ff5d73",
    title: "One link for everything",
    desc: "Share your Instagram, TikTok, Twitter, website, store, and more, all from a single link.",
  },
  {
    emoji: "⏱️",
    bg: "#fff1d6",
    accent: "#e2a71d",
    title: "Set up in minutes",
    desc: "Claim your handle, add your links, set a profile picture, and your page is live instantly.",
  },
  {
    emoji: "🌍",
    bg: "#e0f7ee",
    accent: "#2ba884",
    title: "No account needed",
    desc: "No sign up and no password. Pick a handle, build your page, and share it.",
  },
]

const mockLinks = [
  { label: "My Instagram", bg: "#ff5d73" },
  { label: "New video 🎬", bg: "#ffc94d" },
  { label: "Shop my prints", bg: "#4fd1a5" },
  { label: "Portfolio", bg: "#5ec8f2" },
]

const templates = [
  {
    name: "Candy",
    bg: "#ffe3e8",
    avatarBg: "#ff5d73",
    links: [{ bg: "#ff5d73" }, { bg: "#ffc94d" }, { bg: "#3b2f4a" }],
  },
  {
    name: "Ocean",
    bg: "#e3f3fc",
    avatarBg: "#5ec8f2",
    links: [{ bg: "#5ec8f2" }, { bg: "#3b2f4a" }, { bg: "#4fd1a5" }],
  },
  {
    name: "Mint",
    bg: "#e0f7ee",
    avatarBg: "#4fd1a5",
    links: [{ bg: "#4fd1a5" }, { bg: "#ffc94d" }, { bg: "#3b2f4a" }],
  },
  {
    name: "Lilac",
    bg: "#f3ecfe",
    avatarBg: "#b79ef7",
    links: [{ bg: "#b79ef7" }, { bg: "#ff5d73" }, { bg: "#3b2f4a" }],
  },
]

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    bg: "#ffffff",
    accent: "#3b2f4a",
    cta: "Get started",
    perks: ["Unlimited links", "Live preview while you build", "Custom profile picture & bio"],
  },
  {
    name: "Pro",
    price: "$5",
    period: "/mo",
    bg: "#ffe3e8",
    accent: "#ff5d73",
    badge: "Coming soon",
    cta: "Start with Free",
    perks: ["Custom themes", "Click analytics", "Priority support"],
  },
]

const steps = [
  {
    emoji: "✍️",
    bg: "#e0f7ee",
    title: "Claim your handle",
    desc: "Pick the name people will find you at, no account or password needed.",
  },
  {
    emoji: "🔗",
    bg: "#fff1d6",
    title: "Add your links",
    desc: "Drop in every profile, shop and video you want people to see.",
  },
  {
    emoji: "🚀",
    bg: "#ffe3e8",
    title: "Share everywhere",
    desc: "Drop your one link in your Instagram, TikTok or YouTube bio and you're set.",
  },
]

export default function Home() {
  const router = useRouter()
  const [handle, setHandle] = useState("")

  return (
    <main className="min-h-screen pt-16">

      {/* ── Hero ── */}
      <section className="relative overflow-hidden">
        {/* floating candy shapes */}
        <div className="absolute inset-0 pointer-events-none select-none hidden md:block" aria-hidden="true">
          <span className="absolute top-24 left-[8%] w-10 h-10 rounded-full bg-[#ffc94d]/50 animate-bob" />
          <span className="absolute top-48 right-[12%] w-6 h-6 rounded-full bg-[#ff5d73]/40 animate-wiggle" />
          <span className="absolute bottom-24 left-[15%] w-8 h-8 rounded-lg rotate-12 bg-[#4fd1a5]/40 animate-wiggle" />
          <span className="absolute top-72 left-[45%] w-5 h-5 rounded-full bg-[#5ec8f2]/50 animate-bob" />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center py-20 md:py-28">
          {/* Left */}
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border-2 border-[#3b2f4a]/10 text-[#3b2f4a] text-xs font-bold mb-7 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#4fd1a5] animate-pulse" />
              Free, no sign up
            </div>

            <h1 className="font-bubble font-semibold text-5xl md:text-6xl text-[#3b2f4a] leading-[1.05] mb-6">
              All of you,<br />
              in <span className="text-[#ff5d73]">one</span> tiny<br />
              <span className="relative inline-block">
                link
                <svg className="absolute -bottom-2 left-0 w-full" height="10" viewBox="0 0 120 10" preserveAspectRatio="none">
                  <path d="M2 7 Q30 2 60 6 T118 5" stroke="#ffc94d" strokeWidth="5" fill="none" strokeLinecap="round"/>
                </svg>
              </span>
              .
            </h1>

            <p className="text-[#3b2f4a]/60 text-lg font-semibold mb-8 leading-relaxed max-w-md">
              One friendly link in bio for everything you create, curate and sell, across every platform you&apos;re on.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 max-w-md">
              <input
                type="text"
                value={handle}
                onChange={e => setHandle(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handle.trim() && router.push(`/generate?handle=${encodeURIComponent(handle.trim())}`)}
                placeholder="yourhandle"
                className="candy-input flex-1 !rounded-full"
              />
              <button
                onClick={() => handle.trim() && router.push(`/generate?handle=${encodeURIComponent(handle.trim())}`)}
                disabled={!handle.trim()}
                className="candy-btn bg-[#ff5d73] text-white text-sm px-6 py-3.5 whitespace-nowrap"
              >
                Claim it for free
              </button>
            </div>
            <p className="text-[#3b2f4a]/40 text-xs font-bold mt-3 ml-1">Free forever. No credit card needed.</p>
          </div>

          {/* Right — sticker phone mockup */}
          <div className="hidden md:flex justify-center">
            <div className="sticker animate-bob w-60 h-[460px] !rounded-[2.5rem] overflow-hidden flex flex-col items-center pt-10 px-5 gap-3">
              <div className="w-16 h-16 rounded-full bg-[#ffc94d] border-[3px] border-white shadow-[0_0_0_2px_rgba(59,47,74,0.1)] flex items-center justify-center text-2xl font-bubble font-semibold text-[#3b2f4a]">
                Y
              </div>
              <p className="font-bubble font-semibold text-[#3b2f4a] text-sm">@yourhandle</p>
              <p className="text-[#3b2f4a]/50 text-[10px] font-bold text-center">your bio goes here ✨</p>
              <div className="w-full flex flex-col gap-2.5 mt-2">
                {mockLinks.map((l) => (
                  <div
                    key={l.label}
                    className="w-full py-3 rounded-full text-white text-xs font-bold text-center shadow-sm"
                    style={{ background: l.bg }}
                  >
                    {l.label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Templates ── */}
      <section id="templates" className="py-20 md:py-24 px-6 scroll-mt-20">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-bubble font-semibold text-3xl md:text-4xl text-[#3b2f4a] mb-3">
              Pick a <span className="text-[#ff5d73]">template</span>
            </h2>
            <p className="text-[#3b2f4a]/50 font-bold">Every page starts from a look you&apos;ll love.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {templates.map(t => (
              <Link
                key={t.name}
                href="/generate"
                className="sticker sticker-tilt overflow-hidden flex flex-col items-center pt-7 px-4 pb-5 gap-2.5 group"
                style={{ background: t.bg }}
              >
                <div
                  className="w-12 h-12 rounded-full border-[3px] border-white shadow-sm flex-shrink-0"
                  style={{ background: t.avatarBg }}
                />
                <div className="w-full flex flex-col gap-1.5 mt-1">
                  {t.links.map((l, i) => (
                    <div key={i} className="w-full h-4 rounded-full" style={{ background: l.bg }} />
                  ))}
                </div>
                <p className="font-bubble font-semibold text-[#3b2f4a] text-sm mt-2 group-hover:text-[#ff5d73] transition-colors">{t.name}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="py-20 md:py-24 px-6 scroll-mt-20">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-bubble font-semibold text-3xl md:text-4xl text-[#3b2f4a] mb-3">
              Everything you need,<br /><span className="text-[#ff5d73]">nothing you don&apos;t.</span>
            </h2>
            <p className="text-[#3b2f4a]/50 font-bold">Simple, friendly, free.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-7">
            {features.map(f => (
              <div key={f.title} className="sticker sticker-tilt p-7">
                <div
                  className="w-13 h-13 p-3 rounded-2xl inline-flex items-center justify-center text-2xl mb-5"
                  style={{ background: f.bg }}
                >
                  {f.emoji}
                </div>
                <h3 className="font-bubble font-semibold text-lg text-[#3b2f4a] mb-2">{f.title}</h3>
                <p className="text-[#3b2f4a]/55 text-sm font-semibold leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing ── */}
      <section id="pricing" className="py-20 md:py-24 px-6 scroll-mt-20">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-bubble font-semibold text-3xl md:text-4xl text-[#3b2f4a] mb-3">
              Simple, honest <span className="text-[#ff5d73]">pricing</span>
            </h2>
            <p className="text-[#3b2f4a]/50 font-bold">Start free. Upgrade whenever you want more.</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-7">
            {plans.map(p => (
              <div key={p.name} className="sticker sticker-tilt p-8 relative" style={{ background: p.bg }}>
                {p.badge && (
                  <span className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-[#3b2f4a] text-white text-[10px] font-bold uppercase tracking-wide">
                    {p.badge}
                  </span>
                )}
                <h3 className="font-bubble font-semibold text-xl text-[#3b2f4a] mb-1">{p.name}</h3>
                <p className="mb-5">
                  <span className="font-bubble font-semibold text-4xl text-[#3b2f4a]">{p.price}</span>
                  <span className="text-[#3b2f4a]/50 text-sm font-bold ml-1">{p.period}</span>
                </p>
                <ul className="space-y-2.5 mb-8">
                  {p.perks.map(perk => (
                    <li key={perk} className="flex items-center gap-2 text-sm font-semibold text-[#3b2f4a]/70">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={p.accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0"><polyline points="20 6 9 17 4 12"/></svg>
                      {perk}
                    </li>
                  ))}
                </ul>
                <Link href="/generate" className="candy-btn w-full text-center text-sm py-3" style={{ background: p.accent, color: '#fff' }}>
                  {p.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Learn / how it works ── */}
      <section id="learn" className="py-20 md:py-24 px-6 scroll-mt-20" style={{ background: '#fff1d6' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-bubble font-semibold text-3xl md:text-4xl text-[#3b2f4a] mb-3">
              How it <span className="text-[#ff5d73]">works</span>
            </h2>
            <p className="text-[#3b2f4a]/50 font-bold">Three steps, no learning curve.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-7">
            {steps.map((s, i) => (
              <div key={s.title} className="sticker p-7 relative">
                <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-[#3b2f4a] text-white text-sm font-bubble font-semibold flex items-center justify-center">
                  {i + 1}
                </div>
                <div
                  className="w-13 h-13 p-3 rounded-2xl inline-flex items-center justify-center text-2xl mb-5"
                  style={{ background: s.bg }}
                >
                  {s.emoji}
                </div>
                <h3 className="font-bubble font-semibold text-lg text-[#3b2f4a] mb-2">{s.title}</h3>
                <p className="text-[#3b2f4a]/55 text-sm font-semibold leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 px-6">
        <div className="max-w-2xl mx-auto">
          <div className="sticker p-10 md:p-14 text-center" style={{ background: '#ffe3e8' }}>
            <h2 className="font-bubble font-semibold text-3xl md:text-4xl text-[#3b2f4a] mb-4">
              Grab your corner<br />of the internet 🍭
            </h2>
            <p className="text-[#3b2f4a]/60 font-bold mb-8">Join 50M+ people using Linktree for their link in bio.</p>
            <Link href="/generate" className="candy-btn inline-block bg-[#3b2f4a] text-white text-lg px-9 py-4">
              Get started for free
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer id="footer" className="border-t-[3px] border-[#3b2f4a]/10 py-8 px-6 scroll-mt-20">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#ff5d73] flex flex-col items-center justify-center gap-[2.5px]">
              <span className="block w-[55%] h-[3px] rounded-full bg-[#fff8ef]" />
              <span className="block w-[55%] h-[3px] rounded-full bg-[#ffc94d]" />
              <span className="block w-[55%] h-[3px] rounded-full bg-[#fff8ef]" />
            </div>
            <span className="font-bubble font-semibold text-[#3b2f4a] text-sm">Linktree</span>
          </div>
          <p className="text-[#3b2f4a]/40 text-xs font-bold">© {new Date().getFullYear()} Linktree Clone. Built with Next.js & Prisma.</p>
          <div className="flex gap-5">
            <Link href="/" className="text-[#3b2f4a]/40 hover:text-[#3b2f4a] text-xs font-bold transition-colors">Privacy</Link>
            <Link href="/" className="text-[#3b2f4a]/40 hover:text-[#3b2f4a] text-xs font-bold transition-colors">Terms</Link>
          </div>
        </div>
      </footer>
    </main>
  )
}
