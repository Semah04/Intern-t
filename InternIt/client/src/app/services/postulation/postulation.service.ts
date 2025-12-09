import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Postulation } from 'src/app/models/postulation.model';
import { environment } from 'src/environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class PostulationService {
  urlPub = environment.ResUrl +'api/postulation/';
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
  

  addPostulation(b: Postulation , id:number): Observable<Postulation> {
    const headers = this.createAuthorizationHeader();
    return this.http.post<Postulation>(this.urlPub+'addpost'+id, b, { headers });
  }
  

}