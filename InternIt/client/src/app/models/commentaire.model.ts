import { Post } from "./post.model";

export class Commentaire {
    //idCommentaire: number;
    contenuCommentaire: string;
    dateCommentaire: Date;
    post: Post;
    nom: string;

    constructor(/*idCommentaire: number,*/ contenuCommentaire: string, dateCommentaire: Date, post: Post, nom: string) {
        //this.idCommentaire = idCommentaire;
        this.contenuCommentaire = contenuCommentaire;
        this.dateCommentaire = dateCommentaire;
        this.post = post;
        this.nom = nom;
    }
  }