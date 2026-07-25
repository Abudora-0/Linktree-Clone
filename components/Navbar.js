"use client"
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const navLinks = [
  { label: 'Templates', anchor: 'templates' },
  { label: 'Discover', anchor: 'features' },
  { label: 'Pricing', anchor: 'pricing' },
  { label: 'Learn', anchor: 'learn' },
]

const CandyLogo = ({ size = 34 }) => (
  <div
    style={{ width: size, height: size }}
    className="rounded-xl bg-[#ff5d73] flex flex-col items-center justify-center gap-[3px] flex-shrink-0 shadow-[0_3px_0_#3b2f4a]"
  >
    <span className="block w-[60%] h-[4px] rounded-full bg-[#fff8ef]" />
    <span className="block w-[60%] h-[4px] rounded-full bg-[#ffc94d]" />
    <span className="block w-[60%] h-[4px] rounded-full bg-[#fff8ef]" />
  </div>
)

export default function Navbar() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  const showNavbar = ['/', '/generate'].includes(pathname)
  if (!showNavbar) return null

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#fff8ef]/90 backdrop-blur-md border-b-[3px] border-[#3b2f4a]/10">
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <CandyLogo />
          <span className="font-bubble font-semibold text-[#3b2f4a] text-xl group-hover:text-[#ff5d73] transition-colors">
            Linktree
          </span>
        </Link>

        {/* Desktop nav links */}
        <ul className="hidden md:flex items-center gap-6">
          {navLinks.map(({ label, anchor }) => (
            <li key={label}>
              <Link href={`/#${anchor}`} className="text-sm font-bold text-[#3b2f4a]/60 hover:text-[#3b2f4a] transition-colors">
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Auth buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/generate" className="px-4 py-2 rounded-full text-sm font-bold text-[#3b2f4a]/70 hover:text-[#3b2f4a] hover:bg-[#3b2f4a]/5 transition-colors">
            Log in
          </Link>
          <Link href="/generate" className="candy-btn bg-[#ffc94d] text-[#3b2f4a] text-sm px-5 py-2">
            Grab your link ✦
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden w-10 h-10 rounded-xl bg-white border-2 border-[#3b2f4a]/15 flex items-center justify-center text-[#3b2f4a]"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            {mobileOpen ? <path d="M6 18L18 6M6 6l12 12"/> : <path d="M4 6h16M4 12h16M4 18h16"/>}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#fff8ef] border-t-2 border-[#3b2f4a]/10 px-5 py-4 flex flex-col gap-4">
          {navLinks.map(({ label, anchor }) => (
            <Link key={label} href={`/#${anchor}`} className="text-[#3b2f4a] font-bold" onClick={() => setMobileOpen(false)}>{label}</Link>
          ))}
          <Link
            href="/generate"
            className="candy-btn text-center bg-[#ffc94d] text-[#3b2f4a] text-sm px-5 py-2.5"
            onClick={() => setMobileOpen(false)}
          >
            Grab your link ✦
          </Link>
        </div>
      )}
    </nav>
  )
}
