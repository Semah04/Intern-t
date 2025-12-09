import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from 'src/environments/environment.development';


@Injectable({
  providedIn: 'root'
})
export class StatisticsService {

  apiUrl = environment.ResUrl +'api/reclamations/';

  constructor(private http: HttpClient) { }

  private createAuthorizationHeader(): HttpHeaders {
    const jwtToken = localStorage.getItem('jwt');

    if (jwtToken) {
      return new HttpHeaders().set('Authorization', 'Bearer ' + jwtToken);
    } else {
      console.error('JWT token not found in local storage');
      return new HttpHeaders();
    }
  }

  getTotalReclamations(): Observable<number> {
    const headers = this.createAuthorizationHeader();
    return this.http.get<number>(this.apiUrl + 'totalReclamations', { headers }).pipe(
      catchError(error => {
        console.error('Error fetching total reclamations:', error);
        return throwError(error);
      })
    );
  }

  getTotalReclamationsByTag(): Observable<Map<string, number>> {
    const headers = this.createAuthorizationHeader();
    return this.http.get<Map<string, number>>(this.apiUrl + 'totalByTag', { headers }).pipe(
        catchError(error => {
            console.error('Error fetching total reclamations by tag:', error);
            return throwError(error);
        })
    );
  }

  getAverageResponseTime(): Observable<number> {
    const headers = this.createAuthorizationHeader();
    return this.http.get<number>(this.apiUrl + 'averageResponseTime', { headers }).pipe(
        catchError(error => {
            console.error('Error fetching average response time:', error);
            return throwError(error);
        })
    );
  }

  getReclamationsByTag(): Observable<{ [key: string]: number }> {
    const headers = this.createAuthorizationHeader();
    return this.http.get<{ [key: string]: number }>(this.apiUrl + 'byTag', { headers }).pipe(
        catchError(error => {
            console.error('Error fetching claims by tag:', error);
            return throwError(error);
        })
    );
  }

  getReclamationsWithoutResponse(): Observable<any> {
    const headers = this.createAuthorizationHeader();
    return this.http.get<any>(this.apiUrl + 'withoutResponse', { headers }).pipe(
        catchError(error => {
            console.error('Error fetching claims with/without response:', error);
            return throwError(error);
        })
    );
  }

  

}
