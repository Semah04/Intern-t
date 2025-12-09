import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from 'src/app/services/user/user.service';
import { User } from 'src/app/models/user.model';
import { tap } from 'rxjs';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { UserInfosDto } from 'src/app/models/userInfosDto.model';

@Component({
  selector: 'app-profilEtudiant',
  templateUrl: './profilEtudiant.component.html',
  styleUrls: ['./profilEtudiant.component.css']
})
export class ProfilEtudiantComponent implements OnInit {

  userId!: number; // The ID of the current user
  user!: User;
  file!: File; // The profile image file to upload
  userImage: string | undefined;
  userInfo: UserInfosDto = new UserInfosDto('', '', 0, 0, new Date());
  updateForm!: FormGroup;
  userForm!: FormGroup; 

  constructor(
    private userService: UserService,
    private route: ActivatedRoute,
    private router: Router,
    private formBuilder: FormBuilder,
    private toastr: ToastrService,
    
  ) { }

  ngOnInit(): void {
    // Initialiser le formulaire réactif avec les contrôles et les validateurs nécessaires
    this.userForm = this.formBuilder.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      cin: ['', Validators.required],
      tel: ['', Validators.required],
      dateNaissance: ['', Validators.required]
    });

    // Charger les données de l'utilisateur actuel
    this.loadUserData();
  }

  loadUserData() {
    this.userService.getCurrentUser().subscribe(
      (data: UserInfosDto) => {
        console.log('User data:', data); // Vérifiez les données de l'utilisateur récupérées
        const userData = {
          nom: data.nom,
          prenom: data.prenom,
          cin: data.cin,
          tel: data.tel,
          dateNaissance: data.dateNaissance ? new Date(data.dateNaissance) : null
        };
        console.log('User data for form:', userData); // Vérifiez les données de l'utilisateur pour le formulaire
        this.userForm.patchValue(userData);
      },
      (error) => {
        console.error('Error retrieving user data', error);
      }
    );
  }

  // Méthode appelée lorsque l'utilisateur soumet le formulaire
  onSubmit() {
    if (this.userForm.valid) {
      // Appeler le service pour mettre à jour les informations de l'utilisateur
      this.userService.updateUserInfo(this.userForm.value).subscribe(
        (response) => {
          this.toastr.success(response);
        },
        (error) => {
          this.toastr.success(error);
          this.router.navigateByUrl('/frontoffice/actualite');
        }
      );
    } else {
      this.toastr.error('Veuillez remplir tous les champs.');
    }
  }

}