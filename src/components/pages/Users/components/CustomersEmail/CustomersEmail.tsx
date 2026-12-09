'use client'
import { tx } from '@/shared/i18n'
import { modalRoot } from '@/shared/helpers/modalRoot'
import { WarningModal } from '@/components/common'
import PromoCodesAPI from '@/services/promoCodes'
import { sendEmailToCustomers } from '@/services/customersEmail'
import { PromoCode, User } from '@/shared/types'
import { Button, FileInput, Label, Modal, Select, TextInput, Textarea, ToggleSwitch } from 'flowbite-react'
import { StoreManagerAPI } from '@/services'
import { useS3ManagerStore } from '@/store/store'
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { useModalScroll } from '@/shared/hooks/useModalScroll'

type Props = {
  // the customers ticked in the table, on any page
  selected: User[]
  onClear: () => void
}

const empty = { subject: '', headline: '', content: '', promoCodeId: '', imageUrl: '' }

/** The bar above the customers table and the e-mail the admin writes to the ticked customers. */
export const CustomersEmail: React.FC<Props> = ({ selected, onClear }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState(empty)
  const [promoCodes, setPromoCodes] = useState<PromoCode[]>([])
  const [html, setHtml] = useState(false)
  const [preview, setPreview] = useState(false)
  const [uploading, setUploading] = useState(false)
  const { getS3FormData } = useS3ManagerStore()
  useModalScroll(isOpen)

  useEffect(() => {
    if (!isOpen) return
    PromoCodesAPI.getPromoCodes({ order: 'DESC', field: 'createdAt' }, { offset: 0, limit: 200 }).then((data) => {
      const now = Date.now()
      setPromoCodes((data?.rows ?? []).filter((p) => !p.endsAt || new Date(p.endsAt).getTime() > now))
    })
  }, [isOpen])

  if (selected.length === 0) return null

  // stored in the image bucket like the product images; the e-mail links to it
  const upload = async (file?: File) => {
    if (!file) return
    setUploading(true)
    const s3Data = await getS3FormData()
    let uploaded = false
    if (s3Data?.url) {
      const formData = new FormData()
      for (const [key, field] of Object.entries(s3Data.fields)) formData.append(key, field as string)
      formData.append('file', file)
      uploaded = await StoreManagerAPI.uploadImagesOnS3(formData, s3Data.url)
      if (uploaded) setForm((f) => ({ ...f, imageUrl: `${process.env.S3_URL}/${s3Data.fields.key}` }))
    }
    setUploading(false)
    if (!uploaded) toast(tx('Upload failed'), { type: 'error', autoClose: 2500 })
  }

  const set = (name: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [name]: e.target.value }))
  const ready = form.subject.trim() && (html || form.headline.trim()) && form.content.trim() && !uploading
  const promo = promoCodes.find((p) => p.id === form.promoCodeId)

  const send = async () => {
    setLoading(true)
    const { recipients, error } = await sendEmailToCustomers({
      userIds: selected.map((u) => u.id),
      subject: form.subject,
      headline: form.headline,
      content: form.content,
      promoCodeId: form.promoCodeId || null,
      imageUrl: form.imageUrl || null,
      html,
    })
    setLoading(false)
    setConfirm(false)
    if (error) {
      toast(error, { type: 'error', hideProgressBar: true })
      return
    }
    toast(tx('Email sent to {count} customers', { count: recipients ?? 0 }), {
      type: 'success',
      hideProgressBar: true,
      autoClose: 3000,
    })
    setIsOpen(false)
    setForm(empty)
    setHtml(false)
    setPreview(false)
    onClear()
  }

  return (
    <>
      <div className="w-full flex flex-wrap items-center gap-3 mt-3 p-3 rounded-xl bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 text-sm">
        <span className="font-medium text-gray-800 dark:text-gray-100">
          {tx('Selected customers')}: {selected.length}
        </span>
        <Button size="xs" color="purple" onClick={() => setIsOpen(true)}>
          {tx('Send email')}
        </Button>
        <button type="button" className="text-gray-600 dark:text-gray-300 hover:underline" onClick={onClear}>
          {tx('Clear selection')}
        </button>
      </div>

      <Modal root={modalRoot()} dismissible show={isOpen} onClose={() => !loading && setIsOpen(false)} size="lg">
        <Modal.Header className="border-b border-gray-200 dark:border-gray-700">
          {tx('Email to the selected customers')} ({selected.length})
        </Modal.Header>
        <Modal.Body className="space-y-4">
          <p className="text-xs text-gray-500 dark:text-gray-400 max-h-16 overflow-auto">
            {selected.map((u) => u.fullName || u.email).join(', ')}
          </p>
          <div>
            <Label htmlFor="ce-subject" value={tx('Email Subject')} />
            <TextInput id="ce-subject" value={form.subject} onChange={set('subject')} className="mt-1" placeholder={tx('Enter email subject...')} />
          </div>
          <div>
            <Label htmlFor="ce-headline" value={html ? `${tx('Email Headline')} (${tx('optional')})` : tx('Email Headline')} />
            <TextInput id="ce-headline" value={form.headline} onChange={set('headline')} className="mt-1" placeholder={tx('Enter email headline...')} />
          </div>
          <div>
            <Label htmlFor="ce-image" value={tx('Picture (optional)')} />
            <FileInput id="ce-image" accept="image/*" className="mt-1" disabled={uploading} onChange={(e) => upload(e.target.files?.[0])} />
            {uploading && <p className="mt-1 text-xs text-gray-500">{tx('Uploading...')}</p>}
            {form.imageUrl && (
              <div className="mt-2 flex items-start gap-2">
                <img src={form.imageUrl} alt="" className="max-h-32 rounded border border-gray-200 dark:border-gray-700" />
                <button type="button" className="text-xs text-red-500 hover:underline" onClick={() => setForm((f) => ({ ...f, imageUrl: '' }))}>
                  {tx('Remove')}
                </button>
              </div>
            )}
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{tx('Shown under the headline, across the whole email.')}</p>
          </div>
          <div>
            <div className="flex items-center justify-between gap-2">
              <Label htmlFor="ce-content" value={tx('Email message')} />
              <ToggleSwitch checked={html} label="HTML" onChange={(on) => { setHtml(on); setPreview(false) }} />
            </div>
            {html && preview ? (
              <iframe
                title={tx('Preview')}
                sandbox=""
                className="mt-1 w-full h-72 rounded border border-gray-200 dark:border-gray-700 bg-white"
                srcDoc={form.content}
              />
            ) : (
              <Textarea
                id="ce-content"
                value={form.content}
                onChange={set('content')}
                rows={html ? 12 : 7}
                className={`mt-1 ${html ? 'font-mono text-xs' : ''}`}
                placeholder={html ? '<p>...</p>' : tx('Write your email message here...')}
              />
            )}
            <div className="mt-1 flex items-center justify-between gap-2 text-xs text-gray-500 dark:text-gray-400">
              <span>
                {html
                  ? tx('HTML: a piece of HTML goes into the shop layout; a whole document (<html> or <!DOCTYPE>) is sent exactly as written.')
                  : tx('An empty line starts a new paragraph.')}
              </span>
              {html && (
                <button type="button" className="shrink-0 text-purple-600 hover:underline" onClick={() => setPreview((p) => !p)}>
                  {preview ? tx('Edit') : tx('Preview')}
                </button>
              )}
            </div>
          </div>
          <div>
            <Label htmlFor="ce-promo" value={tx('Reward (promo code)')} />
            <Select id="ce-promo" value={form.promoCodeId} onChange={set('promoCodeId')} className="mt-1">
              <option value="">{tx('No reward')}</option>
              {promoCodes.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.code} · {p.discountPercentage}%
                </option>
              ))}
            </Select>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              {tx('Each selected customer gets the code on their profile, and the email shows it.')}
            </p>
          </div>
        </Modal.Body>
        <Modal.Footer className="border-t border-gray-200 dark:border-gray-700">
          <Button color="purple" disabled={!ready || loading} isProcessing={loading} onClick={() => setConfirm(true)}>
            {tx('Send Email')}
          </Button>
          <Button color="gray" disabled={loading} onClick={() => setIsOpen(false)}>
            {tx('Cancel')}
          </Button>
        </Modal.Footer>
      </Modal>

      {confirm && (
        <WarningModal
          isOpen={confirm}
          onSave={send}
          onClose={() => setConfirm(false)}
          message={
            promo
              ? tx('Send the email to {count} customers and give each of them the code {code}?', { count: selected.length, code: promo.code })
              : tx('Send the email to {count} customers?', { count: selected.length })
          }
          isLoading={loading}
          buttonColor="blue"
        />
      )}
    </>
  )
}
