import { Brand } from './../models/api.interface';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Response } from '../models/api.interface';
import { environment } from './../../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class BrandService {
  constructor(private http:HttpClient) { }

  getAllBrands():Observable<Response<Brand>>{
    return this.http.get<Response<Brand>>(environment.baseURL + "brands");
  }

  getBrandById(id:string):Observable<{data:Brand}>{
    return this.http.get<{data:Brand}>(`${environment.baseURL}brands/${id}`);
  }

   getAllBrandsPages(page: number, limit: number = 12): Observable<Response<Brand>> {
    return this.http.get<Response<Brand>>(
      `${environment.baseURL}brands?page=${page}&limit=${limit}`
    );
  }
}
