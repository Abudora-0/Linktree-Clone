"use client"
import { useState, useRef, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'

// ── Platform icons for the live preview ───────────────────────────────────────
function detectPlatform(url = '') {
  const u = url.toLowerCase()
  if (u.includes('instagram'))                  return 'instagram'
  if (u.includes('twitter') || u.includes('x.com')) return 'twitter'
  if (u.includes('youtube') || u.includes('youtu.be')) return 'youtube'
  if (u.includes('github'))                     return 'github'
  if (u.includes('linkedin'))                   return 'linkedin'
  if (u.includes('tiktok'))                     return 'tiktok'
  if (u.includes('spotify'))                    return 'spotify'
  if (u.includes('facebook'))                   return 'facebook'
  return 'link'
}

const PlatformIcon = ({ platform, size = 16 }) => {
  const icons = {
    instagram: <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>,
    twitter:   <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>,
    youtube:   <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>,
    github:    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>,
    linkedin:  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>,
    tiktok:    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.15 8.15 0 004.77 1.52V6.76a4.85 4.85 0 01-1-.07z"/></svg>,
    spotify:   <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>,
    facebook:  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>,
    link:      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>,
  }
  return icons[platform] || icons.link
}

const PREVIEW_COLORS = ['#ff5d73', '#ffc94d', '#4fd1a5', '#5ec8f2', '#b79ef7']
const CROP_SIZE = 260
const CROP_EXPORT = 480

// ── Profile photo cropper (drag to reposition, slider to zoom) ────────────────
function ImageCropper({ src, onCancel, onConfirm }) {
  const imgRef = useRef(null)
  const dragRef = useRef(null)
  const [natural, setNatural] = useState({ w: 0, h: 0 })
  const [zoom, setZoom] = useState(1)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  const baseScale = natural.w && natural.h ? Math.max(CROP_SIZE / natural.w, CROP_SIZE / natural.h) : 0
  const scale = baseScale * zoom
  const dispW = natural.w * scale
  const dispH = natural.h * scale
  const maxX = Math.max(0, (dispW - CROP_SIZE) / 2)
  const maxY = Math.max(0, (dispH - CROP_SIZE) / 2)
  const clamp = (val, max) => Math.min(max, Math.max(-max, val))

  const onImgLoad = (e) => {
    setNatural({ w: e.target.naturalWidth, h: e.target.naturalHeight })
    setOffset({ x: 0, y: 0 })
    setZoom(1)
  }

  const startDrag = (x, y) => { dragRef.current = { x, y, origin: offset } }
  const moveDrag = (x, y) => {
    if (!dragRef.current) return
    const { x: startX, y: startY, origin } = dragRef.current
    setOffset({ x: clamp(origin.x + (x - startX), maxX), y: clamp(origin.y + (y - startY), maxY) })
  }
  const endDrag = () => { dragRef.current = null }

  const changeZoom = (value) => {
    setZoom(value)
    const newScale = baseScale * value
    const newMaxX = Math.max(0, (natural.w * newScale - CROP_SIZE) / 2)
    const newMaxY = Math.max(0, (natural.h * newScale - CROP_SIZE) / 2)
    setOffset(o => ({ x: clamp(o.x, newMaxX), y: clamp(o.y, newMaxY) }))
  }

  const handleConfirm = () => {
    const img = imgRef.current
    if (!img || !natural.w) return
    const left = CROP_SIZE / 2 - dispW / 2 + offset.x
    const top  = CROP_SIZE / 2 - dispH / 2 + offset.y
    const sSize = CROP_SIZE / scale
    const sx = Math.max(0, Math.min(natural.w - sSize, -left / scale))
    const sy = Math.max(0, Math.min(natural.h - sSize, -top / scale))
    const canvas = document.createElement('canvas')
    canvas.width = CROP_EXPORT
    canvas.height = CROP_EXPORT
    const ctx = canvas.getContext('2d')
    ctx.drawImage(img, sx, sy, sSize, sSize, 0, 0, CROP_EXPORT, CROP_EXPORT)
    onConfirm(canvas.toDataURL('image/jpeg', 0.92))
  }

  return (
    <div
      className="fixed inset-0 z-[100] bg-[#3b2f4a]/60 backdrop-blur-sm flex items-center justify-center p-4"
      onMouseMove={e => moveDrag(e.clientX, e.clientY)}
      onMouseUp={endDrag}
      onMouseLeave={endDrag}
      onTouchMove={e => { const t = e.touches[0]; moveDrag(t.clientX, t.clientY) }}
      onTouchEnd={endDrag}
    >
      <div className="sticker bg-white p-6 w-full max-w-xs flex flex-col items-center gap-5" onClick={e => e.stopPropagation()}>
        <div>
          <h3 className="font-bubble font-semibold text-lg text-[#3b2f4a] mb-1 text-center">Adjust your photo</h3>
          <p className="text-[#3b2f4a]/50 text-xs font-bold text-center">Drag to reposition, slide to zoom.</p>
        </div>
        <div
          className="relative rounded-full overflow-hidden border-[3px] border-[#3b2f4a]/15 cursor-grab active:cursor-grabbing select-none touch-none flex-shrink-0"
          style={{ width: CROP_SIZE, height: CROP_SIZE }}
          onMouseDown={e => { e.preventDefault(); startDrag(e.clientX, e.clientY) }}
          onTouchStart={e => { const t = e.touches[0]; startDrag(t.clientX, t.clientY) }}
        >
          <img
            ref={imgRef}
            src={src}
            alt="crop preview"
            onLoad={onImgLoad}
            draggable={false}
            style={{ position: 'absolute', width: dispW, height: dispH, left: CROP_SIZE / 2 - dispW / 2 + offset.x, top: CROP_SIZE / 2 - dispH / 2 + offset.y, maxWidth: 'none' }}
          />
        </div>
        <input
          type="range"
          min="1"
          max="3"
          step="0.01"
          value={zoom}
          onChange={e => changeZoom(parseFloat(e.target.value))}
          className="w-full accent-[#ff5d73]"
        />
        <div className="flex gap-3 w-full">
          <button type="button" onClick={onCancel} className="candy-btn flex-1 bg-white text-[#3b2f4a] text-sm py-2.5">Cancel</button>
          <button type="button" onClick={handleConfirm} className="candy-btn flex-1 bg-[#ff5d73] text-white text-sm py-2.5">Use photo</button>
        </div>
      </div>
    </div>
  )
}

// ── Live Preview ──────────────────────────────────────────────────────────────
function LivePreview({ handle, pic, desc, links }) {
  const hasContent = handle || pic || desc || links.some(l => l.linktext)
  return (
    <div className="sticky top-24 flex flex-col items-center">
      <p className="text-[#3b2f4a]/40 text-xs font-bold uppercase tracking-widest mb-4">Live preview</p>
      <div className="sticker w-60 h-[480px] !rounded-[2.5rem] overflow-hidden flex flex-col items-center pt-9 px-4 gap-3 relative">
        {!hasContent ? (
          <div className="flex-1 flex items-center justify-center">
            <p className="text-[#3b2f4a]/35 text-xs font-bold text-center px-4">Fill in the form to see your page come to life here ✨</p>
          </div>
        ) : (
          <div className="w-full flex flex-col items-center gap-2 overflow-y-auto pb-4">
            {pic ? (
              <img src={pic} alt="profile" className="w-16 h-16 rounded-full object-cover border-[3px] border-[#ffc94d]" onError={e => e.target.style.display = 'none'} />
            ) : (
              <div className="w-16 h-16 rounded-full bg-[#ffc94d] flex items-center justify-center text-xl font-bubble font-semibold text-[#3b2f4a]">
                {handle ? handle[0].toUpperCase() : '?'}
              </div>
            )}
            <p className="font-bubble font-semibold text-[#3b2f4a] text-sm">@{handle || 'yourhandle'}</p>
            {desc && <p className="text-[#3b2f4a]/50 text-[10px] font-bold text-center leading-tight">{desc}</p>}
            <div className="w-full flex flex-col gap-2 mt-1">
              {links.filter(l => l.linktext).map((l, i) => {
                const platform = detectPlatform(l.link)
                return (
                  <div
                    key={i}
                    className="w-full py-2.5 px-3 rounded-full text-white text-[11px] font-bold flex items-center gap-2"
                    style={{ background: PREVIEW_COLORS[i % PREVIEW_COLORS.length] }}
                  >
                    <span className="flex-shrink-0 opacity-80"><PlatformIcon platform={platform} size={12}/></span>
                    <span className="flex-1 text-center truncate">{l.linktext}</span>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// ── Form inner (needs Suspense for useSearchParams) ───────────────────────────
function GenerateForm() {
  const searchParams = useSearchParams()
  const [handle, setHandle] = useState(searchParams.get('handle') || '')
  const [links, setLinks]   = useState([{ link: '', linktext: '' }])
  const [pic, setPic]       = useState('')
  const [desc, setDesc]     = useState('')
  const [status, setStatus] = useState(null)   // null | 'loading' | 'success' | 'error'
  const [message, setMessage] = useState('')
  const [cropSrc, setCropSrc] = useState(null)

  const updateLink = (i, field, value) => {
    setLinks(prev => prev.map((l, idx) => idx === i ? { ...l, [field]: value } : l))
  }
  const addLink    = () => setLinks(prev => [...prev, { link: '', linktext: '' }])
  const removeLink = (i) => setLinks(prev => prev.filter((_, idx) => idx !== i))

  const handlePicUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => setCropSrc(reader.result)
    reader.readAsDataURL(file)
    e.target.value = ''
  }

  const handleSubmit = async () => {
    if (!handle.trim()) { setStatus('error'); setMessage('Handle is required.'); return }
    if (links.some(l => !l.link.trim() || !l.linktext.trim())) {
      setStatus('error'); setMessage('Please fill in all link fields or remove empty ones.'); return
    }
    setStatus('loading')
    try {
      const res  = await fetch('/api/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ handle: handle.trim(), links, pic, desc }),
      })
      const data = await res.json()
      if (data.success) {
        setStatus('success')
        setMessage(`Your Linktree is live! Visit /${handle}`)
      } else {
        setStatus('error')
        setMessage(data.message || 'Something went wrong.')
      }
    } catch {
      setStatus('error')
      setMessage('Network error. Please try again.')
    }
  }

  return (
    <div className="relative min-h-screen pt-16">
      {cropSrc && (
        <ImageCropper
          src={cropSrc}
          onCancel={() => setCropSrc(null)}
          onConfirm={(dataUrl) => { setPic(dataUrl); setCropSrc(null) }}
        />
      )}
      <div className="relative max-w-5xl mx-auto px-5 py-12 grid md:grid-cols-2 gap-10 items-start">

        {/* ── Form ── */}
        <div>
          <h1 className="font-bubble font-semibold text-3xl md:text-4xl text-[#3b2f4a] mb-1">
            Build your page 🎨
          </h1>
          <p className="text-[#3b2f4a]/50 font-bold text-sm mb-8">Set up your link in bio page in minutes.</p>

          <div className="space-y-5">

            {/* Handle */}
            <div className="sticker p-5">
              <label className="block text-xs font-bold text-[#3b2f4a]/50 uppercase tracking-wider mb-3">
                Your handle
              </label>
              <div className="flex items-center rounded-2xl overflow-hidden border-[2.5px] border-[#3b2f4a]/15 focus-within:border-[#ff5d73] transition-colors bg-white">
                <span className="px-3 py-3 bg-[#fff1d6] text-[#3b2f4a]/60 text-sm font-bold border-r-[2.5px] border-[#3b2f4a]/10 whitespace-nowrap">linktr.ee/</span>
                <input
                  type="text"
                  value={handle}
                  onChange={e => setHandle(e.target.value.replace(/\s/g, ''))}
                  placeholder="yourhandle"
                  className="flex-1 px-3 py-3 text-sm text-[#3b2f4a] placeholder-[#b3a8c4] focus:outline-none bg-transparent min-w-0"
                />
              </div>
            </div>

            {/* Links */}
            <div className="sticker p-5">
              <label className="block text-xs font-bold text-[#3b2f4a]/50 uppercase tracking-wider mb-3">
                Your links
              </label>
              <div className="space-y-4">
                {links.map((l, i) => {
                  const platform = detectPlatform(l.link)
                  return (
                    <div key={i} className="flex gap-2 items-start">
                      <div className="flex-1 flex flex-col gap-2">
                        <div className="flex items-center gap-2 rounded-2xl border-[2.5px] border-[#3b2f4a]/15 overflow-hidden focus-within:border-[#ff5d73] transition-colors bg-white">
                          <span className="pl-3 text-[#3b2f4a]/40 flex-shrink-0"><PlatformIcon platform={platform} size={15}/></span>
                          <input
                            type="url"
                            value={l.link}
                            onChange={e => updateLink(i, 'link', e.target.value)}
                            placeholder="https://..."
                            className="flex-1 px-2 py-2.5 text-sm text-[#3b2f4a] placeholder-[#b3a8c4] focus:outline-none bg-transparent min-w-0"
                          />
                        </div>
                        <input
                          type="text"
                          value={l.linktext}
                          onChange={e => updateLink(i, 'linktext', e.target.value)}
                          placeholder="Display text (e.g. My Instagram)"
                          className="candy-input"
                        />
                      </div>
                      {links.length > 1 && (
                        <button onClick={() => removeLink(i)} className="mt-2 p-2 rounded-xl text-[#3b2f4a]/30 hover:text-[#ff5d73] hover:bg-[#ffe3e8] transition-all flex-shrink-0">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                          </svg>
                        </button>
                      )}
                    </div>
                  )
                })}
              </div>
              <button onClick={addLink} className="mt-4 flex items-center gap-1.5 text-sm font-bold text-[#ff5d73] hover:text-[#e14b60] transition-colors">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                Add another link
              </button>
            </div>

            {/* Profile */}
            <div className="sticker p-5">
              <label className="block text-xs font-bold text-[#3b2f4a]/50 uppercase tracking-wider mb-3">
                Profile
              </label>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  {pic && (
                    <img src={pic} alt="profile preview" className="w-11 h-11 rounded-full object-cover border-2 border-[#3b2f4a]/15 flex-shrink-0" onError={e => e.target.style.display = 'none'} />
                  )}
                  <label className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-2xl border-[2.5px] border-dashed border-[#3b2f4a]/20 text-[#3b2f4a]/50 text-sm font-bold cursor-pointer hover:border-[#ff5d73] hover:text-[#ff5d73] transition-colors">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                    Upload photo
                    <input type="file" accept="image/*" onChange={handlePicUpload} className="hidden" />
                  </label>
                  {pic && (
                    <button type="button" onClick={() => setPic('')} className="p-2 rounded-xl text-[#3b2f4a]/30 hover:text-[#ff5d73] hover:bg-[#ffe3e8] transition-all flex-shrink-0">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                    </button>
                  )}
                </div>
                <textarea
                  value={desc}
                  onChange={e => setDesc(e.target.value)}
                  placeholder="Short bio (optional)"
                  rows={2}
                  maxLength={120}
                  className="candy-input resize-none"
                />
                <p className="text-right text-xs font-bold text-[#3b2f4a]/30">{desc.length}/120</p>
              </div>
            </div>

            {/* Status messages */}
            {status === 'error' && (
              <div className="px-4 py-3 rounded-2xl bg-[#ffe3e8] border-2 border-[#ff5d73]/40 text-[#d13c52] text-sm font-bold flex items-center gap-2">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
                {message}
              </div>
            )}
            {status === 'success' && (
              <div className="px-4 py-3 rounded-2xl bg-[#e0f7ee] border-2 border-[#4fd1a5]/50 text-[#1e7d5f] text-sm font-bold">
                <p className="mb-0.5">🎉 You&apos;re live!</p>
                <Link href={`/${handle}`} className="underline underline-offset-2 hover:text-[#3b2f4a] transition-colors">
                  Visit your Linktree →
                </Link>
              </div>
            )}

            <button
              onClick={handleSubmit}
              disabled={status === 'loading'}
              className="candy-btn w-full bg-[#ff5d73] text-white text-base py-4"
            >
              {status === 'loading' ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/></svg>
                  Creating your Linktree…
                </span>
              ) : 'Create my Linktree ✦'}
            </button>
          </div>
        </div>

        {/* ── Live Preview ── */}
        <LivePreview handle={handle} pic={pic} desc={desc} links={links} />
      </div>
    </div>
  )
}

export default function Generate() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><p className="text-[#3b2f4a]/40 font-bold">Loading…</p></div>}>
      <GenerateForm />
    </Suspense>
  )
}
