import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from './../../../environments/environment.development';
import {AllordersArray} from '../models/allorders.interface'
@Injectable({
  providedIn: 'root'
})
export class AllordersService {
  
  constructor(private http:HttpClient) { }
    getUserOrders(userId:string):Observable<AllordersArray>{
      return this.http.get<AllordersArray>(`${environment.baseURL}orders/user/${userId}`)
    }
}
