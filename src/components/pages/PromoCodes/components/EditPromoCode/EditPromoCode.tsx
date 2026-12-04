'use client'
import { tx } from '@/shared/i18n'

import { PromoCodeFormBody } from '@/shared/types'
import { usePromoCodesSliceStore } from '@/store/store'
import { Button, Label, TextInput } from 'flowbite-react'

import React, { SyntheticEvent, useRef, useState } from 'react'
import { toast } from 'react-toastify'
import { Loader } from '@/components/common'
import PromoCategories from '@/components/pages/PromoCodes/components/PromoCategories/PromoCategories'
import FirstOrderOnly from '@/components/pages/PromoCodes/components/FirstOrderOnly/FirstOrderOnly'
import PromoCodeHeader from '../AddEditPromoCodeHedaer/Header'
import isoToDatetimeLocal, { datetimeLocalToIso } from '@/shared/helpers/isoToDatetimeLocal'
import AssignUsers from './components/AssignUsers/AssignUsers'
import { useSingleFlight } from '@/shared/hooks/useEnterSave'

const EditPromoCode: React.FC = () => {
  const { editPromoCode, activePromoCode } = usePromoCodesSliceStore()
  const [categoryIds, setCategoryIds] = useState<string[]>((activePromoCode as any)?.categoryIds ?? [])
  const [firstOrderOnly, setFirstOrderOnly] = useState<boolean>(activePromoCode?.firstOrderOnly ?? false)

  const [loader, setLoader] = useState(false)
  const promoCodeDataRef = useRef<PromoCodeFormBody>({
    code: activePromoCode.code,
    discountPercentage: activePromoCode.discountPercentage,
    endsAt: activePromoCode.endsAt,
    startsAt: activePromoCode.startsAt,
  })
  const formRef = useRef<HTMLFormElement>(null)

  const startTimeFormated = isoToDatetimeLocal(activePromoCode.startsAt)
  const endTimeFormated = isoToDatetimeLocal(activePromoCode.endsAt)

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target

    promoCodeDataRef.current = {
      ...promoCodeDataRef.current,
      [name]: value,
    }
  }

  // const resetData = () => {
  //   formRef.current && formRef.current.reset()
  //   promoCodeDataRef.current = {} as PromoCodeFormBody
  // }

  const saveFunction = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!promoCodeDataRef.current.code) return

    const _promoCode: PromoCodeFormBody = {
      code: promoCodeDataRef.current.code,
      startsAt: datetimeLocalToIso(promoCodeDataRef.current.startsAt),
      endsAt: datetimeLocalToIso(promoCodeDataRef.current.endsAt),
      discountPercentage: promoCodeDataRef.current.discountPercentage,
      categoryIds,
      firstOrderOnly,
    }

    setLoader(true)
    const request = await editPromoCode(activePromoCode.id, _promoCode)
    setLoader(false)

    if (request) {
      toast(`${_promoCode.code} is changed!`, {
        hideProgressBar: true,
        autoClose: 2000,
        type: 'success',
      })

      // resetData()
    }
  }

  // Enter in a field submits the form; a second Enter or click while saving does nothing
  const saveFunctionOnce = useSingleFlight(saveFunction)

  if (loader) {
    return (
      <div className="flex flex-col  w-full ">
        <PromoCodeHeader title={tx("Edit promo code:")} />
        <Loader />
      </div>
    )
  }

  return (
    <div className="flex flex-col  w-full ">
      <PromoCodeHeader title={tx("Edit promo code:")} />

      <form
        ref={formRef}
        onSubmit={saveFunctionOnce}
        className="flex flex-col items-start gap-4 w-full max-w-xl  "
      >
        {/* CODE NAME */}
        <div className="w-full">
          <div className="mb-2 block">
            <Label htmlFor="code" value={tx("Name (Code)  ")} />
          </div>
          <TextInput
            name="code"
            onChange={handleInputChange}
            id="code"
            required
            type="text"
            defaultValue={activePromoCode?.code ? activePromoCode.code : ''}
          />
        </div>

        {/* DISCOUNT */}
        <div className="w-full">
          <div className="mb-2 block">
            <Label htmlFor="discountPercentage" value={tx("Discount percentage")} />
          </div>
          <TextInput
            name="discountPercentage"
            onChange={handleInputChange}
            id="discountPercentage"
            required
            type="text"
            defaultValue={
              activePromoCode?.discountPercentage
                ? activePromoCode.discountPercentage
                : ''
            }
          />
        </div>

        <PromoCategories value={categoryIds} onChange={setCategoryIds} />

        <FirstOrderOnly value={firstOrderOnly} onChange={setFirstOrderOnly} />

        {/* START DATE */}
        <div className="w-full">
          <div className="mb-2 block">
            <Label htmlFor="startsAt" value={tx("Start time")} />
          </div>
          <TextInput
            name="startsAt"
            onChange={handleInputChange}
            id="startsAt"
            required
            type="datetime-local"
            defaultValue={startTimeFormated}
          />
        </div>

        {/* END DATE */}
        <div className="w-full">
          <div className="mb-2 block">
            <Label htmlFor="endsAt" value={tx("End time")} />
          </div>
          <TextInput
            name="endsAt"
            onChange={handleInputChange}
            id="endsAt"
            required
            type="datetime-local"
            defaultValue={endTimeFormated}
          />
        </div>

        <AssignUsers />

        <Button className="mt-6" type="submit" color="purple">
          {tx("Save")}
        </Button>
      </form>
    </div>
  )
}

export default EditPromoCode
