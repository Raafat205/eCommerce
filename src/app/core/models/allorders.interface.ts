import { Product } from './api.interface';
export type AllordersArray=Allorders[]
export interface Allorders {
    shippingAddress?: ShippingAddress
    taxPrice: number
    shippingPrice: number
    totalOrderPrice: number
    paymentMethodType: string
    isPaid: boolean
    isDelivered: boolean
    _id: string
    user: User
    cartItems: CartItem[]
    createdAt: string
    updatedAt: string
    id: number
    __v: number
    paidAt?: string
  }

  export interface ShippingAddress {
    details: string
    city: string
    phone?: string
    postalCode?: string
  }
  
  export interface User {
    _id: string
    name: string
    email: string
    phone: string
  }
  
  export interface CartItem {
    count: number
    product: Product
    price: number
    _id: string
  }
