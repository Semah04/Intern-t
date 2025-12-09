import { Component, OnInit } from '@angular/core';
import { CreatePostDialogComponent } from '../create-post-dialog/create-post-dialog.component';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-start-post',
  templateUrl: './start-post.component.html',
  styleUrls: ['./start-post.component.css']
})
export class StartPostComponent  {

  
  constructor(public dialog: MatDialog) {}
  onCreatePost() {
    console.log('onCreatePost');
    this.dialog.open(CreatePostDialogComponent, {
      width: '700px',
    });
  }

  closeDialog(){
    this.dialog.closeAll()
  }

}
