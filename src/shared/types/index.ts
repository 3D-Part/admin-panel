// GLOBAL
export interface PaginationData {
  offset?: number
  limit?: number
}

export interface SortParamsData {
  field: string
  order: 'ASC' | 'DESC'
  // sorting by a flag: the ticked flags go first; null or left out: all ticked
  pick?: string[] | null
}

// LOGIN
export interface LoginData {
  email: string
  password: string
}

export interface LoginResponseData {
  // auth: string;
  accessToken: string
  refreshToken: string
}

export interface GetNewAccessTokenResponseData {
  accessToken: string
}

// MANUFACTURERS
export interface ManufacturerData {
  sortPriority?: number | null
  id: string
  name: string
  createdAt: string
  updatedAt: string
}

export interface ManufacturesData {
  count: number
  rows: ManufacturerData[]
}

export interface ManufacturerFormBody {
  name: string
}

// ATTRIBUTES
export type AttributeType = 'input' | 'select' | 'range' | 'bool'

export interface AttributeData {
  id: string
  name: string
  type: AttributeType
  createdAt: string
  updatedAt: string
}

export interface AttributesData {
  count: number
  rows: AttributeData[]
}

export interface AttributeFormBody {
  name: string
  type: AttributeType
}

// PRODUCT ATTRIBUTES
export interface CreateProductAttributeBody {
  productId: string
  attributeId: string
  value: string
}

export interface EditProductAttributeBody {
  value: string
}

// CATEGORIES
export interface ParentCategoryData {
  id: string
  name: string
  slug: string
  parentCategoryId?: string | null
  description: string
  createdAt: string
  updatedAt: string
}

export interface CategoryAttribute {
  id: string
  categoryId: string
  attributeId: string
  createdAt: string
  updatedAt: string
  attribute: {
    id: string
    name: string
    createdAt: string
    updatedAt: string
  }
}

export interface CategoryAttributeDetailed {
  id: string
  categoryId: string
  attributeId: string
  createdAt: string
  updatedAt: string
  attribute: {
    id: string
    name: string
    type: AttributeType
    createdAt: string
    updatedAt: string
    productAttributes: any[]
  }
}

export interface CategoryBySlugData {
  id: string
  name: string
  slug: string
  description: string
  parentCategoryId: string | null
  createdAt: string
  updatedAt: string
  category: {
    id: string
    name: string
    slug: string
    description: string
    parentCategoryId: string | null
    createdAt: string
    updatedAt: string
  } | null
  categoryAttributes: CategoryAttributeDetailed[]
}
export interface CategoryData {
  id: string
  name: string
  slug: string
  parentCategoryId: string | null
  description: string
  createdAt: string
  updatedAt: string
  category: ParentCategoryData | null
  categoryAttributes: CategoryAttribute[]
}

export interface CategoriesData {
  count: number
  rows: CategoryData[]
}

export interface CategoryFormBody {
  name: string
  slug: string
  description: string
  parentCategoryId?: string | null
}

export interface CategoryAttributeData {
  categoryId: string
  attributeId: string
}

// PRODUCTS
export interface ProductAttribute {
  id: string
  productId: string
  attributeId: string
  value: string
  createdAt: string
  updatedAt: string
  attribute: {
    id: string
    name: string
    createdAt: string
    updatedAt: string
  }
}

export interface ProductCategory {
  id: string
  name: string
  createdAt: string
  description: string
  parentCategoryId: string | null
  slug: string
  updatedAt: string
}

export interface ProductImages {
  createdAt: string
  id: string
  imageId: string
  isMain: boolean
  productId: string
  updatedAt: string
}
export interface ProductData {
  id: string
  name: string
  description: string
  details: string
  keywords?: string[]
  sku: string
  // internal barcode code (P000123), set by the API
  code?: string
  ean?: string | null
  categoryId: string
  manufacturerId: string
  createdAt: string
  weight: number
  quantity: number
  price: number
  updatedAt: string
  category: ProductCategory
  productOnSale: ProductOnSale[]
  manufacturer: {
    id: string
    name: string
    createdAt: string
    updatedAt: string
  }
  productAttributes: ProductAttribute[]
  images: ProductImages[]
  isPublished: boolean
  isMostSold: boolean
  isRecommended: boolean
  isShoppingCartRecommended: boolean
}

