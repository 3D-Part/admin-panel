'use client'
import { tx } from '@/shared/i18n'

import React, { useState } from 'react'
import { Button, Checkbox, Label, TextInput, Textarea, ToggleSwitch } from 'flowbite-react'
import { HiArrowDown, HiArrowUp, HiTrash } from 'react-icons/hi'
import { toast } from 'react-toastify'
import { usePictureUpload } from './PageImages'

const S3_URL = process.env.S3_URL

export type CourierForm = {
  id: string
  name: string
  price: string
  description: string
  logo: string
  active: boolean
  // free delivery with this courier from this products price; '' = the shop's limit
  freeFrom: string
  // never free with this courier
  noFree: boolean
  // personal pickup: the customer comes for the parcel, always free
  pickup: boolean
}

export type DeliveryForm = {
  // the price when there are no couriers
  cost: string
  freeDeliveryEnabled: boolean
  freeDeliveryLimit: string
  couriers: CourierForm[]
}

export const EMPTY_DELIVERY: DeliveryForm = { cost: '', freeDeliveryEnabled: false, freeDeliveryLimit: '', couriers: [] }

/** The settings as the API keeps them -> the form. */
export const deliveryForm = (delivery: any): DeliveryForm => {
  const limit = Number(delivery?.freeDeliveryLimit) || 0
  return {
    cost: delivery?.cost?.toString() ?? '',
    // settings from before the switch: the limit always applied
    freeDeliveryEnabled: typeof delivery?.freeDeliveryEnabled === 'boolean' ? delivery.freeDeliveryEnabled : limit > 0,
    freeDeliveryLimit: limit ? String(limit) : '',
    couriers: (Array.isArray(delivery?.couriers) ? delivery.couriers : []).map((courier: any) => ({
      id: String(courier.id),
      name: courier.name ?? '',
      price: courier.price?.toString() ?? '',
      description: courier.description ?? '',
      logo: courier.logo ?? '',
      active: courier.active !== false,
      freeFrom: Number(courier.freeFrom) > 0 ? String(courier.freeFrom) : '',
      noFree: courier.noFree === true,
      pickup: courier.pickup === true,
    })),
  }
}

/** Why the delivery cannot be saved, or null. */
export const deliveryFormProblem = (form: DeliveryForm): string | null => {
  if (form.freeDeliveryEnabled && !(parseFloat(form.freeDeliveryLimit) > 0)) {
    return 'Free delivery over a limit needs the limit (more than 0 KM)'
  }
  for (const courier of form.couriers) {
    if (!courier.name.trim()) return 'Every courier needs a name'
    if (!courier.pickup && !(parseFloat(courier.price) >= 0)) return 'Every courier needs its price (0 or more)'
    if (courier.freeFrom.trim() && !(parseFloat(courier.freeFrom) >= 0)) return 'A courier\'s free delivery limit must be 0 or more'
  }
  return null
}

/** The form -> what is saved. */
export const deliverySettings = (form: DeliveryForm) => ({
  cost: parseFloat(form.cost) || 0,
  freeDeliveryEnabled: form.freeDeliveryEnabled,
  freeDeliveryLimit: parseFloat(form.freeDeliveryLimit) || 0,
  couriers: form.couriers.map((courier) => ({
    id: courier.id,
    name: courier.name.trim(),
    price: courier.pickup ? 0 : parseFloat(courier.price) || 0,
    description: courier.description.trim(),
    logo: courier.logo,
    active: courier.active,
    freeFrom: !courier.pickup && !courier.noFree && parseFloat(courier.freeFrom) > 0 ? parseFloat(courier.freeFrom) : 0,
    noFree: courier.pickup ? false : courier.noFree,
    pickup: courier.pickup,
  })),
})

/**
 * Orders → Delivery: the couriers the customer picks from at the checkout
 * (logo, name, price, description) and free delivery over a limit, switched
 * on or off. With no courier the site has one delivery price, as before.
 */
