// Liens des stores avec code de campagne, pour savoir quel réseau amène des installations.
// Lecture : Play Console (acquisition, UTM) et App Store Connect (Analytics, Campaigns).

/** Adresse courte de la page → nom du réseau dans les rapports. */
export const SOCIAL_NETWORKS = {
  ig: 'instagram',
  tt: 'tiktok',
  yt: 'youtube',
  fb: 'facebook',
  x: 'x',
} as const

export type SocialSlug = keyof typeof SOCIAL_NETWORKS

export function isSocialSlug(value: unknown): value is SocialSlug {
  return typeof value === 'string' && Object.hasOwn(SOCIAL_NETWORKS, value)
}

export function googlePlayCampaignUrl(baseUrl: string, source: string): string {
  const url = new URL(baseUrl)
  url.searchParams.set('referrer', `utm_source=${source}&utm_medium=bio&utm_campaign=profile`)
  return url.toString()
}

/** Sans identifiant de fournisseur (pt), pas de suivi possible côté Apple : on garde le lien simple. */
export function appStoreCampaignUrl(baseUrl: string, source: string, providerToken: string): string {
  const appId = baseUrl.match(/id(\d+)/)?.[1]
  if (!providerToken || !appId) return baseUrl
  const params = new URLSearchParams({ pt: providerToken, ct: `${source}_bio`, mt: '8' })
  return `https://apps.apple.com/app/apple-store/id${appId}?${params}`
}
