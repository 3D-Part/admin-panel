'use client'
import { tx } from '@/shared/i18n'

import FlagPicker from '@/components/common/FlagPicker/FlagPicker'
import { useCustomerFlagTypes, useOrderFlagTypes } from '@/shared/helpers/customerFlags'
import { useOrdersStore } from '@/store/store'

/** While the orders are sorted by order flag or customer status: which ones go first. */
const OrdersFlagPicker = () => {
  const { sortFiled, flagPick, setFlagPick, changeCurrentPage } = useOrdersStore()
  const orderFlags = useOrderFlagTypes()
  const customerFlags = useCustomerFlagTypes()
  if (sortFiled !== 'flag' && sortFiled !== 'customerFlag') return null
  const byOrder = sortFiled === 'flag'
  return (
    <FlagPicker
      types={byOrder ? orderFlags : customerFlags}
      picked={flagPick}
      label={tx(byOrder ? 'Order flags' : 'Customer statuses')}
      onChange={(pick) => {
        setFlagPick(pick)
        changeCurrentPage(1)
      }}
    />
  )
}

export default OrdersFlagPicker
