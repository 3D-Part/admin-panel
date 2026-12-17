'use client'
import { tx } from '@/shared/i18n'
import { modalRoot } from '@/shared/helpers/modalRoot'
import { CustomerProfileForm } from '@/components/common/CustomerFlag/CustomerFlag'

import getOrderStatusLabel from '@/shared/helpers/getOrderStatusLabel'
import OrderDetails from '@/components/pages/Orders/components/OrderDetails'
import { User, Order } from '@/shared/types'
import { UserAvatar } from '@/components/common/UserAvatar/UserAvatar'
import { avatarImageSrc, avatarOf, useCustomerAvatars } from '@/shared/helpers/avatars'
import { Button, Modal, Table, TextInput, Label, Select } from 'flowbite-react'
import React, { useEffect, useState, useRef } from 'react'
import { toast } from 'react-toastify'
import UsersAPI from '@/services/users'
import { BackofficeAPI } from '@/services'
import { CustomerTier } from '@/services/backoffice'
import { SettingsAPI } from '@/services'
import { readTierRows, sortTiers } from '@/shared/helpers/tiers'
import { useEnterSave } from '@/shared/hooks/useEnterSave'
import { shortDateTime } from '@/shared/helpers/dateTimeFormat'

// the tiers of the shop, set in Settings
type ShopTier = { id: string; name: string; discount: number }

type UserDetailType = {
  name: string
  value: string | null
  className?: string
  vertical?: boolean
}

const UserDetail: React.FC<UserDetailType> = ({
  value,
  name,
  vertical,
  className = '',
}) => {
  return (
    <div
      className={`className flex justify-between  gap-4 flex-1 basis-[48%] rounded-lg bg-gray-100 dark:bg-slate-600 text-gray-900 dark:text-white p-3 ${
        vertical ? 'flex-col items-start' : 'items-center'
      }`}
    >
      <p className="font-semibold">{name}</p>
      <span className="text-gray-600 dark:text-gray-300">
        {value ? value : '-'}
      </span>
    </div>
  )
}

type OrderWrapperType = {
  order: Order
  onClick: (activeOrder: Order) => void
}
const OrderWrapper: React.FC<OrderWrapperType> = ({ order, onClick }) => {
  const { orderNumber, price, products, status, total } = order

  return (
    <Table.Row
      onClick={() => onClick(order)}
      className="bg-white dark:border-gray-700 dark:bg-gray-800"
    >
      <Table.Cell className="cursor-pointer">{orderNumber}</Table.Cell>
      <Table.Cell>{price}</Table.Cell>
      <Table.Cell>{products.length}</Table.Cell>
      <Table.Cell>{getOrderStatusLabel(status)}</Table.Cell>
      <Table.Cell>{total}KM</Table.Cell>
    </Table.Row>
  )
}

type UserDetailsType = {
  user: User
  isOpen: boolean
  onClose: () => void
  onUserUpdated?: (updatedUser: User) => void
}

