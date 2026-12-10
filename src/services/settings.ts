import { API } from '@/shared/helpers'

const API_BASE_URL = process.env.API_KEY

export interface ShopSettings {
  id: string
  settings: Record<string, unknown>
  createdAt: string
  updatedAt: string
}

export interface UpdateSettingsBody {
  settings: Record<string, unknown>
}

const getShopSettings = async (): Promise<ShopSettings | null> => {
  try {
    const data = await API.get<ShopSettings>(`${API_BASE_URL}/shop/settings`)
    return data
  } catch (error) {
    console.error('Error fetching shop settings:', error)
    return null
  }
}

const updateShopSettings = async (
  body: UpdateSettingsBody
): Promise<boolean> => {
  try {
    await API.put(`${API_BASE_URL}/shop/settings`, body)
    return true
  } catch (error) {
    console.error('Error updating shop settings:', error)
    return false
  }
}

/** A picture at the top of a page of the site (settings `pageImages`). */
export interface PageImageSetting {
  id: string
  page: string
  desktop: string
  mobile: string
  alt: string
  link: string
  active: boolean
}

/**
 * Replaces the images of one page only (e.g. "info:<slug>"); `from` is the
 * page's earlier key when its address changed. Throws when it is refused.
 */
const setPageImages = (page: string, images: PageImageSetting[], from?: string) =>
  API.put<{ page: string; images: PageImageSetting[]; from?: string }, PageImageSetting[]>(
    `${API_BASE_URL}/shop/settings/page-images`,
    { page, images, ...(from && from !== page ? { from } : {}) }
  )

/** The admin's own product groups (settings `homeSections`), see Product groups. */
export interface ProductGroupSetting {
  id: string
  title: string
  // a slider on the home page
  active: boolean
  // its own page on the site, /shop/grupa/<id>
  published: boolean
  productIds: string[]
}

/** Replaces the own product groups only; throws when they are refused. */
const setHomeSections = (sections: ProductGroupSetting[]) =>
  API.put<{ sections: ProductGroupSetting[] }, ProductGroupSetting[]>(
    `${API_BASE_URL}/shop/settings/home-sections`,
    { sections }
  )

const SettingsAPI = {
  getShopSettings,
  setHomeSections,
  updateShopSettings,
  setPageImages,
}

export default SettingsAPI