export interface ProductsData {
  count: number
  rows: ProductData[]
}

export interface ProductFormBody {
  name: string
  description?: string
  details?: string
  keywords?: string[]
  isPublished: boolean
  isMostSold: boolean
  isRecommended: boolean
  isShoppingCartRecommended?: boolean
  sku: string
  categoryId: string
  manufacturerId?: string
  price: number
  weight: number
  quantity: number
}

export interface ProductImagesFormBody {
  productId: string
  imageId: string
  isMain: boolean
}

export interface EditProductImageFormBody {
  isMain: boolean
}

// STORE MANAGER
export interface S3FormData {
  url: string
  fields: {
    acl: string
    bucket: string
    'X-Amz-Algorithm': string
    'X-Amz-Credential': string
    'X-Amz-Date': string
    key: string
    Policy: string
    'X-Amz-Signature': string
  }
}

// ORDERS

export interface OrderProduct {
  id: string
  name: string
  sku: string
  // the product's internal code; only on the packing list, which looks it up
  code?: string
  quantity: number
  price: string
  total: string
  image: string
  backorderQuantity?: number
}

export interface Order {
  city: string
  code: string | null
  companyName: string
  // one of the order flags of the settings
  flag?: string | null
  companyPdv: string
  createdAt: string
  description: string
  discount: string
  email: string
  fullName: string
  id: string
  jib: string
  orderNumber: string
  phone: string
  postCode: string
  price: string
  products: OrderProduct[]
  shippingPrice: string
  // the courier the customer picked at the checkout
  deliveryCourier?: string | null
  status: string
  street: string
  total: string
  updatedAt: string
  userId: string
  points: number
  user: User
  internalNote?: string | null
  disputed?: boolean
  billingStatus?: string | null
  billingSteps?: Record<string, string>
  statusChangedAt?: string | null
  hasBackorder?: boolean
  // the order was an offer: a cancelled offer stays in the offers
  isOffer?: boolean
}

export interface OrdersData {
  count: number
  rows: Order[]
}

export interface OrderFormBody {
  message: string
}

export type OrderEmail = string

export interface OrdersEmailsData {
  count: number
  rows: OrderEmail[]
}

// USERS

export type UserPermissions = {
  createdAt: string
  id: string
  permission: PermissionEnum
  updatedAt: string
  userId: string
}
export interface User {
  id: string
  fullName: string
  email: string
  password: string
  image: string | null
  role: string
  provider: string
  phone: string | null
  state: string | null
  city: string | null
  postCode: string | null
  street: string | null
  availablePoints: number
  usedPoints: number
  reservedPoints: number
  discount: number
  updatedAt: string
  createdAt: string
  // the last sign-in; null when not known (before it was tracked, or never)
  lastLoginAt?: string | null
  // the answer to the shop's e-mails: null until asked
  marketingConsent?: boolean | null
  marketingConsentAt?: string | null
  orders: Order[]
  permissions: UserPermissions[]
}

export interface UpdateUserProfileData {
  fullName?: string
  image?: string
  phone?: string
  state?: string
  city?: string
  postCode?: string
  street?: string
  discount?: number
}
export interface UsersData {
  count: number
  rows: User[]
}

// SUBSCRIBERS
export interface Subscriber {
  id: string
  email: string
  createdAt: string
  updatedAt: string
  // where the subscriber stands in the Zoho Campaigns newsletter list
  zohoStatus?: 'in_list' | 'pending' | 'unsubscribed' | 'error' | null
  zohoError?: string | null
}
export interface SubscribersData {
  count: number
  rows: Subscriber[]
}

export interface SubscribersEmailBody {
  subject: string
  headline: string
  content: string
  // only these subscribers get it; without it, every subscriber does
  emails?: string[]
}

// PROMOCODES

export interface PromoCode {
  id: string
  code: string
  discountPercentage: number
  startsAt: string
  endsAt: string
  createdAt: string
  updatedAt: string
  userPromotionCode: any[]
  categoryIds?: string[]
  // counts only on the customer's first order (the welcome code)
  firstOrderOnly?: boolean
}

