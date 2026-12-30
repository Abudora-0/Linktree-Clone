import { prisma } from "@/lib/prisma"
import { normalizeLink } from "@/lib/links"

const HANDLE = /^[A-Za-z0-9._-]{1,30}$/
// handles that would be shadowed by a real page or file
const RESERVED = ['generate', 'api', 'favicon.ico', 'favicon.svg']
const MAX_PIC = 500_000

const reply = (success, message, status = 200) =>
  Response.json({ success, error: !success, message }, { status })

export async function POST(request) {
  const body = await request.json().catch(() => null)
  if (!body) return reply(false, 'Invalid request body.', 400)

  const handle = String(body.handle ?? '').trim()
  if (!HANDLE.test(handle)) return reply(false, 'Handles can use letters, numbers, dot, - and _ (up to 30).', 400)
  if (RESERVED.includes(handle.toLowerCase())) return reply(false, 'That handle is reserved.', 409)

  const links = (Array.isArray(body.links) ? body.links : []).slice(0, 50).map((l) => ({
    link: normalizeLink(l?.link),
    linktext: String(l?.linktext ?? '').trim().slice(0, 80),
  }))
  if (!links.length || links.some((l) => !l.link || !l.linktext)) {
    return reply(false, 'Every link needs a web address and a label.', 400)
  }

  const pic = typeof body.pic === 'string' && body.pic.startsWith('data:image/') ? body.pic : null
  if (pic && pic.length > MAX_PIC) return reply(false, 'That photo is too large.', 413)
  const desc = String(body.desc ?? '').trim().slice(0, 120) || null

  try {
    await prisma.linktree.create({ data: { handle, pic, desc, links } })
  } catch (err) {
    if (err.code === 'P2002') return reply(false, 'This handle is already taken!', 409)
    console.error('POST /api/add failed:', err)
    return reply(false, 'Could not reach the database. Please try again.', 503)
  }
  return reply(true, 'Your Linktree has been generated!')
}
