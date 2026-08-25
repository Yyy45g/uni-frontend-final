import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable()
export class ExceptionInterceptor implements HttpInterceptor {

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return next.handle(req).pipe(
      catchError((error: HttpErrorResponse) => {

        if (error.status === 0) {
          console.error('Cannot connect to the server. Is the backend running?');
        } else if (error.status === 400) {
          console.error('Validation error:', error.error);
        } else if (error.status === 404) {
          console.error('Resource not found');
        } else if (error.status === 500) {
          console.error('Server error:', error.error);
        } else {
          console.error(`Unexpected error (${error.status}):`, error.error);
        }

        return throwError(() => error);
      })
    );
  }
}