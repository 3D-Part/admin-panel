'use client'
import { tx } from '@/shared/i18n'

import FlagPicker from '@/components/common/FlagPicker/FlagPicker'
import { useCustomerFlagTypes } from '@/shared/helpers/customerFlags'
import { useUsersSliceStore } from '@/store/store'

/** While the customers are sorted by status: which statuses go first. */
const UsersFlagPicker = () => {
  const { sortFiled, flagPick, setFlagPick, changeCurrentPage } = useUsersSliceStore()
  const customerFlags = useCustomerFlagTypes()
  if (sortFiled !== 'customerFlag') return null
  return (
    <FlagPicker
      types={customerFlags}
      picked={flagPick}
      label={tx('Customer statuses')}
      onChange={(pick) => {
        setFlagPick(pick)
        changeCurrentPage(1)
      }}
    />
  )
}

export default UsersFlagPicker
