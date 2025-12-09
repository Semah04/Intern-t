import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Post } from 'src/app/models/post.model';
import { PostsService } from 'src/app/services/posts/posts.service';
import { MatIconModule, MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';
import { take, tap } from 'rxjs';

@Component({
  selector: 'app-content',
  templateUrl: './content.component.html',
  styleUrls: ['./content.component.css']
})
export class ContentComponent implements OnInit {
refresh() {
  this.getAllPosts()
}
  allPosts : any
  posts: Post[] = [] 
  constructor(private postservice:PostsService , 
    private MatIconRegistry : MatIconRegistry, 
    private domSanitizer : DomSanitizer,
    public dialog: MatDialog) {
      this.MatIconRegistry.addSvgIcon("like" , this.domSanitizer.bypassSecurityTrustResourceUrl("assets/svg/like.svg"));
      this.MatIconRegistry.addSvgIcon("love" ,  this.domSanitizer.bypassSecurityTrustResourceUrl("assets/svg/love.svg"));
      this.MatIconRegistry.addSvgIcon("wow" ,  this.domSanitizer.bypassSecurityTrustResourceUrl("assets/svg/wow.svg"));
      this.MatIconRegistry.addSvgIcon("angry" , this.domSanitizer.bypassSecurityTrustResourceUrl( "assets/svg/angry.svg"));
      this.MatIconRegistry.addSvgIcon("sad" ,  this.domSanitizer.bypassSecurityTrustResourceUrl("assets/svg/sad.svg"));
      this.MatIconRegistry.addSvgIcon("haha" ,  this.domSanitizer.bypassSecurityTrustResourceUrl("assets/svg/haha.svg"));
  }

  
addReact(type: any,idPost: any,idUser: number) {
  const react = {
    idPost : idPost,
    type : type,
    idUser : idUser
  }
  this.postservice.react(react).subscribe({
    next : (ok: any)=> alert("reacted") ,
    error : (err : any)=> alert(err)
  })

    console.log()
}



  ngOnInit() {
    this.getAllPosts()
  }
  getAllPosts() {
    this.postservice.getAllApprovedPosts().pipe(
      take(1),
      tap((res: Post[]) => {
        this.sortPostsByDate(res)
      }))
    .subscribe()
  }
  onLikePost(post: Post) {
    post.is_liked = !post.is_liked
    post.likes_count = post.is_liked ? post.likes_count + 1 : post.likes_count - 1
  }

  sortPostsByDate(posts: Post[]) {
    const sortedPosts = posts.sort((a, b) => new Date(b.datePost).getTime() - new Date(a.datePost).getTime());
    this.addDisplayDate(sortedPosts)
  }

  addDisplayDate(sortedPosts:  Post[]) {
    const sortedPostWithDisplayDate =  sortedPosts.map(post => {
      const datePost = new Date(post.datePost);
      return {
          ...post,
          displayDate: this.getDisplayDateDifference(datePost)
      };
  });

  this.sortComments(sortedPostWithDisplayDate);
  }

  sortComments(posts: Post[]) {
    const postsWithSortedComments: Post[] = posts.map((posts) => {
      const sortedComments = posts.commentaires.slice().sort((a, b) => {
          return new Date(a.dateCommentaire).getTime() - new Date(b.dateCommentaire).getTime();
      });
  
      return {
          ...posts,
          commentaires: sortedComments
      };
  });

  this.allPosts= postsWithSortedComments;
  }
  // Calcule la différence entre deux dates en minutes, heures, jours ou années
  getDisplayDateDifference(datePost: Date): string {
    const currentDate = new Date();
    const timeDifference = currentDate.getTime() - datePost.getTime();

    const minute = 60 * 1000; // en millisecondes
    const hour = minute * 60;
    const day = hour * 24;
    const year = day * 365;

    if (timeDifference < minute) {
        return Math.floor(timeDifference / 1000) + " second(s) ago";
    } else if (timeDifference < hour) {
        return Math.floor(timeDifference / 1000 / 60) + " minute(s) ago";
    } else if (timeDifference < day) {
        return Math.floor(timeDifference / 1000 / 60 / 60) + " hour(s) ago";
    } else if (timeDifference < year) {
        return Math.floor(timeDifference / 1000 / 60 / 60 / 24) + " day(s) ago";
    } else {
        return Math.floor(timeDifference / 1000 / 60 / 60 / 24 / 365) + " year(s) ago";
    }
}


}