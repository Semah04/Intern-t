import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError } from 'rxjs';
import { User } from 'src/app/models/user.model';
import { environment } from 'src/environments/environment.development';
import { UserInfosDto } from '../../models/userInfosDto.model';
import { UpdatePasswordDto } from 'src/app/models/updatePasswordDto.model';

@Injectable({
  providedIn: 'root',
})
export class UserService {
    apiUrl = environment.ResUrl + 'api/users/';
    baseUrl = environment.ResUrl;

    constructor(private http: HttpClient) {}

    private createAuthorizationHeader(): HttpHeaders {
      const jwtToken = localStorage.getItem('jwt');

      if (jwtToken) {
        return new HttpHeaders().set('Authorization', 'Bearer ' + jwtToken);
      } else {
        console.error('JWT token not found in local storage');
        return new HttpHeaders();
      }
    }
    updateProfileImage(userId: number, imageFile: File): Observable<any> {
      const headers = this.createAuthorizationHeader();
      const formData: FormData = new FormData();
      formData.append('imageFile', imageFile);
  
      return this.http.put<any>(`${this.apiUrl}${userId}/update-image`, formData, { headers });
    }

    getUsers(): Observable<User[]> {
      const headers = this.createAuthorizationHeader();

      return this.http.get<User[]>(this.apiUrl + 'all', { headers }).pipe(
        catchError((error) => {
          console.error('Error during API request:', error);
          console.error('Error details:', error.error);
          throw error;
        })
      );
    }

    getAllUsers(
      startIndex: number,
      itemsPerPage: number
    ): Observable<{ users: User[]; totalItems: number }> {
      const headers = this.createAuthorizationHeader();
      const params = {
        startIndex: startIndex.toString(),
        itemsPerPage: itemsPerPage.toString(),
      };

      return this.http
        .get<{ users: User[]; totalItems: number }>(this.apiUrl + 'all', {
          headers,
          params,
        })
        .pipe(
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

    getuserbyid(id: number): Observable<User> {
      const headers = this.createAuthorizationHeader();
      return this.http.get<User>(this.apiUrl + 'findById/' + id, { headers });
    }
    getuserbyemail(email: string): Observable<User> {
      const headers = this.createAuthorizationHeader();
      return this.http.get<User>(this.apiUrl + 'findByEmail/' + email, {
        headers,
      });
    }
    updateUser(user: User): Observable<User> { 
      const headers = this.createAuthorizationHeader();
      return this.http.put<User>(this.apiUrl + 'update', user, { headers }).pipe(
        catchError((error) => {
          console.error('Error during API request:', error);
          console.error('Error details:', error.error);
          throw error;
        })
      );
    }
    updateUserrWithImage(userId: number, user: any, file: File) {
      const formData: FormData = new FormData();
      formData.append('file', file);
      formData.append('user', JSON.stringify(user));

      return this.http.put(`${this.apiUrl}update/${userId}`, formData);
    }
    updateUserWithImage(userId: number, user: any, file: File): Observable<any> {
      // Create form data
      const formData: FormData = new FormData();
      // Append user data as JSON string
      formData.append('user', JSON.stringify(user));
      // Append the file
      formData.append('file', file);
    
      // Set headers for multipart form data
      const headers = new HttpHeaders();
      headers.append('Content-Type', 'multipart/form-data');
      // You might need to add other headers as per your requirements
    
      // Send PUT request with form data
      return this.http.put(`${this.apiUrl}update/${userId}`, formData, { headers });
    }
    

    addUser(user: User): Observable<User> {
      const headers = this.createAuthorizationHeader();
      return this.http.post<User>(this.apiUrl + 'add', user, { headers }).pipe(
        catchError((error) => {
          console.error('Error during API request:', error);
          console.error('Error details:', error.error);
          throw error;
        })
      );
    }

    deactivateUser(id: number): Observable<any> {
      const headers = this.createAuthorizationHeader();
      return this.http.put(this.apiUrl + 'deactivate/' + id,null, {headers});
    }
    activateUser(id: number): Observable<any> {
      const headers = this.createAuthorizationHeader();
      return this.http.put(this.apiUrl + 'activate/' + id,null, {headers});
    }
    getCurrentUser(): Observable<User> {
      const headers = this.createAuthorizationHeader();
      return this.http.get<User>(this.apiUrl + 'current', { headers });
    }

    requestPasswordReset(email: string): Observable<any> {
      const formData: FormData = new FormData();
      formData.append('email', email);

      return this.http.post<any>(`${this.baseUrl}reset-password/request`, formData);
    // const requestBody = { email: email };

  //  return this.http.post<any>(`${this.baseUrl}reset-password/request`, requestBody);
    }

    resetPassword(email: string, newPassword: string, resetToken: string): Observable<any> {
      const formData: FormData = new FormData();
      formData.append('email', email);
      formData.append('newPassword', newPassword);
      formData.append('resetToken', resetToken);

      return this.http.post<any>(`${this.baseUrl}reset-password/reset`, formData);
    }


    updateUserProfileSanimage(): Observable<any> {
      const headers = this.createAuthorizationHeader();
      return this.http.put<any>(this.apiUrl + 'updateProfile', null, { headers }).pipe(
        catchError((error) => {
          console.error('Error during API request:', error);
          console.error('Error details:', error.error);
          throw error;
        })
      );
    }

    getUserPhotoUrl(): Observable<string> {
      const headers = this.createAuthorizationHeader();
      return this.http.get<string>(`${this.apiUrl}account/profilephoto`,{ headers});
    }

    updateUserImage(formData: FormData) {
      const headers = this.createAuthorizationHeader();
      return this.http.put(`${this.apiUrl}update-image`, formData, { headers });
    }

    getUserImage() {
      const headers = this.createAuthorizationHeader();
    
      return this.http.get(`${this.apiUrl}user-image`, {
        responseType: 'blob',
        headers: headers
      });
    }
    updateUserInfo(userInfo : UserInfosDto): Observable<any> {
      const headers = this.createAuthorizationHeader();
      return this.http.put<any>(this.apiUrl + 'updateInfo', userInfo, { headers });
    }
    updatePassword(updatePasswordDto: UpdatePasswordDto): Observable<string> {
      const headers = this.createAuthorizationHeader();
      return this.http.put<string>(this.apiUrl+'updatePassword', updatePasswordDto, { headers });
    }

    //this service returns all emails. needed in rendezvous creation
    getAllUsersEmails(): Observable<string[]> {
      const headers = this.createAuthorizationHeader();
      return this.http.get<string[]>(this.apiUrl + 'get/emails', { headers });
    }

}