import { Evenement } from "./evenement.model";
import { Messagerie } from "./messagerie.model";
import { Post } from "./post.model";
import { Postulation } from "./postulation.model";
import { Reclamation } from "./reclamation.model";
import { Stage } from "./stage.model";

export class User {
    idUser: number;
    nom: string;
    prenom: string;
    email: string;
    identifiant: string;
    cin: number;
    tel: number;
    imageUser: string;
    password: string;
    dateNaissance!: Date;
    role: string;
    active:boolean;
    posts: Post[];
    postulations: Postulation[];
    evenements: Evenement[];
    reclamations: Reclamation[];
    stages: Stage[];
    messageries: Messagerie[];


    
    constructor(idUser: number, nom: string, prenom: string, email: string, identifiant: string, cin: number, tel: number, imageUser: string,
         password: string, dateNaissance: Date, role: string,active:boolean,
          posts: Post[], postulations: Postulation[],evenements:Evenement[], reclamations: Reclamation[], stages: Stage[], messageries: Messagerie[]) {

        this.idUser = idUser;
        this.nom = nom;
        this.prenom = prenom;
        this.email = email;
        this.identifiant = identifiant;
        this.cin = cin;
        this.tel = tel;
        this.imageUser = imageUser;
        this.password = password;
        this.dateNaissance = dateNaissance;
        this.role = role;
        this.active=active;
        this.posts = posts;
        this.postulations = postulations;
        this.evenements=evenements;
        this.reclamations = reclamations;
        this.stages = stages;
        this.messageries = messageries;
    }
 
      
  }
  
  // export enum Role {
  //   Admin = 'Admin',
  //   Adjoint = 'Adjoint',
  //   Etudiant = 'Etudiant',
  //   EncadrantEntreprise = 'EncadrantEntreprise',
  //   RhEntreprise = 'RhEntreprise'
  // }
  