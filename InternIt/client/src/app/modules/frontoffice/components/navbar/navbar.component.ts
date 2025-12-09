import { Component, OnInit } from '@angular/core';
import { JwtHelperService } from '@auth0/angular-jwt';
import { User } from 'src/app/models/user.model';
import { JwtService } from 'src/app/services/jwt.service';
import { UserService } from 'src/app/services/user/user.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {

  user: User = new  User(0, '', '', '', '', 0, 0, '', '', new Date(), '', true, [], [], [], [], [], []);
  mail: string = '';
  userImage: string | undefined;

  constructor(private jwtservice: JwtService, private service: UserService) { }

  ngOnInit() {
 
    this.service.getCurrentUser().subscribe({
      next: (data) => (this.user = data as User),
      error: (err) => console.log(err)
    });
    this.getUserImage();

  }
  logout() {
    this.jwtservice.logout();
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
