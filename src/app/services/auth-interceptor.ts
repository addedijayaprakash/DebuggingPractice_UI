import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from './auth-service';
import { catchError, throwError } from 'rxjs';

// Define the functional interceptor
export const AuthInterceptor: HttpInterceptorFn = (req, next) => {
  // Use inject() to get the service instance in the functional context
  const auth = inject(AuthService); 
  const token = auth.getToken();

  let authReq = req;

  // 1. Check if token exists and is not null/empty
  if (token) {
    // 2. Clone the request and add the Authorization header
    authReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  // 3. Handle the request and catch 401 errors
  return next(authReq).pipe(
    catchError((err: any) => {
      if (err.status === 401) {
        // Log out immediately if the token is rejected
        auth.logout(); 
        // Optional: Navigate to login page here if needed
      }
      return throwError(() => err);
    })
  );
};