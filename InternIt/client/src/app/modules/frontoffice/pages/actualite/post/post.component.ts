import { AfterViewInit, Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { DomSanitizer } from '@angular/platform-browser';
import { PostsService } from 'src/app/services/posts/posts.service';
import { MatIconModule, MatIconRegistry } from '@angular/material/icon';
import { UserService } from 'src/app/services/user/user.service';
import { catchError, concatMap, take, tap, throwError } from 'rxjs';
import { CommentService } from 'src/app/services/comment/comment.service';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Post } from 'src/app/models/post.model';
import { badWords } from '../../../core/utils/bad-words';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-post',
  templateUrl: './post.component.html',
  styleUrls: ['./post.component.css']
})
export class PostComponent implements OnInit {

  @Input()
  post: any;

  @Output()
  refresh: EventEmitter<any> = new EventEmitter()

  @ViewChild('commentInput', { static: false }) commentInput!: ElementRef;

  nbReacts = 0;
  typeReact = 'like';
  currentUserReacted = false;
  user:any;
  reactionsByPost:{ aReagi: boolean, idPost: number }[] = [];
  userByPost: any;
  postForm!: FormGroup

  constructor(private postservice: PostsService,
    private MatIconRegistry: MatIconRegistry,
    private domSanitizer: DomSanitizer,
    public dialog: MatDialog,
    private userService: UserService,
    private commentService: CommentService,
    private fb: FormBuilder) {
    // Initialize icon registry
  }

  ngOnInit() {

    this.initForm()
    this.getCurrentUser().pipe(
      concatMap(() => this.getReacts())
    ).subscribe();

    
  }

  getReacts() {
    return this.postservice.getReacts(this.post.idPost).pipe(
      tap((reacts: any) => {
        this.nbReacts = reacts.length;
        
        // Check if current user has reacted
        for (let i = 0; i < reacts.length; i++) {
          if (reacts[i].user.idUser === this.user.idUser) {
            // L'utilisateur a réagi au post
            this.reactionsByPost.push({ aReagi: true, idPost: reacts[i].post.idPost });

            if(this.reactionsByPost.length > 0) {
              this.typeReact = reacts[i].type.toLowerCase();
            }
          }
        }

        
      }),
      catchError((error: any) => {
        console.error(error);
        return throwError(error);
      })
    );
  }

  toggleReact(type: string, idPost: any, idUser: number) {
    
    this.currentUserReacted = this.reactionsByPost.some(reaction => reaction.idPost === idPost);
    if (this.currentUserReacted) {
      
      // If user already reacted, remove reaction
      this.postservice.unreact({ idPost: idPost, type: type, idUser: this.user?.idUser }).subscribe({
        next: () => {
          //this.currentUserReacted = false;
          this.refresh.emit();
        },
        error: (err: any) => console.error(err)
      });
    } else {
      // If user hasn't reacted, add reaction
      this.postservice.react({ idPost: idPost, type: type, idUser: this.user?.idUser }).subscribe({
        next: () => {
          //this.currentUserReacted = true;
          this.refresh.emit();
        },
        error: (err: any) => console.error(err)
      });
    
  }
}

  getCurrentUser() {
    return this.userService.getCurrentUser().pipe(
      take(1),
      tap((user) =>{
        this.user = user;
      })
    );
  }

  initForm() {
    this.postForm = this.fb.group({
      comment: ['']
    })
  }

  onCommentButtonClick() {    
    if (this.commentInput) {
      this.commentInput.nativeElement.focus();
    }
  }

  addComment(post:any) {
    
    const content = this.postForm.get('comment')?.value;
    //verify bad word 
    let foundBadWord = badWords.find((element) => content == element);
    if(foundBadWord){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Your comment contains inappropriate language. Please refrain from using offensive words.'
      });
    } else {
      let comment = {
        //idCommentaire: 1,
        contenuCommentaire: content,
        dateCommentaire: new Date(),
        post: post,
        nom: this.user.prenom+' '+this.user.nom
      }
      this.commentService.saveComment(comment).subscribe((data) => {
        if(data) {
          this.refresh.emit();
        }    
      });
    }
  }


  onInputKeyPress(event: KeyboardEvent, post:any) {
    if (event.key === "Enter") {
      this.addComment(post);
    }
  }

  
}