const DeliverySettings: React.FC<{ value: DeliveryForm; onChange: (value: DeliveryForm) => void }> = ({
  value,
  onChange,
}) => {
  const upload = usePictureUpload()
  const [uploading, setUploading] = useState<string | null>(null)

  const set = (patch: Partial<DeliveryForm>) => onChange({ ...value, ...patch })
  const setCourier = (id: string, patch: Partial<CourierForm>) =>
    set({ couriers: value.couriers.map((courier) => (courier.id === id ? { ...courier, ...patch } : courier)) })
  const move = (index: number, by: number) => {
    const couriers = [...value.couriers]
    const [courier] = couriers.splice(index, 1)
    couriers.splice(index + by, 0, courier)
    set({ couriers })
  }

  const uploadLogo = async (id: string, file?: File) => {
    if (!file) return
    setUploading(id)
    const key = await upload(file)
    setUploading(null)
    if (key) setCourier(id, { logo: key })
    else toast(tx('Upload failed'), { type: 'error', autoClose: 2000 })
  }

  const active = value.couriers.filter((courier) => courier.active && courier.name.trim())

  return (
    <div className="space-y-6">
      <div className="space-y-3 rounded-lg border border-gray-200 p-4 dark:border-gray-700">
        <ToggleSwitch
          checked={value.freeDeliveryEnabled}
          label={tx('Free delivery over a limit')}
          onChange={(freeDeliveryEnabled) => set({ freeDeliveryEnabled })}
        />
        {value.freeDeliveryEnabled ? (
          <div className="max-w-xs">
            <Label htmlFor="freeDeliveryLimit" value={tx('Free from (KM, products price)')} />
            <TextInput
              id="freeDeliveryLimit"
              type="number"
              step="0.01"
              min="0"
              value={value.freeDeliveryLimit}
              placeholder="130.00"
              onChange={(e) => set({ freeDeliveryLimit: e.target.value })}
            />
          </div>
        ) : null}
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {value.freeDeliveryEnabled
            ? tx('Orders whose products cost {limit} KM or more get free delivery. A courier with its own limit below uses its own.', {
                limit: value.freeDeliveryLimit || '…',
              })
            : tx('Switched off: the delivery is paid, whatever the order costs, except with a courier that has its own limit below.')}
        </p>
      </div>

      <div className="space-y-3">
        <div>
          <p className="text-base font-semibold text-gray-900 dark:text-white">{tx('Couriers')}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {tx('The customer picks one at the checkout and sees its logo, price and description. The first one is picked in advance.')}
          </p>
        </div>

        {value.couriers.map((courier, index) => (
          <div
            key={courier.id}
            className="grid gap-3 rounded-lg border border-gray-200 p-4 dark:border-gray-700 sm:grid-cols-[96px_1fr]"
          >
            <div className="flex flex-col items-center gap-2">
              <div className="flex h-16 w-24 items-center justify-center overflow-hidden rounded border border-gray-200 bg-white dark:border-gray-600">
                {courier.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img alt="" src={`${S3_URL}/${courier.logo}`} className="max-h-full max-w-full object-contain" />
                ) : (
                  <span className="text-xs text-gray-400">{tx('No logo')}</span>
                )}
              </div>
              <label className="cursor-pointer text-xs text-purple-600 hover:underline dark:text-purple-300">
                {uploading === courier.id ? tx('Uploading...') : courier.logo ? tx('Change logo') : tx('Add logo')}
                <input
                  type="file"
                  accept="image/webp,image/jpeg,image/png,image/svg+xml"
                  className="hidden"
                  disabled={uploading === courier.id}
                  onChange={(e) => {
                    uploadLogo(courier.id, e.target.files?.[0])
                    e.target.value = ''
                  }}
                />
              </label>
              {courier.logo && (
                <button
                  type="button"
                  className="text-xs text-gray-500 hover:underline"
                  onClick={() => setCourier(courier.id, { logo: '' })}
                >
                  {tx('Remove logo')}
                </button>
              )}
            </div>
            <div className="space-y-3">
              {courier.pickup && (
                <p className="inline-block rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800 dark:bg-green-900/40 dark:text-green-200">
                  {tx('Personal pickup: the customer comes for the parcel, always free')}
                </p>
              )}
              <div className={`grid gap-3 ${courier.pickup ? '' : courier.noFree ? 'sm:grid-cols-[1fr_120px]' : 'sm:grid-cols-[1fr_120px_150px]'}`}>
                <div>
                  <Label htmlFor={`courier-name-${courier.id}`} value={tx('Name')} />
                  <TextInput
                    id={`courier-name-${courier.id}`}
                    value={courier.name}
                    maxLength={60}
                    placeholder="BH Pošta"
                    onChange={(e) => setCourier(courier.id, { name: e.target.value })}
                  />
                </div>
                {!courier.pickup && (
                <div>
                  <Label htmlFor={`courier-price-${courier.id}`} value={tx('Price (KM)')} />
                  <TextInput
                    id={`courier-price-${courier.id}`}
                    type="number"
                    step="0.01"
                    min="0"
                    value={courier.price}
                    placeholder="10.00"
                    onChange={(e) => setCourier(courier.id, { price: e.target.value })}
                  />
                </div>
                )}
                {!courier.pickup && !courier.noFree && (
                <div>
                  <Label htmlFor={`courier-free-${courier.id}`} value={tx('Free from (KM)')} />
                  <TextInput
                    id={`courier-free-${courier.id}`}
                    type="number"
                    step="0.01"
                    min="0"
                    value={courier.freeFrom}
                    placeholder={value.freeDeliveryEnabled && value.freeDeliveryLimit ? value.freeDeliveryLimit : tx('none')}
                    onChange={(e) => setCourier(courier.id, { freeFrom: e.target.value })}
                  />
                </div>
                )}
              </div>
              {!courier.pickup && (
              <>
              <ToggleSwitch
                checked={!courier.noFree}
                label={tx('Can be free')}
                onChange={(on) => setCourier(courier.id, { noFree: !on })}
              />
              <p className="-mt-1 text-xs text-gray-500 dark:text-gray-400">
                {courier.noFree
                  ? tx('Never free: the customer always pays this courier and the site says nothing about free delivery for it.')
                  : parseFloat(courier.freeFrom) > 0
                  ? tx('Free with this courier for orders from {limit} KM.', { limit: courier.freeFrom })
                  : value.freeDeliveryEnabled && parseFloat(value.freeDeliveryLimit) > 0
                    ? tx('Empty: the shop limit applies ({limit} KM).', { limit: value.freeDeliveryLimit })
                    : tx('Empty: always paid with this courier.')}
              </p>
              </>
              )}
              <div>
                <Label htmlFor={`courier-description-${courier.id}`} value={tx('Description for the customer (optional)')} />
                <Textarea
                  id={`courier-description-${courier.id}`}
                  rows={2}
                  maxLength={500}
                  value={courier.description}
                  placeholder={tx('e.g. Delivery in 1-2 working days, paid on delivery.')}
                  onChange={(e) => setCourier(courier.id, { description: e.target.value })}
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Checkbox
                    id={`courier-active-${courier.id}`}
                    checked={courier.active}
                    onChange={(e) => setCourier(courier.id, { active: e.target.checked })}
                  />
                  <Label htmlFor={`courier-active-${courier.id}`} value={tx('Offered on the site')} />
                </div>
                <div className="flex gap-2">
                  <Button size="xs" color="gray" disabled={index === 0} aria-label={tx('Move up')} onClick={() => move(index, -1)}>
                    <HiArrowUp />
                  </Button>
                  <Button
                    size="xs"
                    color="gray"
                    disabled={index === value.couriers.length - 1}
                    aria-label={tx('Move down')}
                    onClick={() => move(index, 1)}
                  >
                    <HiArrowDown />
                  </Button>
                  <Button
                    size="xs"
                    color="failure"
                    aria-label={tx('Remove courier')}
                    onClick={() => set({ couriers: value.couriers.filter((x) => x.id !== courier.id) })}
                  >
                    <HiTrash />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}

        <div className="flex flex-wrap gap-2">
        <Button
          size="sm"
          color="gray"
          disabled={value.couriers.length >= 10}
          onClick={() =>
            set({
              couriers: [
                ...value.couriers,
                { id: `c${Date.now()}`, name: '', price: value.cost || '', description: '', logo: '', active: true, freeFrom: '', noFree: false, pickup: false },
              ],
            })
          }
        >
          {tx('Add courier')}
        </Button>
        {!value.couriers.some((courier) => courier.pickup) && (
          <Button
            size="sm"
            color="gray"
            disabled={value.couriers.length >= 10}
            onClick={() =>
              set({
                couriers: [
                  ...value.couriers,
                  {
                    id: `pickup${Date.now()}`,
                    name: 'Lično preuzimanje',
                    price: '0',
                    description: 'Paket preuzimate lično u našoj radnji: Blagoja Parovića 108, Banja Luka. Javimo vam kad je spreman.',
                    logo: '',
                    active: true,
                    freeFrom: '',
                    noFree: false,
                    pickup: true,
                  },
                ],
              })
            }
          >
            {tx('Add personal pickup')}
          </Button>
        )}
        </div>

        {active.length === 0 && (
          <div className="max-w-xs">
            <Label htmlFor="deliveryCost" value={tx('Delivery price without couriers (KM)')} />
            <TextInput
              id="deliveryCost"
              type="number"
              step="0.01"
              min="0"
              value={value.cost}
              placeholder="0.00"
              onChange={(e) => set({ cost: e.target.value })}
            />
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              {tx('No courier is offered, so the customer does not pick one and pays this price.')}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default DeliverySettings
