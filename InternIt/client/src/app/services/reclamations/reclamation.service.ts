import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Reclamation } from '../../models/reclamation.model';
import { environment } from 'src/environments/environment.development';


@Injectable({
  providedIn: 'root'
})
export class ReclamationService {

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

  // getAllReclamations(): Observable<Reclamation[]> {
  //   const headers = this.createAuthorizationHeader();

  //   return this.http.get<Reclamation[]>(this.apiUrl + 'all', { headers }).pipe(
  //     catchError(error => {
  //       console.error('Error fetching reclamations:', error);
  //       return throwError(error);
  //     })
  //   );
  // }
  getAllReclamations(): Observable<Reclamation[]> {
    const headers = this.createAuthorizationHeader();
    return this.http.get<Reclamation[]>(this.apiUrl + 'all', { headers }).pipe(
        catchError(error => {
            console.error('Error fetching user reclamations:', error);
            return throwError(error);
        })
    );
  }

  getAllReclamationsForAdmin(): Observable<Reclamation[]> {
    const headers = this.createAuthorizationHeader();
    return this.http.get<Reclamation[]>(this.apiUrl + 'all-admin', { headers }).pipe(
        catchError(error => {
            console.error('Error fetching user reclamations:', error);
            return throwError(error);
        })
    );
  }

  getReclamation(idReclamation: number): Observable<any> {
    const headers = this.createAuthorizationHeader();
    return this.http.get(this.apiUrl + idReclamation, { headers });
  }

  getReclamationWithReponse(id: number): Observable<any> {
    const headers = this.createAuthorizationHeader();
    return this.http.get<Reclamation>(this.apiUrl + 'getReclAndReponseById/' + id, {headers});
  }

  // addReclamation(reclamationData: any): Observable<any> {
  //   const headers = this.createAuthorizationHeader();
  //   return this.http.post<any>(this.apiUrl + 'add', reclamationData, { headers });
  // }
  // addReclamation(reclamationData: any): Observable<any> {
  //   const headers = this.createAuthorizationHeader();
  //   return this.http.post<any>(this.apiUrl + 'addRecAndAffectToUser', reclamationData, { headers });
  // }
  addReclamation(reclamationData: FormData): Observable<any> {
    const headers = this.createAuthorizationHeader();
    // Ensure Content-Type is set to 'multipart/form-data'
    headers.append('Content-Type', 'multipart/form-data');
    return this.http.post<any>(this.apiUrl + 'addRecAndAffectToUser', reclamationData, { headers });
  }

  deleteReclamation(idReclamation: number): Observable<any> {
    const headers = this.createAuthorizationHeader();
    return this.http.delete<any>(this.apiUrl + 'delete/' + idReclamation, { headers });
  }

  // getReclamations(): Observable<Reclamation[]>{
  //   return this.http.get<Reclamation[]>(`${this.baseUrl}`);
  // }

  updateReclamation(idReclamation: number, updatedReclamation: Reclamation): Observable<Reclamation> {
    const headers = this.createAuthorizationHeader();
    const url = this.apiUrl + 'update/' + idReclamation;
    return this.http.put<Reclamation>(url, updatedReclamation, { headers });
  }

  createReclamation(reclamationData: any): Observable<any> {
    // Retrieve user information from local storage
    const currentUserString = localStorage.getItem('currentUser');

    // Check if currentUserString is null
    if (currentUserString !== null) {
      const currentUser = JSON.parse(currentUserString);

      // Include user information in the HTTP request headers
      const headers = new HttpHeaders({
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${currentUser.jwtToken}` // Assuming JWT token is stored in 'jwtToken'
      });

      return this.http.post<any>('/api/reclamations', reclamationData, { headers });
    } else {
      // Handle the case where currentUserString is null (e.g., user not logged in)
      // You might want to redirect the user to the login page or display an error message
      // For now, we'll just return an Observable with an error
      return throwError('currentUser is null');
    }
  }

  getUserFirstName(): Observable<string> {
    const headers = this.createAuthorizationHeader();
    return this.http.get<string>(this.apiUrl + 'userFirstName', { headers });
  }

}