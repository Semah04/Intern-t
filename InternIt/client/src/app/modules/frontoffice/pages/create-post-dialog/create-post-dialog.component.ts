import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { take, tap } from 'rxjs';
import { PostsService } from 'src/app/services/posts/posts.service';
import { UserService } from 'src/app/services/user/user.service';
import Swal from 'sweetalert2';



@Component({
  selector: 'app-create-post-dialog',
  templateUrl: './create-post-dialog.component.html',
  styleUrls: ['./create-post-dialog.component.css']
})
export class CreatePostDialogComponent  implements OnInit{
  content = ""
  title = ""
  user:any;

  constructor(private postService : PostsService, public dialog: MatDialog,
    private userService: UserService 
    ){
      
      
    }
  ngOnInit(): void {
    this.getCurrentUser();
  }
  save() {
    
    const post ={
      "titrePost": this.title,
      "descriptionPost": this.content,
      "datePost": new Date(),
      "imagePost": "sample-image-url",
      //"user": {"idUser": this.user.idUser},  
      "commentaires": []  // Assuming commentaires is an array of objects
  };
  this.postService.save(post, this.user.idUser).subscribe({
    next: () => {
      Swal.fire({
        icon: 'success',
        title: 'Done!',
        text: 'Your post has been saved successfully.',
      });
    },
    error: (e: any) => {
      console.log(e, "error");
      
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Something went wrong while saving the post. Please try again later.',
        footer: `Error: ${e}`,
      });
    },
  });
  
}


closeModal() {
  this.dialog.closeAll();
}

getCurrentUser() {
  return this.userService.getCurrentUser().pipe(
    take(1),
    tap((user) =>{
      this.user = user;
    })
  ).subscribe();
}

  

}
