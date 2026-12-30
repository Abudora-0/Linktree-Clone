const SAFE_PROTOCOLS = ['http:', 'https:', 'mailto:', 'tel:']

/** Full URL for a user supplied link, or null when it is not one we will render. */
export function normalizeLink(value = '') {
  const raw = String(value).trim()
  if (!raw) return null
  try {
    const url = new URL(/^[a-z][a-z0-9+.-]*:/i.test(raw) ? raw : `https://${raw}`)
    return SAFE_PROTOCOLS.includes(url.protocol) ? url.href : null
  } catch {
    return null
  }
}

const PLATFORMS = {
  'instagram.com': 'instagram',
  'twitter.com': 'twitter',
  'x.com': 'twitter',
  'youtube.com': 'youtube',
  'youtu.be': 'youtube',
  'github.com': 'github',
  'linkedin.com': 'linkedin',
  'tiktok.com': 'tiktok',
  'spotify.com': 'spotify',
  'facebook.com': 'facebook',
}

/** Which icon to show, matched on the host so dropbox.com is not mistaken for x.com. */
export function detectPlatform(value = '') {
  const url = normalizeLink(value)
  const host = url ? new URL(url).hostname : ''
  const match = Object.keys(PLATFORMS).find((d) => host === d || host.endsWith(`.${d}`))
  return match ? PLATFORMS[match] : 'link'
}
