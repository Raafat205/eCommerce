import { CartResponse } from './../models/cart.interface';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from './../../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  constructor(private http:HttpClient) { }
    getUserCart():Observable<CartResponse>{
      return this.http.get<CartResponse>(environment.baseURL + 'cart' ,{
        headers: {
          token: localStorage?.getItem('userToken')||''
        }
      });
    }

    addProductToCart(productId:string):Observable<CartResponse>{
      return this.http.post<CartResponse>(environment.baseURL + 'cart', {productId},{
        headers: {
          token: localStorage?.getItem('userToken')||''
        }
      });
    }

    removeProductFromCart(productId:string):Observable<CartResponse>{
      return this.http.delete<CartResponse>(`${environment.baseURL}cart/${productId}`,{
        headers: {
          token: localStorage?.getItem('userToken')||''
        }
      });
    }

    updateProductQuantity(productId:string, count:number):Observable<CartResponse>{
      return this.http.put<CartResponse>(environment.baseURL + `cart/${productId}`, {count},{
        headers: {
          token: localStorage?.getItem('userToken')||''
        }
      });
    }

    clearUserCart():Observable<CartResponse>{
      return this.http.delete<CartResponse>(environment.baseURL + 'cart', {
        headers: {
          token: localStorage?.getItem('userToken')||''
        }
      });
    }
}