export interface PromoCodesData {
  count: number
  rows: PromoCode[]
}

export interface PromoCodeFormBody {
  categoryIds?: string[]
  code: string
  startsAt: string
  endsAt: string
  discountPercentage: number
  firstOrderOnly?: boolean
}

export interface UsersToPromoCode {
  userIds: string[]
  promoCodeId: string
  applyToAllUsers: boolean
}

export interface PromoCodeUsers {
  createdAt: string
  id: string
  isRedeemed: boolean
  promoCodeId: string
  updatedAt: string
  userId: string
}

// SALES

export interface ProductOnSale {
  createdAt: string
  discountedPrice: string
  id: string
  product: ProductData
  productId: string
  saleId: string
  updatedAt: string
  sale: {
    name: string
  }
}
export interface Sale {
  id: string
  name: string
  // its own color in the admin, e.g. #e11d48
  color?: string | null
  startsAt: string
  endsAt: string
  createdAt: string
  updatedAt: string
  productOnSale: ProductOnSale[]
}

export interface SalesFormData {
  name: string
  startsAt: string
  endsAt: string
  color?: string
}

export interface SaleFormBody {
  name: string
  startsAt: string
  endsAt: string
  color?: string
}

export interface SalesData {
  count: number
  rows: Sale[]
}

// POST product on sale
export interface ProductOnSaleData {
  discountedPrice: number
  productId: string
  saleId: string
}

export type ProductsOnSaleFormData = ProductOnSaleData[]

// PATCH product on sale
export interface PatchProductOnSaleData {
  id: string
  discountedPrice: number
}

export type PatchProductsOnSaleFormData = PatchProductOnSaleData[]

// DELETE product on sale
export type DeleteProductsOnSaleFormData = {
  ids: string[]
}

export enum PermissionEnum {
  PRODUCT_READ = 'PRODUCT_READ',
  PRODUCT_WRITE = 'PRODUCT_WRITE',
  CATEGORY_READ = 'CATEGORY_READ',
  CATEGORY_WRITE = 'CATEGORY_WRITE',
  MANUFACTURER_READ = 'MANUFACTURER_READ',
  MANUFACTURER_WRITE = 'MANUFACTURER_WRITE',
  ATTRIBUTES_READ = 'ATTRIBUTES_READ',
  ATTRIBUTES_WRITE = 'ATTRIBUTES_WRITE',
  ORDERS_READ = 'ORDERS_READ',
  ORDERS_WRITE = 'ORDERS_WRITE',
  PROMO_CODE_READ = 'PROMO_CODE_READ',
  PROMO_CODE_WRITE = 'PROMO_CODE_WRITE',
  SALE_READ = 'SALE_READ',
  SALE_WRITE = 'SALE_WRITE',
  USER_READ = 'USER_READ',
  EMPLOYEE_READ = 'EMPLOYEE_READ',
  EMPLOYEE_WRITE = 'EMPLOYEE_WRITE',
  ANALYTICS_READ = 'ANALYTICS_READ',
  WAREHOUSE_READ = 'WAREHOUSE_READ',
  WAREHOUSE_WRITE = 'WAREHOUSE_WRITE',
  PROFORMA_READ = 'PROFORMA_READ',
  PROFORMA_WRITE = 'PROFORMA_WRITE',
  USER_WRITE = 'USER_WRITE',
  ACTIONS_READ = 'ACTIONS_READ',
  ACTIONS_WRITE = 'ACTIONS_WRITE',
  SUBSCRIBER_READ = 'SUBSCRIBER_READ',
  SUBSCRIBER_WRITE = 'SUBSCRIBER_WRITE',
  SETTINGS_WRITE = 'SETTINGS_WRITE',
  ADMIN_ONLY = 'ADMIN_ONLY',
}

export interface CreateEmployeeData {
  email: string
  fullName: string
  role: 'employee'
  permissions: PermissionEnum[]
}

export interface EditEmployeeData {
  email: string
  fullName: string
  permissions: PermissionEnum[]
}
