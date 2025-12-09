import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Evenement } from 'src/app/models/evenement.model';
import { environment } from 'src/environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class EvenementService {
  urlPub = environment.ResUrl +'api/evenement/';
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
  
  getevents() {
    const headers = this.createAuthorizationHeader();
    return this.http.get<Evenement[]>(this.urlPub + 'event', { headers });
  }
  getEvent(id: number) {
    const headers = this.createAuthorizationHeader();
    return this.http.get<Evenement>(this.urlPub + id, { headers });
  }
  deleteEvent(id: number): Observable<Evenement> {
    const headers = this.createAuthorizationHeader();
    return this.http.delete<Evenement>(this.urlPub + id, { headers });
  }
  addEvent(b: Evenement): Observable<Evenement> {
    const headers = this.createAuthorizationHeader();
    return this.http.post<Evenement>(this.urlPub+'add', b, { headers });
  }
  updateEvent(b: Evenement): Observable<Evenement> {
    const headers = this.createAuthorizationHeader();
    return this.http.put<Evenement>(this.urlPub+'modif', b, { headers });
  }
}
