import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Publication } from 'src/app/models/publication.model';
import { environment } from 'src/environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class PublicationService {
  urlPub = environment.ResUrl +'api/publication/';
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
  
  getPubs() {
    const headers = this.createAuthorizationHeader();
    return this.http.get<Publication[]>(this.urlPub + 'pub', { headers });
  }
  getPub(id: number) {
    const headers = this.createAuthorizationHeader();
    return this.http.get<Publication>(this.urlPub + id, { headers });
  }
  deletePub(id: number): Observable<Publication> {
    const headers = this.createAuthorizationHeader();
    return this.http.delete<Publication>(this.urlPub + id, { headers });
  }
  addPub(b: Publication): Observable<Publication> {
    const headers = this.createAuthorizationHeader();
    return this.http.post<Publication>(this.urlPub+'addpub', b, { headers });
  }
  updatePub(b: Publication): Observable<Publication> {
    const headers = this.createAuthorizationHeader();
    return this.http.put<Publication>(this.urlPub+'updatepub', b, { headers });
  }

}

