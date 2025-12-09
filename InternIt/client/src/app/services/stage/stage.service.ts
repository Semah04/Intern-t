import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { JwtHelperService } from '@auth0/angular-jwt';
import { EMPTY, Observable, catchError, switchMap } from 'rxjs';
import { Stage } from 'src/app/models/stage.model';
import { environment } from 'src/environments/environment.development';
import { throwError, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StageService {
  apiUrl = environment.ResUrl +'api/stage/';
  mail: string= '';

constructor(private http:HttpClient) { }

private createAuthorizationHeader(): HttpHeaders {
  const jwtToken = localStorage.getItem('jwt');

  if (jwtToken) {
    return new HttpHeaders().set('Authorization', 'Bearer ' + jwtToken);
    } else {
    console.error('JWT token not found in local storage');
    return new HttpHeaders();
  }
}
private getUserIdFromToken(): Observable<string> {
  const jwtToken = localStorage.getItem('jwt');
  if (jwtToken) {
    const helper = new JwtHelperService();
    const decodedToken = helper.decodeToken(jwtToken);

    console.log(decodedToken);

    if (decodedToken && decodedToken['sub']) {

      console.log(decodedToken['sub']);
      return of(decodedToken['sub']);
     
    } else {
      console.error('User ID not found in decoded token');
      return throwError('User ID not found in decoded token');
    }
  } else {
    console.error('JWT token not found in local storage');
    return throwError('JWT token not found in local storage');
  }
}




getStages(): Observable<Stage[]> {
  const headers = this.createAuthorizationHeader();
  return this.getUserIdFromToken().pipe(
    switchMap((email: string) => {
      if (email) {
  return this.http.get<Stage[]>(this.apiUrl + 'listaffecter/'+ email , { headers });
 } else {
    console.log(email);

    console.error('Email not found');
    return EMPTY;
  }
})
);
  
}
getStagess(): Observable<Stage[]> {
  const headers = this.createAuthorizationHeader();
  return this.http.get<Stage[]>(this.apiUrl + 'GetAll' , { headers });
  
}


updateStage(stage: Stage): Observable<Stage> {
  const headers = this.createAuthorizationHeader();
  return this.http.put<Stage>(this.apiUrl + 'update', stage, { headers });
}

addStage(Stage: Stage): Observable<Stage> {
  const headers = this.createAuthorizationHeader();
  return this.http.post<Stage>(this.apiUrl +'create', Stage, { headers }).pipe(
    catchError((error) => {
      console.error('Error during API request:', error);
      console.error('Error details:', error.error);
      throw error;
    })
  );
}

deleteUser(id: number): Observable<any> {
  const headers = this.createAuthorizationHeader();
  return this.http.delete(this.apiUrl + 'delete/' + id, { headers });
}
GetStageById(id:number): Observable<any> {
  const headers = this.createAuthorizationHeader();
  return this.http.get<Stage>(this.apiUrl + 'findById/' + id, { headers });
}
addStageAffectUser(stage:Stage): Observable<Stage> {
  const headers = this.createAuthorizationHeader();
  return this.getUserIdFromToken().pipe(
    switchMap((email: string) => {
      if (email) {
        return this.http.post<Stage>(this.apiUrl + 'addStageAndAssignOffreToUser/' + email , stage, { headers });
      } else {
        console.log(email);

        console.error('Email not found');
        return EMPTY;
      }
    })
  );
}

}