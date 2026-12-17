'use client'
import { UserAvatar } from '@/components/common/UserAvatar/UserAvatar'
import { tx } from '@/shared/i18n'

import { Checkbox, Table } from 'flowbite-react'
import { Pagination } from '@/components/common/TablePagination/TablePagination'
import React, { useCallback, useEffect, useState } from 'react'
import { TableItem } from './TableItem/TableItem'
import {
  CustomerFlagBadge,
  useCustomerProfiles,
} from '@/components/common/CustomerFlag/CustomerFlag'
import { useUsersSliceStore } from '@/store/store'
import {
  Loader,
  ResponsiveTableWrapper,
  MobileCardBuilder,
} from '@/components/common'
import { PaginationData, User } from '@/shared/types'
import UserDetails from '../UserDetails/UserDetails'
import { shortDateTime } from '@/shared/helpers/dateTimeFormat'

type UsersTableProps = {
  selected?: Record<string, User>
  onToggle?: (users: User[], on: boolean) => void
}

export const UsersTable: React.FC<UsersTableProps> = ({ selected = {}, onToggle }) => {
  const [loader, setLoader] = useState(true)
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [isUserDetailsOpen, setIsUserDetailsOpen] = useState(false)

  const {
    fetchUsers,
    currentPageUsers,
    currentPage,
    changeCurrentPage,
    itemsPerPage,
    totalPages,
    count,
    sortFiled,
    flagPick,
    sortOrder,
  } = useUsersSliceStore()

  const fetchUsersData = useCallback(async () => {
    setLoader(true)
    const paginationData: PaginationData = {
      offset: (currentPage - 1) * itemsPerPage,
      limit: itemsPerPage,
    }
    const data = await fetchUsers(paginationData)
    if (data) {
      setLoader(false)
    } else {
      setLoader(true)
    }
  }, [currentPage, fetchUsers, itemsPerPage])

  // useEffect(() => {
  //   changeManufactureFilter({});
  // }, []);

  const profiles = useCustomerProfiles(currentPageUsers.map((u) => u.email))

  const loaderBg =
    currentPageUsers.length > 0
      ? 'bg-white/50 dark:bg-black/30'
      : 'bg-transparent'

  useEffect(() => {
    fetchUsersData()
  }, [currentPage, fetchUsersData, sortFiled, sortOrder, flagPick])

  const handleUserClick = (user: User) => {
    setSelectedUser(user)
    setIsUserDetailsOpen(true)
  }

  // Generate mobile cards
  const mobileCards = currentPageUsers.map((user) => {
    const {
      fullName,
      email,
      phone,
      city,
      street,
      availablePoints,
      usedPoints,
    } = user

    return (
      <MobileCardBuilder
        key={user.id}
        title={
          <span className="inline-flex items-center gap-2">
            <span onClick={(e) => e.stopPropagation()}>
              <Checkbox
                checked={!!selected[user.id]}
                onChange={(e) => onToggle?.([user], e.target.checked)}
              />
            </span>
            <CustomerFlagBadge profile={profiles[user.email?.toLowerCase()]} />
            <UserAvatar image={user.image} name={fullName} size={24} />
            {fullName}
          </span>
        }
        subtitle={email}
        onClick={() => handleUserClick(user)}
        items={[
          {
            label: tx("Phone"),
            value: phone || (
              <span className="text-gray-400 dark:text-gray-500">—</span>
            ),
          },
          {
            label: tx("City"),
            value: city || (
              <span className="text-gray-400 dark:text-gray-500">—</span>
            ),
          },
          {
            label: tx("Registered"),
            value: shortDateTime(user.createdAt),
          },
          {
            label: tx("Last login"),
            value: user.lastLoginAt ? (
              shortDateTime(user.lastLoginAt, true)
            ) : (
              <span className="text-gray-400 dark:text-gray-500">—</span>
            ),
          },
          {
            label: tx("Street"),
            value: street || (
              <span className="text-gray-400 dark:text-gray-500">—</span>
            ),
          },
          {
            label: tx("Points"),
            value: (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <span className="font-semibold text-green-600 dark:text-green-400">
                    {availablePoints}
                  </span>
                  <span className="text-gray-500 dark:text-gray-400 text-xs">
                    {tx("available")}
                  </span>
                </div>
                <div className="w-px h-4 bg-gray-300 dark:bg-gray-600"></div>
                <div className="flex items-center gap-1">
                  <span className="font-medium text-blue-600 dark:text-blue-400">
                    {usedPoints}
                  </span>
                  <span className="text-gray-400 dark:text-gray-500 text-xs">
                    {tx("used")}
                  </span>
                </div>
              </div>
            ),
          },
        ]}
      />
    )
  })

  return (
    <ResponsiveTableWrapper
      mobileCards={mobileCards}
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={(page) => changeCurrentPage(page)}
      count={count}
    >
      <div className="table-container relative">
        <div className="table-body-container ">
          <Table className="w-full">
            <Table.Head className="table-header">
              <Table.HeadCell className="table-cell w-8">
                <Checkbox
                  aria-label={tx('Select all on this page')}
                  checked={currentPageUsers.length > 0 && currentPageUsers.every((u) => selected[u.id])}
                  onChange={(e) => onToggle?.(currentPageUsers, e.target.checked)}
                />
              </Table.HeadCell>
              <Table.HeadCell className="table-cell w-1/6">{tx("Name")}</Table.HeadCell>
              <Table.HeadCell className="table-cell w-1/4">
                {tx("Email")}
              </Table.HeadCell>
              <Table.HeadCell className="table-cell w-1/8">
                {tx("Phone")}
              </Table.HeadCell>
              <Table.HeadCell className="table-cell w-1/8">{tx("City")}</Table.HeadCell>
              <Table.HeadCell className="table-cell w-28 whitespace-nowrap">{tx("Registered")}</Table.HeadCell>
              <Table.HeadCell className="table-cell w-36 whitespace-nowrap">{tx("Last login")}</Table.HeadCell>
              <Table.HeadCell className="table-cell w-1/6">
                {tx("Points")}
              </Table.HeadCell>
            </Table.Head>

            <Table.Body className="divide-y divide-gray-100 dark:divide-gray-800">
              {currentPageUsers.map((user) => {
                return (
                  <TableItem
                    key={user.id}
                    user={user}
                    profile={profiles[user.email?.toLowerCase()]}
                    checked={!!selected[user.id]}
                    onCheck={(on) => onToggle?.([user], on)}
                  />
                )
              })}
            </Table.Body>
          </Table>

          {loader && (
            <div
              className={`absolute inset-0 flex items-center justify-center ${loaderBg} rounded-xl`}
            >
              <Loader />
            </div>
          )}
        </div>
      </div>

      <div className="hidden md:flex justify-between gap-4 items-center w-full mt-8 p-4 bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
        <Pagination
          currentPage={currentPage}
          onPageChange={(page) => {
            changeCurrentPage(page)
          }}
          totalPages={totalPages}
        />

        <p className="table-total-text text-sm">Total: {count}</p>
      </div>

      {selectedUser && (
        <UserDetails
          user={selectedUser}
          isOpen={isUserDetailsOpen}
          onClose={() => {
            setIsUserDetailsOpen(false)
            setSelectedUser(null)
          }}
          onUserUpdated={() => {
            fetchUsersData()
          }}
        />
      )}
    </ResponsiveTableWrapper>
  )
}
