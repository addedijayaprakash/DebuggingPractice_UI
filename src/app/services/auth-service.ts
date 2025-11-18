// src/app/services/auth.service.ts
import { Inject, PLATFORM_ID } from '@angular/core'; 
import { isPlatformBrowser } from '@angular/common';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, tap } from 'rxjs';
import { HttpClient } from '@angular/common/http';

interface LoginResponse {
  token: string;
  role?: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly TOKEN_KEY = 'dp_jwt_token';
  // private loggedIn$ = new BehaviorSubject<boolean>(this.hasToken());

private loggedIn$ = new BehaviorSubject<boolean>(this._checkTokenExistence());
  // public isLoggedIn$: Observable<boolean> = this.isLoggedInSubject.asObservable();
  
  constructor(private http: HttpClient,@Inject(PLATFORM_ID) private platformId: Object) {}

// New private method to safely check token
  private _checkTokenExistence(): boolean {
    if (isPlatformBrowser(this.platformId)) {
      return !!localStorage.getItem(this.TOKEN_KEY);
    }
    return false;
  }

  // Observable components can subscribe to
  get isLoggedIn$(): Observable<boolean> {
    return this.loggedIn$.asObservable();
  }

  // synchronous getter used inside components
  get isLoggedIn(): boolean {
    return this.loggedIn$.value;
  }

  // return stored token (or null)
getToken(): string | null {
  // 🚨 Make sure this call is guarded!
  if (isPlatformBrowser(this.platformId)) { // <-- ADD THIS GUARD
    return localStorage.getItem(this.TOKEN_KEY);
  }
  return null;
}

  // login: call backend, save token, update state
  login(username: string, password: string) {
    const url = 'https://localhost:7215/api/auth/login';
    return this.http.post<LoginResponse>(url, { username, password }).pipe(
      tap({
        next: (res) => {
          if (res && res.token) {
            if (isPlatformBrowser(this.platformId)) { localStorage.setItem(this.TOKEN_KEY, res.token); this.loggedIn$.next(true); 

            }
          }
        },
      })
    );
  }

  // logout: clear token and update state
  logout() { if (isPlatformBrowser(this.platformId)) { localStorage.removeItem(this.TOKEN_KEY); this.loggedIn$.next(false); 

  } 
}

  // private hasToken(): boolean {
  //   return !!localStorage.getItem(this.TOKEN_KEY);
  // }
}
