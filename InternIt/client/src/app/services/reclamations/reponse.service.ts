import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Reclamation } from 'src/app/models/reclamation.model';
import { Reponse } from 'src/app/models/reponse.model';
import { environment } from 'src/environments/environment.development';
import { ActivatedRoute } from '@angular/router';


@Injectable({
  providedIn: 'root'
})
export class ReponseService {

  apiUrl = environment.ResUrl +'api/reponses/';

  constructor(private http: HttpClient, private route: ActivatedRoute) { }

  private createAuthorizationHeader(): HttpHeaders {
    const jwtToken = localStorage.getItem('jwt');

    if (jwtToken) {
      return new HttpHeaders().set('Authorization', 'Bearer ' + jwtToken);
    } else {
      console.error('JWT token not found in local storage');
      return new HttpHeaders();
    }
  }

  

  // getAllReclamations(): Observable<Reponse[]> {
  //   const headers = this.createAuthorizationHeader();

  //   return this.http.get<Reclamation[]>(this.apiUrl + 'all', { headers }).pipe(
  //     catchError(error => {
  //       console.error('Error fetching reclamations:', error);
  //       return throwError(error);
  //     })
  //   );
  // }

  getReclamation(idReclamation: number): Observable<any> {
    const headers = this.createAuthorizationHeader();
    return this.http.get(this.apiUrl + idReclamation, { headers });
  }

  addReponse(reponseData: any, idReclamation: number): Observable<any> {
    const headers = this.createAuthorizationHeader();
    return this.http.post<any>(this.apiUrl + 'createReponseAndAssociateWithReclamation/' + idReclamation, reponseData, { headers });
  }

}
