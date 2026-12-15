/**
 * Only these accounts see Products → Product feed: the partner keys are in it.
 * The API checks the same list (FEED_OWNERS in the API's feed module).
 */
export const FEED_OWNERS = ['admin@3dpartshop.com']

export const canSeeFeed = (email?: string | null) =>
  !!email && FEED_OWNERS.includes(email.trim().toLowerCase())
