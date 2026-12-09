import { API } from '@/shared/helpers'

const API_BASE_URL = process.env.API_KEY

export type CustomersEmailBody = {
  userIds: string[]
  subject: string
  headline: string
  content: string
  // a promo code each chosen customer gets as a reward
  promoCodeId?: string | null
  // full address of an uploaded picture, shown under the headline
  imageUrl?: string | null
  // the content is HTML
  html?: boolean
}

/** Sends the admin's own e-mail to the chosen customers. */
export const sendEmailToCustomers = async (
  body: CustomersEmailBody
): Promise<{ recipients: number | null; error: string | null }> => {
  try {
    const data = await API.post<CustomersEmailBody, { recipients: number }>(
      `${API_BASE_URL}/users/send-email`,
      body
    )
    return { recipients: data?.recipients ?? 0, error: null }
  } catch (error: any) {
    return {
      recipients: null,
      error:
        error?.response?.data?.errors?.[0]?.message ??
        error?.response?.data?.message ??
        'Mejl nije poslan.',
    }
  }
}
