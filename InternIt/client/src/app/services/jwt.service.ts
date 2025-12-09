import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment.development';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, catchError, throwError } from 'rxjs';



@Injectable({
  providedIn: 'root'
})
export class JwtService {
  BASE = environment.BASE_URL;

  isAuthentificated: boolean = false;
  
  constructor(private http:HttpClient, private route :Router ) { }

  register(signRequest:any): Observable<any>{
    return this.http.post(this.BASE + 'signup', signRequest)
  }

 confirmEmail(token: string): Observable<any> {
    const url = `${this.BASE}signup/confirm?token=${token}`;
    return this.http.get(url);
  }

  login(loginRequest:any):Observable <any>{
    this.isAuthentificated = true;
    return this.http.post(this.BASE + 'login', loginRequest).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 403) {
          return throwError(() => new Error('Your account is banned. Please contact support for assistance.'));
        } else if (error.status === 401) {
          return throwError(() => new Error('Incorrect email or password.'));
        } else {
          return throwError(() => new Error('An error occurred. Please try again later.'));
        }
      })
    );
  }

  logout():void{
    this.isAuthentificated = false;
    localStorage.clear();
    this.route.navigate(['/login']);
  }

}