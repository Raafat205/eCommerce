import { Product } from './../models/api.interface';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Response } from '../models/api.interface';
import { environment } from './../../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  constructor(private http:HttpClient) { }

  getAllProducts():Observable<Response<Product>>{
    return this.http.get<Response<Product>>(environment.baseURL + "products");
  }

  getPriceFilteredProducts(page:string,price:string):Observable<Response<Product>>{
    return this.http.get<Response<Product>>(`${environment.baseURL}products?page=${page}&limit=30&price[gte]=${price}`);
  }

  getAllProductsPages(page:string):Observable<Response<Product>>{
    return this.http.get<Response<Product>>(`${environment.baseURL}products?page=${page}&limit=30`);
  }

  getProductById(id:string):Observable<{data:Product}>{
    return this.http.get<{data:Product}>(`${environment.baseURL}products/${id}`);
  }

  getProductsByCategory(id: string): Observable<Response<Product>> {
  return this.http.get<Response<Product>>(`${environment.baseURL}products?category=${id}`);
}

getProductsByBrand(id: string): Observable<Response<Product>> {
  return this.http.get<Response<Product>>(`${environment.baseURL}products?brand=${id}`);
}

}
