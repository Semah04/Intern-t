import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError } from 'rxjs';
import { Evaluation } from 'src/app/models/evaluation.model';
import { environment } from 'src/environments/environment.development';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EvaluationService {
  apiUrl = environment.ResUrl +'api/evaluation/';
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
getAllEvaluation(): Observable<Evaluation[]> {
  const headers = this.createAuthorizationHeader();

  return this.http.get<Evaluation[]>(this.apiUrl + 'all', { headers }).pipe(
    catchError((error) => {
      console.error('Error during API request:', error);
      console.error('Error details:', error.error);
      throw error;
    })
  );
}

addEvaluation(evaluation: Evaluation): Observable<Evaluation> {
  const headers = this.createAuthorizationHeader();
  return this.http.post<Evaluation>(this.apiUrl +'add', evaluation , { headers }).pipe(
    catchError((error) => {
      console.error('Error during API request:', error);
      console.error('Error details:', error.error);
      throw error;
    })
  );
}
  updateEvaluation(evaluation: Evaluation): Observable<Evaluation> {
    const headers = this.createAuthorizationHeader();
    return this.http.put<Evaluation>(this.apiUrl + 'update', evaluation, { headers });
  }
  
  deleteEvaluation(id: number): Observable<any> {
    const headers = this.createAuthorizationHeader();
    return this.http.delete(this.apiUrl + 'delete/' + id, { headers });
  }









}








