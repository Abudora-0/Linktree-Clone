"use client"
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

export default function Navbar() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  const showNavbar = ['/', '/generate'].includes(pathname)
  if (!showNavbar) return null

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-[#1a1a1a] flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 32 32" fill="none">
              <path d="M16 2L8 12h5l-3 7h5v8h2v-8h5l-3-7h5L16 2z" fill="#c8f135"/>
            </svg>
          </div>
          <span className="font-black text-[#1a1a1a] text-lg tracking-tight group-hover:text-[#26c485] transition-colors">
            Linktree
          </span>
        </Link>

        {/* Desktop nav links */}
        <ul className="hidden md:flex items-center gap-7">
          {['Templates', 'Marketplace', 'Discover', 'Pricing', 'Learn'].map(item => (
            <li key={item}>
              <Link href="/" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
                {item}
              </Link>
            </li>
          ))}
        </ul>

        {/* Auth buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/generate" className="px-4 py-2 rounded-full text-sm font-semibold text-gray-700 hover:bg-gray-100 transition-colors">
            Log in
          </Link>
          <Link href="/generate" className="px-4 py-2 rounded-full text-sm font-bold bg-[#c8f135] text-[#1a1a1a] hover:bg-[#d4f54d] transition-colors shadow-sm">
            Sign up free
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button className="md:hidden text-gray-600" onClick={() => setMobileOpen(!mobileOpen)}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {mobileOpen ? <path d="M6 18L18 6M6 6l12 12"/> : <path d="M4 6h16M4 12h16M4 18h16"/>}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-5 py-4 flex flex-col gap-4">
          {['Templates', 'Marketplace', 'Discover', 'Pricing', 'Learn'].map(item => (
            <Link key={item} href="/" className="text-gray-700 font-medium" onClick={() => setMobileOpen(false)}>{item}</Link>
          ))}
          <Link href="/generate" className="text-center py-2.5 rounded-full font-bold bg-[#c8f135] text-[#1a1a1a]" onClick={() => setMobileOpen(false)}>
            Sign up free
          </Link>
        </div>
      )}
    </nav>
  )
}
