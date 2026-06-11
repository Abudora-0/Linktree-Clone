import { prisma } from "@/lib/prisma"

export async function POST(request) {
  const body = await request.json()

  const existing = await prisma.linktree.findUnique({ where: { handle: body.handle } })

  if (existing) {
    return Response.json({ success: false, error: true, message: 'This handle is already taken!', result: null })
  }

  const result = await prisma.linktree.create({
    data: {
      handle: body.handle,
      pic:    body.pic   || null,
      desc:   body.desc  || null,
      links:  body.links,
    }
  })

  return Response.json({ success: true, error: false, message: 'Your Linktree has been generated!', result })
}
