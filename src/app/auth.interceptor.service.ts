import {
  HttpEventType,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
} from '@angular/common/http';
import { tap } from 'rxjs/operators';

export class AuthInterceptorService implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler) {
    console.log('REQUEST IS ON ITS WAY');
    console.log('curr url --> ', req.url);
    const modifiedReq = req.clone({
      headers: req.headers.append('token', 'very-secret'),
    });

    return next.handle(modifiedReq).pipe(
      tap((event) => {
        console.log('event---', event);
        if (event.type === HttpEventType.Response) {
          console.log('Response arrived');
          console.log('body', event.body);
        }
      })
    );
  }
}
