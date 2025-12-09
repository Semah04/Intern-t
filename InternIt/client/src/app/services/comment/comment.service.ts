import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Commentaire } from 'src/app/models/commentaire.model';

@Injectable({
  providedIn: 'root'
})
export class CommentService {

constructor(private http: HttpClient) { }


saveComment(comment: Commentaire) {
  let token = "Bearer "+localStorage.getItem("jwt");
  let postId = comment.post.idPost
  return this.http.post(`http://localhost:8090/api/commentaire/add?postId=${postId}`, comment
   ,  {
    headers: new HttpHeaders({
      Authorization:
        token,
    }),
    observe: 'response' 
  });
}

getAllComments() {
  let token = "Bearer "+localStorage.getItem("jwt");

  return this.http.get('http://localhost:8090/api/commentaire/all'
   ,  {
    headers: new HttpHeaders({
      Authorization:
        token,
    }),
    observe: 'response' 
  });
}
}
