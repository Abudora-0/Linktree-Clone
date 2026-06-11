"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"

const features = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/>
      </svg>
    ),
    title: "One link for everything",
    desc: "Share your Instagram, TikTok, Twitter, website, store, and more — all from a single link.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
    title: "Set up in minutes",
    desc: "Claim your handle, add your links, set a profile picture — your page is live instantly.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/>
      </svg>
    ),
    title: "Join 50M+ creators",
    desc: "Trusted by creators, brands, and businesses worldwide to drive traffic and grow audiences.",
  },
]

export default function Home() {
  const router = useRouter()
  const [handle, setHandle] = useState("")

  return (
    <main className="bg-[#0d0d0d] min-h-screen pt-16">

      {/* ── Hero ── */}
      <section className="relative overflow-hidden min-h-screen flex items-center">
        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#c8f135]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#26c485]/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center py-20">
          {/* Left */}
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#c8f135]/10 border border-[#c8f135]/20 text-[#c8f135] text-xs font-semibold mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c8f135] animate-pulse" />
              50M+ creators worldwide
            </div>

            <h1 className="text-5xl md:text-6xl font-black text-white leading-[1.05] mb-6 tracking-tight">
              Everyone and<br />
              everything,<br />
              <span className="text-[#c8f135]">connected.</span>
            </h1>

            <p className="text-gray-400 text-lg mb-8 leading-relaxed max-w-md">
              One simple link in bio to share everything you create, curate and sell — from all your social profiles.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 max-w-md">
              <input
                type="text"
                value={handle}
                onChange={e => setHandle(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handle.trim() && router.push(`/generate?handle=${handle}`)}
                placeholder="Enter your handle..."
                className="flex-1 px-5 py-3.5 rounded-full bg-white/10 border border-white/20 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#c8f135]/50 focus:bg-white/15 transition-all"
              />
              <button
                onClick={() => handle.trim() && router.push(`/generate?handle=${handle}`)}
                disabled={!handle.trim()}
                className="px-6 py-3.5 rounded-full bg-[#c8f135] text-[#1a1a1a] font-bold text-sm hover:bg-[#d4f54d] disabled:opacity-40 disabled:cursor-not-allowed transition-all whitespace-nowrap shadow-lg shadow-[#c8f135]/20"
              >
                Claim your Linktree
              </button>
            </div>
            <p className="text-gray-600 text-xs mt-3 ml-1">Free forever. No credit card needed.</p>
          </div>

          {/* Right — decorative phone mockup */}
          <div className="hidden md:flex justify-center animate-float">
            <div className="relative w-56 h-[440px] bg-[#1a1a1a] rounded-[2.5rem] border-4 border-[#2a2a2a] shadow-2xl overflow-hidden flex flex-col items-center pt-10 px-4 gap-3">
              {/* Status bar */}
              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-20 h-1.5 bg-[#2a2a2a] rounded-full" />
              {/* Avatar */}
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#c8f135] to-[#26c485] flex items-center justify-center text-2xl font-black text-[#1a1a1a]">
                Y
              </div>
              <p className="text-white font-bold text-sm">@yourhandle</p>
              <p className="text-gray-500 text-[10px] text-center">Your bio goes here ✨</p>
              {/* Mock links */}
              {['Instagram', 'YouTube', 'Twitter', 'Portfolio'].map((l, i) => (
                <div key={i} className="w-full py-2.5 rounded-xl bg-white/10 border border-white/10 text-white text-xs font-semibold text-center">
                  {l}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="py-24 px-6 bg-[#111111]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-3">
              Everything you need,<br /><span className="text-[#c8f135]">nothing you don&apos;t.</span>
            </h2>
            <p className="text-gray-400">Simple, powerful, free.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {features.map(f => (
              <div key={f.title} className="bg-white/5 border border-white/10 rounded-2xl p-7 hover:border-[#c8f135]/30 hover:bg-white/[0.07] transition-all duration-300 group">
                <div className="w-12 h-12 rounded-xl bg-[#c8f135]/10 border border-[#c8f135]/20 flex items-center justify-center text-[#c8f135] mb-5 group-hover:bg-[#c8f135]/15 transition-colors">
                  {f.icon}
                </div>
                <h3 className="font-bold text-white mb-2">{f.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-6 bg-[#0d0d0d]">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
            Get your free<br /><span className="text-[#c8f135]">Linktree today</span>
          </h2>
          <p className="text-gray-400 mb-8">Join 50M+ people using Linktree for their link in bio.</p>
          <Link href="/generate" className="inline-block px-8 py-4 rounded-full bg-[#c8f135] text-[#1a1a1a] font-bold text-lg hover:bg-[#d4f54d] transition-all shadow-xl shadow-[#c8f135]/20 hover:-translate-y-1 duration-300">
            Get started — it&apos;s free
          </Link>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-white/5 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-[#1a1a1a] border border-white/10 flex items-center justify-center">
              <svg width="13" height="13" viewBox="0 0 32 32" fill="none">
                <path d="M16 2L8 12h5l-3 7h5v8h2v-8h5l-3-7h5L16 2z" fill="#c8f135"/>
              </svg>
            </div>
            <span className="text-white font-bold text-sm">Linktree</span>
          </div>
          <p className="text-gray-600 text-xs">© {new Date().getFullYear()} Linktree Clone. Built with Next.js & MongoDB.</p>
          <div className="flex gap-5">
            <Link href="/" className="text-gray-600 hover:text-gray-400 text-xs transition-colors">Privacy</Link>
            <Link href="/" className="text-gray-600 hover:text-gray-400 text-xs transition-colors">Terms</Link>
          </div>
        </div>
      </footer>
    </main>
  )
}
