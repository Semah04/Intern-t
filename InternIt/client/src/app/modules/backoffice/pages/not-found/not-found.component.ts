import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-not-found',
  templateUrl: './not-found.component.html',
  styleUrls: ['./not-found.component.css']
})
export class NotFoundComponent implements OnInit {
redirectToJournalList() {
  this.router.navigate(['backoffice/dashboard']);
}

constructor(private router: Router) { }

  ngOnInit() {
  }

}
