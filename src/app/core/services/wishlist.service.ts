import { inject, Injectable } from '@angular/core';
import { Wishlist,ResponseWishList } from '../models/wishlist.interface';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from './../../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {
  constructor(private http:HttpClient) { }
  getWishList():Observable<ResponseWishList>{
    return this.http.get<ResponseWishList>(environment.baseURL + "wishlist");
  }

  addProductToWishList(productId:string):Observable<Wishlist>{
    return this.http.post<Wishlist>(`${environment.baseURL}wishlist`, { productId });
  }

  removeProductToWishList(productId:string):Observable<Wishlist>{
    return this.http.delete<Wishlist>(`${environment.baseURL}wishlist/${productId}`);
  }
}
