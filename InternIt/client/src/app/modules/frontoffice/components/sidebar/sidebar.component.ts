import { Component, OnInit } from '@angular/core';
import { User } from 'src/app/models/user.model';
import { JwtService } from 'src/app/services/jwt.service';
import { UserService } from 'src/app/services/user/user.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit {
navigateToExternalUrl(url: string) {
  window.open(url, '_blank');
throw new Error('Method not implemented.');
}
  user: User = new  User(0, '', '', '', '', 0, 0, '', '', new Date(), '', true, [], [], [], [], [], []);
  mail: string = '';

  userImage!: string;

  constructor(private service : UserService) { }

  ngOnInit() {
    this.getUserImage();

    this.service.getCurrentUser().subscribe({
      next: (data) => (this.user = data as User),
      error: (err) => console.log(err)
    });
  }
  getUserImage(): void {
    this.service.getUserImage().subscribe({
      next: (response: Blob) => {
        this.userImage = URL.createObjectURL(response);
      },
      error: (error) => {
        console.log(error);
      },
    });


}

}
