import { Product } from "./api.interface"

export interface Wishlist {
    status: string
    message: string
    data: string[]
}

export interface ResponseWishList {
    status: string
    count: number
    data: Product[]
  }
