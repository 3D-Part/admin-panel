'use client'

import React, { useEffect, useState } from 'react'
import { User } from '@/shared/types'
import { CustomersEmail } from './components/CustomersEmail/CustomersEmail'
import { UsersTable } from './components/UsersTable/UsersTable'
import { useUsersSliceStore } from '@/store/store'
import { UsersHeader } from '@/components/pages/Users/components/UsersHeader/UsersHeader'

export const Users = () => {
  const { currentPage, totalPages, changeCurrentPage } = useUsersSliceStore()
  // ticked customers, kept while paging and searching, by id
  const [selected, setSelected] = useState<Record<string, User>>({})
  const toggle = (users: User[], on: boolean) =>
    setSelected((current) => {
      const next = { ...current }
      users.forEach((user) => {
        if (on) next[user.id] = user
        else delete next[user.id]
      })
      return next
    })

  useEffect(() => {
    if (currentPage > totalPages && currentPage > 1) {
      changeCurrentPage(currentPage - 1)
    }
  }, [changeCurrentPage, currentPage, totalPages])

  return (
    <div className="w-full flex flex-col h-full">
      <UsersHeader />
      <CustomersEmail selected={Object.values(selected)} onClear={() => setSelected({})} />
      <UsersTable selected={selected} onToggle={toggle} />
    </div>
  )
}
