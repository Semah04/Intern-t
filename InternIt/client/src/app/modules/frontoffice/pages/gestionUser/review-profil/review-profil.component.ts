import { Component, OnInit } from '@angular/core';
import { User } from 'src/app/models/user.model';
import { UserService } from 'src/app/services/user/user.service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';

@Component({
  selector: 'app-review-profil',
  templateUrl: './review-profil.component.html',
  styleUrls: ['./review-profil.component.css']
})
export class ReviewProfilComponent implements OnInit {

  currentUser: User = new User(0, '', '', '', '', 0, 0, '', '', new Date(), '', true, [], [], [], [], [], []);
  errorMessage: string | undefined;
  selectedFile: File | undefined;
  isUpdatingProfileImage = false;
  userImage: string | undefined;

  constructor(
    private userService: UserService,
    private toastr: ToastrService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadCurrentUser();
  }

  loadCurrentUser(): void {
    this.userService.getCurrentUser().subscribe(
      (data: User) => {
        this.currentUser = data;
        this.getUserImage();
      },
      (error) => {
        this.errorMessage = 'Une erreur s\'est produite lors du chargement du profil utilisateur.';
        console.error('Erreur lors du chargement du profil utilisateur :', error);
      }
    );
  }

  onFileSelected(event: any): void {
    this.selectedFile = event.target.files[0] as File;
  }

    onConfirm(): void {
      const formData = new FormData();
      if (this.selectedFile) {
        formData.append('image', this.selectedFile, this.selectedFile.name);
        this.userService.updateUserImage(formData).subscribe({
          next: (response) => {
            localStorage.setItem('user', JSON.stringify(response));
            this.toastr.success('Your account has been updated successfully');
            this.router.navigateByUrl('/frontoffice/actualite');
          },
          error: (error) => {
            this.toastr.error(error.error.message);
          },
        });
      } else {
        this.toastr.error('No image selected.');
      }
    }

  getUserImage(): void {
    this.userService.getUserImage().subscribe({
      next: (response: Blob) => {
        this.userImage = URL.createObjectURL(response);
      },
      error: (error) => {
        console.log(error);
      },
    });
  }
}
