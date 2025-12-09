import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { PostsService } from 'src/app/services/posts/posts.service';

@Component({
  selector: 'app-add-forum',
  templateUrl: './add-forum.component.html',
  styleUrls: ['./add-forum.component.css']
})
export class AddForumComponent implements OnInit {

  titrePost =""
  descriptionPost = ""

  constructor(private postService : PostsService , private router : Router) { }

  ngOnInit() {
  }

  savePost(){
  const post =   {
      "titrePost":this.titrePost,
      "descriptionPost": this.descriptionPost,
      "datePost": "2024-02-21T12:00:00",
      "imagePost": "test-image-url",
      "user": {"id": 1},  
      "commentaires": []  // Assuming commentaires is an array of objects
  }
  //TO DO :FIX id dynamically
  this.postService.save(post, post.user.id).subscribe({
    next : (res)=> this.router.navigate(["/backoffice/forum"]),
    error : err => console.log("errrrroooorrrrr : ", err)
    
  })
  }

}