const UserDetails: React.FC<UserDetailsType> = ({
  user,
  isOpen,
  onClose,
  onUserUpdated,
}) => {
  const [isOrderDetailsVisible, setIsOrderDetailsVisible] = useState(false)
  const [activeOrder, setActiveOrder] = useState<Order>({} as Order)
  const discountRef = useRef<HTMLInputElement>(null)
  const [isUpdating, setIsUpdating] = useState(false)
  const [isSendingReset, setIsSendingReset] = useState(false)
  // the avatar shown here follows what the staff give the customer
  const [image, setImage] = useState<string | null>(user.image)
  const [pickingAvatar, setPickingAvatar] = useState(false)
  const [savingAvatar, setSavingAvatar] = useState(false)
  const avatars = useCustomerAvatars()

  const giveAvatar = async (next: string | null) => {
    setSavingAvatar(true)
    const saved = await BackofficeAPI.setCustomerAvatar(user.id, next)
    setSavingAvatar(false)
    if (!saved) {
      toast(tx('The avatar was not saved'), { type: 'error', autoClose: 3000 })
      return
    }
    setImage(next)
    // the row of the users list shows the same object when the modal closes
    user.image = next
    setPickingAvatar(false)
    onUserUpdated?.({ ...user, image: next })
    toast(next ? tx('Avatar changed') : tx('Avatar removed'), { type: 'success', autoClose: 2000 })
  }

  const sendPasswordReset = async () => {
    setIsSendingReset(true)
    // the customer gets a 6-digit code and a link to the shop's page to type it
    const { data, error } = await BackofficeAPI.sendPasswordReset(user.id)
    setIsSendingReset(false)
    toast(
      data
        ? tx("Email sent to {email}. The customer types the code from it on the site and picks the new password.", { email: data.email })
        : `${tx("The email could not be sent")}${error ? `: ${tx(error)}` : ''}`,
      { type: data ? 'success' : 'error', autoClose: data ? 4000 : 6000 }
    )
  }

  const {
    id,
    fullName,
    email,
    role,
    provider,
    phone,
    state,
    city,
    postCode,
    street,
    orders,
    availablePoints,
    usedPoints,
    reservedPoints,
  } = user

  const [tier, setTier] = useState((user as any).tier ?? '')
  const [tierInfo, setTierInfo] = useState<CustomerTier | null>(null)

  useEffect(() => {
    BackofficeAPI.getCustomerTier(id).then(setTierInfo)
  }, [id, tier])

  // the tiers of the shop, lowest first
  const [shopTiers, setShopTiers] = useState<ShopTier[]>([])
  useEffect(() => {
    SettingsAPI.getShopSettings().then((data) => {
      const rows = sortTiers(readTierRows((data as any)?.settings))
      setShopTiers(rows.map((row) => ({ id: row.id, name: row.name, discount: Number(row.discount) || 0 })))
    })
  }, [])
  // a tier the user has that was removed from the settings is shown as none
  const tierName = (id: string | null) => shopTiers.find((item) => item.id === id)?.name ?? 'No tier'

  const handleTierChange = async (value: string) => {
    const previous = tier
    setTier(value)
    setIsUpdating(true)
    const result = await UsersAPI.updateUserProfile(id, {
      tier: value || null,
    } as any)
    setIsUpdating(false)
    if (result) {
      toast(tx("Tier updated"), { hideProgressBar: true, autoClose: 2000, type: 'success' })
      if (onUserUpdated) onUserUpdated(result)
    } else {
      setTier(previous)
    }
  }

  const selectActiveOrder = (activeOrder: Order) => {
    setActiveOrder(activeOrder)
    setIsOrderDetailsVisible(true)
  }

  const handleDiscountSave = async () => {
    const discountValue = Number(discountRef.current?.value || '0') || 0
    // same limits as the API
    if (
      !Number.isInteger(discountValue) ||
      discountValue < 0 ||
      discountValue > 40
    ) {
      toast(tx("Discount must be a whole number between 0 and 40"), {
        hideProgressBar: true,
        autoClose: 2000,
        type: 'error',
      })
      return
    }

    setIsUpdating(true)
    const result = await UsersAPI.updateUserProfile(id, {
      discount: discountValue,
    })
    setIsUpdating(false)

    if (result) {
      toast(tx("Discount updated successfully!"), {
        hideProgressBar: true,
        autoClose: 2000,
        type: 'success',
      })
      if (onUserUpdated) {
        onUserUpdated(result)
      }
    } else {
      toast(tx("Failed to update discount"), {
        hideProgressBar: true,
        autoClose: 2000,
        type: 'error',
      })
    }
  }

  // Enter in the discount field saves it
  const onDiscountEnter = useEnterSave(handleDiscountSave, isUpdating)

  return (
    <>
      <Modal root={modalRoot()}
        className={`${isOrderDetailsVisible ? 'hiddne' : ''}`}
        dismissible
        show={isOpen}
        onClose={onClose}
        size="4xl"
      >
        <Modal.Header>
          {tx("Customer ID:")}{' '}<span className="text-gray-400">#{id}</span>
        </Modal.Header>
        <Modal.Body>
          {/* the avatar the customer picked on the shop's profile page; the staff can change it */}
          <div className="mb-4">
            <div className="flex flex-wrap items-center gap-3">
              <UserAvatar image={image} name={fullName} size={56} />
              <div className="text-sm">
                <div className="font-medium text-gray-900 dark:text-white">{tx('Avatar')}</div>
                <div className="text-gray-500 dark:text-gray-400">
                  {avatarOf(image, avatars)?.name ?? tx('No avatar picked')}
                </div>
              </div>
              <Button size="xs" color="gray" onClick={() => setPickingAvatar((open) => !open)}>
                {pickingAvatar ? tx('Close') : tx('Change avatar')}
              </Button>
            </div>
            {pickingAvatar && (
              <div className="mt-3 rounded-lg border border-gray-200 p-3 dark:border-gray-700">
                <div className="flex flex-wrap gap-2">
                  {avatars.map((avatar) => (
                    <button
                      key={avatar.id}
                      type="button"
                      disabled={savingAvatar}
                      title={avatar.hidden ? `${avatar.name} (${tx('not offered to customers')})` : avatar.name}
                      onClick={() => giveAvatar(avatar.id)}
                      className={`rounded-full transition hover:scale-105 disabled:opacity-60 ${
                        image === avatar.id ? 'ring-2 ring-purple-500 ring-offset-2 dark:ring-offset-gray-800' : ''
                      } ${avatar.hidden ? 'opacity-50' : ''}`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={avatarImageSrc(avatar)}
                        alt={avatar.name}
                        className="h-12 w-12 rounded-full bg-gray-100 object-cover dark:bg-gray-700"
                      />
                    </button>
                  ))}
                </div>
                {image && (
                  <Button className="mt-3" size="xs" color="light" disabled={savingAvatar} onClick={() => giveAvatar(null)}>
                    {tx('Remove the avatar')}
                  </Button>
                )}
              </div>
            )}
          </div>
          <div className="flex flex-wrap gap-4">
            <UserDetail
              className="cursor-pointer"
              name="Full name:"
              value={fullName}
            />
            <UserDetail name="Email:" value={email} />
            <UserDetail name="Phone:" value={phone} />
            <UserDetail name="State:" value={state} />
            <UserDetail name="City:" value={city} />
            <UserDetail name="Street:" value={street} />
            <UserDetail name="Post Code:" value={postCode} />
            <UserDetail name="Role:" value={role} />
            <UserDetail name="Provider:" value={provider} />
            <UserDetail name={tx('Registered:')} value={shortDateTime(user.createdAt, true)} />
            <UserDetail name={tx('Last login:')} value={shortDateTime(user.lastLoginAt, true)} />
            <UserDetail
              name={tx('Shop e-mails:')}
              value={
                user.marketingConsent == null
                  ? tx('Not answered yet')
                  : `${tx(user.marketingConsent ? 'Yes' : 'No')}, ${shortDateTime(user.marketingConsentAt, true)}`
              }
            />
            <div className="flex w-full flex-wrap gap-4">
              <UserDetail
                name="Available points:"
                value={String(availablePoints)}
              />

              <UserDetail name="Used points:" value={String(usedPoints)} />
              <UserDetail
                name="Reserved points:"
                value={String(reservedPoints)}
              />
            </div>

            <div className="w-full mt-4 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
              <Label htmlFor="customer-tier" value={tx("Discount tier")} />
              <div className="flex gap-3 items-center mt-1">
                <Select
                  id="customer-tier"
                  value={tier}
                  onChange={(e) => handleTierChange(e.target.value)}
                  disabled={isUpdating}
                >
                  <option value="">{tx("No tier")}</option>
                  {shopTiers.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name} ({item.discount}%)
                    </option>
                  ))}
                </Select>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {tx("Set by hand. Percentages and thresholds are in Customers → Discount tiers")}
                </span>
              </div>
              {tierInfo && (
                <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
                  Spent {tierInfo.spend.toFixed(2)} KM
                  {tierInfo.period === '12m' ? ' in the last 12 months' : ' in total'}
                  {tierInfo.spendTier && `, enough for ${tierName(tierInfo.spendTier)}`}
                  . The customer gets{' '}
                  <strong>{tierName(tierInfo.tier)}</strong>.
                </p>
              )}
            </div>

            <CustomerProfileForm email={email} />

            {/* Discount Section */}
            <div className="w-full mt-4 p-4 rounded-lg bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800">
              <Label
                htmlFor="discount"
                value={tx("Customer discount (%)")}
                className="text-sm font-semibold text-purple-700 dark:text-purple-300 mb-2 block"
              />
              <div className="flex gap-3 items-center" onKeyDown={onDiscountEnter}>
                <TextInput
                  id="discount"
                  type="number"
                  min="0"
                  max="40"
                  step="1"
                  ref={discountRef}
                  defaultValue={user.discount || 0}
                  placeholder="0"
                  className="w-32"
                />
                <span className="text-gray-500 dark:text-gray-400">%</span>
                <Button
                  size="sm"
                  color="purple"
                  onClick={handleDiscountSave}
                  isProcessing={isUpdating}
                  disabled={isUpdating}
                >
                  {tx("Save Discount")}
                </Button>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                {tx("This discount will be applied to all orders for this user.")}
              </p>
            </div>
          </div>

          {orders.length > 0 && (
            <div className="mt-8 text-gray-900 dark:text-white">
              <h3 className="font-semibold text-xl mb-4">{tx("Orders:")}</h3>
              <Table>
                <Table.Head>
                  <Table.HeadCell>{tx("Order Number")}</Table.HeadCell>
                  <Table.HeadCell>{tx("Price")}</Table.HeadCell>
                  <Table.HeadCell>{tx("Products number")}</Table.HeadCell>
                  <Table.HeadCell>{tx("Status")}</Table.HeadCell>
                  <Table.HeadCell>{tx("Total")}</Table.HeadCell>
                </Table.Head>

                <Table.Body className="divide-y">
                  {orders.map((order) => {
                    return (
                      <OrderWrapper
                        onClick={selectActiveOrder}
                        key={order.id}
                        order={order}
                      />
                    )
                  })}
                </Table.Body>
              </Table>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer className="justify-between">
          <Button
            color="gray"
            disabled={isSendingReset}
            isProcessing={isSendingReset}
            onClick={sendPasswordReset}
          >
            {tx("Send password reset email")}
          </Button>
          <Button onClick={onClose}>{tx("Close")}</Button>
        </Modal.Footer>
      </Modal>

      {isOrderDetailsVisible && (
        <OrderDetails
          isOpen={isOrderDetailsVisible}
          onClose={() => setIsOrderDetailsVisible(false)}
          order={activeOrder}
        />
      )}
    </>
  )
}

export default UserDetails
