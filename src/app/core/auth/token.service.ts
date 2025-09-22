import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { jwtDecode } from 'jwt-decode';

interface DecodedToken {
  id?: string;
  name?: string;
  email?: string;
  exp?: number;
  iat?: number;
}

@Injectable({ providedIn: 'root' })
export class TokenService {
  constructor(@Inject(PLATFORM_ID) private platformId: any) {}

  getUserId(): string | null {
    if (!isPlatformBrowser(this.platformId)) return null;

    const token = localStorage.getItem('userToken');
    if (!token) return null;

    try {
      const decoded: DecodedToken & { _id?: string } = jwtDecode(token);
      return decoded.id ?? decoded._id ?? null;
    } catch (err) {
      console.error('Invalid token', err);
      return null;
    }
  }
}
