import { Component, OnInit } from '@angular/core';
import { User } from 'src/app/models/user.model';
import { UserService } from 'src/app/services/user/user.service';
import { PageEvent } from '@angular/material/paginator';

@Component({
  selector: 'app-dashboard-users',
  templateUrl: './dashboard-users.component.html',
  styleUrls: ['./dashboard-users.component.css']
})
export class DashboardUsersComponent implements OnInit {

  users: User[] = [];

  // Pagination
  totalItems: number = 0; // Initialiser à 0 au départ
  itemsPerPage: number = 6; // Nombre d'éléments par page

  constructor(private userService: UserService) { }

  onPageChange(event: PageEvent) {
    // Calculez l'index de début en fonction de la page sélectionnée
    const startIndex = event.pageIndex * event.pageSize;
    // Mise à jour des données à afficher en fonction de l'index de début et du nombre d'éléments par page
    this.users = this.users.slice(startIndex, startIndex + event.pageSize);
  }

  ngOnInit(): void {
    this.loadUsers();
  }

  // Charger les utilisateurs
  loadUsers(): void {
    this.userService.getUsers().subscribe(
      (users: User[]) => {
        this.users = users;
        this.totalItems = this.users.length; // Mettez à jour le total des éléments après avoir chargé les utilisateurs
      },
      (error) => {
        console.error('Error loading users:', error);
      }
    );
  }

  // Supprimer un utilisateur
  delete(id: number) {
    this.userService.deleteUser(id).subscribe({
      next: () => {
        this.users = this.users.filter((res) => res.idUser !== id);
        this.totalItems = this.users.length; // Mettez à jour le total des éléments après la suppression
      },
    });
  }

  // Confirmer la suppression
  confirmDelete(userId: number) {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
      this.delete(userId);
    }
  }

  //deactivate user
  deactivate(id: number) {
    if(window.confirm('Are U sure to banned this User ?')){
    this.userService.deactivateUser(id).subscribe({
      next: () => {
        this.totalItems = this.users.length; // Mettez à jour le total des éléments après la suppression
      },
    });
  }
  }
  //activate user
  activate(id: number) {
    this.userService.activateUser(id).subscribe({
      next: () => {
        this.totalItems = this.users.length; // Mettez à jour le total des éléments après la suppression
      },
    });
  }


}
