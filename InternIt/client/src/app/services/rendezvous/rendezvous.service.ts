import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from 'src/environments/environment.development';
import { Rendezvous } from 'src/app/models/rendezvous.model';

@Injectable({
  providedIn: 'root'
})
export class RendezvousService {

  apiUrl = environment.ResUrl +'api/rendezvous/';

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

  getAllRendezvous(): Observable<Rendezvous[]> {
    const headers = this.createAuthorizationHeader();
    return this.http.get<Rendezvous[]>(this.apiUrl + 'all', { headers }).pipe(
        catchError(error => {
            console.error('Error fetching all rendezvous:', error);
            return throwError(error);
        })
    );
  }

  getAllRendezvousByOrganizer(): Observable<Rendezvous[]> {
    const headers = this.createAuthorizationHeader();
    return this.http.get<Rendezvous[]>(this.apiUrl + 'all/byOrganizer', { headers }).pipe(
        catchError(error => {
            console.error('Error fetching all organizer\' rendezvous:', error);
            return throwError(error);
        })
    );
  }

  addRendezvous(data: any): Observable<any> {
    const headers = this.createAuthorizationHeader();
    return this.http.post<any>(this.apiUrl + 'addRdvAndAffectToUser', data, { headers });
  }


}
