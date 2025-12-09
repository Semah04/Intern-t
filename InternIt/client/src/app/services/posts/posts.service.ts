import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Post } from 'src/app/models/post.model';

@Injectable({
  providedIn: 'root',
})
export class PostsService {
  react(react: { idPost: any; type: any; idUser: number; }) {
    this.token = "Bearer "+localStorage.getItem("jwt");
    console.log(this.token)

    return this.http.post('http://localhost:8090/react/',  react,  {
      headers: new HttpHeaders({
        Authorization:
          this.token,
      }),
    });
  }

  getReacts(idPost : any){
    this.token = "Bearer "+localStorage.getItem("jwt");
    console.log(this.token)
    return this.http.get('http://localhost:8090/react/'+  idPost,  {
      headers: new HttpHeaders({
        Authorization:
          this.token,
      }),
    });
  }
  hasUserReacted(postId: any) {
    // Assuming you have an endpoint in your backend to check this
    // Modify the URL and request method as per your backend API
    return this.http.get<boolean>(`http://localhost:8090/react/hasUserReacted/${postId}`, {
      headers: new HttpHeaders({
        Authorization: `Bearer ${localStorage.getItem("jwt")}`,
      }),
    });
  }
  unreact(reaction: any) {
    return this.http.post('http://localhost:8090/react/remove', reaction, {
      headers: new HttpHeaders({
        Authorization: this.token,
      }),
    });
  }
token =""
    constructor(private http: HttpClient) {}
    approvePost(post: any) {
      this.token = "Bearer "+localStorage.getItem("jwt");
      console.log(this.token)

      return this.http.patch('http://localhost:8090/api/post/approve/'+post,  {},  {
        headers: new HttpHeaders({
          Authorization:
            this.token,
        }),
      });
    }
  save(post: any, userId: number) {
    this.token = "Bearer "+localStorage.getItem("jwt");

    return this.http.post(`http://localhost:8090/api/post/add?userId=${userId}`, post ,  {
      headers: new HttpHeaders({
        Authorization:
          this.token,
      }),
      observe: 'response' 
    });
  }
  getAllApprovedPosts(): Observable<Post[]> {
    this.token = "Bearer "+localStorage.getItem("jwt");

    return this.http.get<Post[]>('http://localhost:8090/api/post/allApproved', {
      headers: new HttpHeaders({
        Authorization:
          this.token,
      }),
    });
  }
  getAllPosts() {
    this.token = "Bearer "+localStorage.getItem("jwt");

    return this.http.get('http://localhost:8090/api/post/all', {
      headers: new HttpHeaders({
        Authorization:
          this.token,
      }),
    });
  }
  deletePost(id: any) {
    this.token = "Bearer "+localStorage.getItem("jwt");

    return this.http.delete('http://localhost:8090/api/post/delete/' + id, {
      headers: new HttpHeaders({
        Authorization:
          this.token,
      }),
    });
  }
}
