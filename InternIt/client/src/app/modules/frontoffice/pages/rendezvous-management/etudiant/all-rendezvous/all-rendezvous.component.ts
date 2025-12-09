import { Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Route, Router } from '@angular/router';
import { Rendezvous } from 'src/app/models/rendezvous.model';
import { User } from 'src/app/models/user.model';
import { RendezvousService } from 'src/app/services/rendezvous/rendezvous.service';
import { UserService } from 'src/app/services/user/user.service';

@Component({
  selector: 'app-all-rendezvous',
  templateUrl: './all-rendezvous.component.html',
  styleUrls: ['./all-rendezvous.component.css']
})
export class AllRendezvousComponent implements OnInit {

  rendezvous: Rendezvous[] = [];
  rendezvousByOrganizer: Rendezvous[] = [];
  user: User = new  User(0, '', '', '', '', 0, 0, '', '', new Date(), '', true, [], [], [], [], [], []);

  constructor(private rendezvousService: RendezvousService, private formBuilder: FormBuilder, private userService: UserService, private router: Router) {}

  ngOnInit(): void {

    // Fetch all rendezvous
    this.rendezvousService.getAllRendezvous().subscribe((data: Rendezvous[]) => {
      console.log(data);
      this.rendezvous = data;
    });

    // Fetch all organizer's rendezvous
    this.rendezvousService.getAllRendezvousByOrganizer().subscribe((data: Rendezvous[]) => {
      console.log(data);
      this.rendezvousByOrganizer = data;
    });

    // Get logged user name
    this.userService.getCurrentUser().subscribe({
      next: (data) => (this.user = data as User),
      error: (err) => console.log(err)
    });

  }

  navigateToRendezvousDetails(rendezvousId: number) {
    this.router.navigate(['/frontoffice/rendezvous', rendezvousId]);
  }

}
