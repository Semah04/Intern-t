import { Component, OnInit } from '@angular/core';
import { JwtService } from 'src/app/services/jwt.service';
import { UserService } from '../../../../services/user/user.service';
import { User } from 'src/app/models/user.model';

@Component({
  selector: 'app-backheader',
  templateUrl: './backheader.component.html',
  styleUrls: ['./backheader.component.css']
})
export class BackheaderComponent implements OnInit {

  user: User | undefined; 

  constructor(private jwtService: JwtService,private userService:UserService ) { }

  ngOnInit() {
    const id = localStorage.getItem('id');
  }
  logout(){  
    this.jwtService.logout();
  }

}