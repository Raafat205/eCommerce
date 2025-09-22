import { Payment, OnlinePayment, ShippingAddress } from './../models/payment.interface';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
 http =inject(HttpClient);
  
 cashOnDelivery(cartId: string, shippingAddress: ShippingAddress): Observable<Payment> {
   return this.http.post<Payment>(
     `${environment.baseURL}orders/${cartId}`,
     {
      shippingAddress: shippingAddress
     },
     {
       headers: {
         token: localStorage?.getItem('userToken') || ''
       }
     }
   );
 }

 onlinePayment(cartId: string, shippingAddress: ShippingAddress):Observable<OnlinePayment>{
  return this.http.post<OnlinePayment>(
     `${environment.baseURL}orders/checkout-session/${cartId}?url=${environment.siteURL}`,
     {
      shippingAddress: shippingAddress
     },
     {
       headers: {
         token: localStorage?.getItem('userToken') || ''
       }
     }
   );
 }
}
