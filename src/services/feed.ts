import { API } from '@/shared/helpers'

const API_BASE_URL = process.env.API_KEY

/** A shop that may read our product feed with its own key. */
export interface FeedPartner {
  id: string
  name: string
  token: string
  active: boolean
  onlyInStock: boolean
  lastAccessAt: string | null
  accessCount: number
  createdAt: string
}

/** One read of the feed: when, from which address and program, how many products. */
export interface FeedRead {
  id: string
  partnerId: string | null
  ip: string
  userAgent: string
  format: 'xml' | 'json'
  items: number | null
  // false: wrong key, switched off or too many reads
  ok: boolean
  createdAt: string
}

export const feedUrl = (partner: FeedPartner, format: 'xml' | 'json') =>
  `${API_BASE_URL}/feed?key=${partner.token}${format === 'json' ? '&format=json' : ''}`

const base = `${API_BASE_URL}/backoffice/feed-partners`

const FeedAPI = {
  list: () => API.get<{ partners: FeedPartner[]; counts: { inStock: number; all: number } }>(`${base}/`),
  create: (name: string) => API.post<{ name: string }, FeedPartner>(`${base}/`, { name }),
  update: (id: string, patch: Partial<Pick<FeedPartner, 'name' | 'active' | 'onlyInStock'>>) =>
    API.put<typeof patch, FeedPartner>(`${base}/${id}`, patch),
  newKey: (id: string) => API.post<undefined, FeedPartner>(`${base}/${id}/new-key`),
  remove: (id: string) => API.remove(`${base}/${id}`),
  reads: (id: string) => API.get<FeedRead[]>(`${base}/${id}/reads?limit=100`),
  wrongKeys: () => API.get<FeedRead[]>(`${base}/wrong-keys?limit=50`),
}

export default FeedAPI
