export class UserInfosDto {
    nom: string;
    prenom: string;
    cin: number;
    tel: number;
    dateNaissance: Date;
    
    constructor(nom: string, prenom: string, cin: number, tel: number, dateNaissance: Date) {
      this.nom = nom;
      this.prenom = prenom;
      this.cin = cin;
      this.tel = tel;
      this.dateNaissance = dateNaissance;
    }
  }
  