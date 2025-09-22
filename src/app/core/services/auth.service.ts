import { UserSignUp, UserLogin } from './../models/user.interface';
import { HttpClient } from '@angular/common/http';
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import {jwtDecode} from 'jwt-decode'
import { isPlatformBrowser } from '@angular/common';

type userData = {
  id: string;
  name: string;
  role: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  
  userData: BehaviorSubject<userData|null> = new BehaviorSubject<userData|null>(null);

  constructor(private http: HttpClient,@Inject(PLATFORM_ID) private platformId: any) {
    if(isPlatformBrowser(this.platformId)){
          const token=localStorage.getItem('userToken');
    if(token){
      this.decodeToken(token);
      console.log(token);
    }else{
      console.log("no token");
    }
  }
    }


  register(data: UserSignUp): Observable<any> {
    return this.http.post('https://ecommerce.routemisr.com/api/v1/auth/signup', data);
  }

  login(data: UserLogin): Observable<any> {
    return this.http.post('https://ecommerce.routemisr.com/api/v1/auth/signin', data);
  }




  forgetPassword(email: {email:string}): Observable<any> {
    return this.http.post('https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords', email);
  }

  verifyResetCode(data: {resetCode:string}): Observable<any> {
    return this.http.post('https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode', data);
  }

  resetPassword(data: {email:string,newPassword:string}): Observable<any> {
    return this.http.put('https://ecommerce.routemisr.com/api/v1/auth/resetPassword', data);
  }






  decodeToken(token: string){
    let decoded= jwtDecode(token);
    this.userData.next(decoded as userData);
    return decoded;
  }

  logout(){
    if(isPlatformBrowser(this.platformId)){
      localStorage.removeItem('userToken');
      this.userData.next(null);
    }
  }

}
