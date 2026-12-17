import { StateCreator } from 'zustand'
import { PaginationData, OrdersData, Order } from '@/shared/types'
import { OrdersAPI } from '@/services'
import { OrderStatusEnum } from '@/shared/enums'

export interface OrdersSliceInterface {
  allOrders: Order[]
  currentPageOrders: Order[]
  currentPage: number
  itemsPerPage: number
  totalPages: number
  count: number
  sortFiled: string
  sortOrder: 'ASC' | 'DESC'
  // sorting by a flag: the ticked flags go first; null: all ticked
  flagPick: string[] | null
  setFlagPick: (pick: string[] | null) => void
  orderFilter: object
  disputedOnly: boolean
  offersOnly: boolean
  // All orders show the companies' orders too (they are always in Offers)
  showCompanies: boolean
  changeDisputedOnly: (data: boolean) => void
  changeShowCompanies: (data: boolean) => void
  changeOffersOnly: (data: boolean) => void
  changeCurrentPage: (data: number) => void
  changeItemsPerPage: (data: number) => void
  changeOrderFilter: (data: object) => void
  setSortField: (field: string, order: 'ASC' | 'DESC') => void
  fetchOrders: (paginationData?: PaginationData) => Promise<boolean>
  // fetchAllOrders: (paginationData?: PaginationData) => Promise<boolean>;
}

let latestOrdersRequest = 0

export const ordersSlice: StateCreator<OrdersSliceInterface> = (set, get) => ({
  allOrders: [],
  currentPageOrders: [],
  currentPage: 1,
  itemsPerPage: 15,
  totalPages: 1,
  count: 0,
  sortFiled: 'createdAt',
  sortOrder: 'DESC',
  flagPick: null,
  orderFilter: {},
  disputedOnly: false,
  offersOnly: false,
  showCompanies: false,

  changeDisputedOnly: (data: boolean) => {
    set({ disputedOnly: data })
  },

  changeShowCompanies: (data: boolean) => {
    set({ showCompanies: data })
  },

  changeOffersOnly: (data: boolean) => {
    set({ offersOnly: data })
  },

  changeCurrentPage: (data: number) => {
    set({ currentPage: data })
  },

  changeItemsPerPage: (data: number) => {
    set({ itemsPerPage: data })
  },

  changeOrderFilter: (data: object) => {
    set({ orderFilter: data })
  },

  // a new sort starts with every flag ticked again
  setSortField: (field: string, order: 'ASC' | 'DESC') => {
    set({ sortFiled: field, sortOrder: order, flagPick: null })
  },

  setFlagPick: (pick: string[] | null) => {
    set({ flagPick: pick })
  },

  fetchOrders: async (paginationData?: PaginationData) => {
    // only the newest request may fill the list, a slower older one is dropped
    const request = ++latestOrdersRequest
    const sort = {
      field: get().sortFiled,
      order: get().sortOrder,
      pick: get().flagPick,
    }

    try {
      const orderFilter = get().orderFilter as { filters?: object }
      const data = await OrdersAPI.getOrders(sort, paginationData, {
        filters: {
          ...orderFilter.filters,
          // offers have their own list and stay out of the orders; the server
          // keeps every company's order in the offers too
          status: get().offersOnly
            ? { is: OrderStatusEnum.ProformaSent }
            : (orderFilter.filters as any)?.status ?? {
                not: OrderStatusEnum.ProformaSent,
              },
          ...(get().disputedOnly && { disputed: { is: true } }),
          // All orders with the companies' orders too only when switched on
          ...(!get().offersOnly && get().showCompanies && { withCompanies: { is: true } }),
        },
      })
      if (data && request === latestOrdersRequest) {
        set({ currentPageOrders: data.rows })
        set({ totalPages: Math.ceil(data.count / get().itemsPerPage) })
        set({ count: data.count })
      }

      return true
    } catch (error) {
      console.error('Error with getting data:', error)
    }
    return false
  },

  // fetchAllOrders: async () => {
  //   const sort = {
  //     field: get().sortFiled,
  //     order: get().sortOrder,
  //   };

  //   try {
  //     const data = await OrderAPI.getOrders(sort);
  //     if (data) {
  //       set({ allOrders: data.rows });
  //     }
  //     return true;
  //   } catch (error) {
  //     console.error("Error with getting data:", error);
  //   }
  //   return false;
  // },
})
