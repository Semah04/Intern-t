import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError } from 'rxjs';
import { Journal } from 'src/app/models/journal.model';
import { environment } from 'src/environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class JournalService {
  apiUrl = environment.ResUrl +'api/journal/';
constructor(private http: HttpClient) { }
//save(journal: any) {
//return this.http.post('http://localhost:8090/api/journal/add', journal );
//}

//getAlljournal(): Observable<Journal[]>  {
 // const headers = this.createAuthorizationHeader();
 // return this.http.get<Journal[]>('http://localhost:8090/api/journal/all');
//}

//deletejournal(id: any) {
 // return this.http.delete('http://localhost:8090/api/journal/delete/' + id);
//}
private createAuthorizationHeader(): HttpHeaders {
  const jwtToken = localStorage.getItem('jwt');

  if (jwtToken) {
    return new HttpHeaders().set('Authorization', 'Bearer ' + jwtToken);
    } else {
    console.error('JWT token not found in local storage');
    return new HttpHeaders();
  }
}


getAlljournal(): Observable<Journal[]> {
  const headers = this.createAuthorizationHeader();

  return this.http.get<Journal[]>(this.apiUrl + 'all', { headers }).pipe(
    catchError((error) => {
      console.error('Error during API request:', error);
      console.error('Error details:', error.error);
      throw error;
    })
  );
}

addJournal(journal: Journal): Observable<Journal> {
  const headers = this.createAuthorizationHeader();
  return this.http.post<Journal>(this.apiUrl +'add', journal , { headers }).pipe(
    catchError((error) => {
      console.error('Error during API request:', error);
      console.error('Error details:', error.error);
      throw error;
    })
  );
}

updateJournal(journal: Journal): Observable<Journal> {
  const headers = this.createAuthorizationHeader();
  return this.http.put<Journal>(this.apiUrl + 'update', journal, { headers });
}

deleteJournal(id: number): Observable<any> {
  const headers = this.createAuthorizationHeader();
  return this.http.delete(this.apiUrl + 'delete/' + id, { headers });
}

}
