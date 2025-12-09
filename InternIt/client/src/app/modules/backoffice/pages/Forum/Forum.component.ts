import { Component, OnInit } from '@angular/core';
import { PostsService } from 'src/app/services/posts/posts.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-Forum',
  templateUrl: './Forum.component.html',
  styleUrls: ['./Forum.component.css']
})
export class ForumComponent implements OnInit {
  allPosts: any;

  constructor(private postsService: PostsService) { }

  ngOnInit() {
    this.getAllPosts();
  }

  getAllPosts() {
    this.postsService.getAllPosts().subscribe({
      next: (res: any) => this.allPosts = res,
      error: err => console.log("error: ", err)
    });
  }

  approve(id: any) {
    Swal.fire({
      title: 'Confirmation',
      text: 'Are you sure you want to approve this post?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Approve',
      cancelButtonText: 'Cancel',
    }).then((result) => {
      if (result.isConfirmed) {
        this.postsService.approvePost(id).subscribe({
          next: (res: any) => {
            this.getAllPosts();
            Swal.fire('Approved!', 'The post has been approved successfully!', 'success');
          },
          error: err => console.log("error: ", err)
        });
      }
    });
  }

  deletePost(id: any) {
    this.postsService.deletePost(id).subscribe({
      next: (res: any) => this.getAllPosts(),
      error: err => console.log("error: ", err)
    });
  }
}