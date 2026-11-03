import { HttpInterceptorFn } from '@angular/common/http';

export const apiUrlInterceptor: HttpInterceptorFn = (req, next) => {
  // Ensure default Accept and Content-Type headers for JSON APIs if not already set
  let clonedHeaders = req.headers;
  if (!clonedHeaders.has('Accept')) {
    clonedHeaders = clonedHeaders.set('Accept', 'application/json');
  }

  const modifiedReq = req.clone({
    headers: clonedHeaders
  });

  return next(modifiedReq);
};

