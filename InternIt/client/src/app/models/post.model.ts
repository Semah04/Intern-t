import { User } from './user.model';
import { Commentaire } from './commentaire.model';

export class Post {
  idPost: number;
  titrePost: string;
  descriptionPost: string;
  datePost: Date;
  imagePost: string;
  user: User;
  commentaires: Commentaire[];
  is_liked: boolean | undefined;
  likes_count: any;
commnets_count: any;
reposts_count: any;
displayDate?:any
 // is_liked: boolean;
 // likes_count: number;
  

    constructor(idPost: number, titrePost: string, descriptionPost: string, datePost: Date, imagePost: string, user: User, commentaires: Commentaire[], displayDate: any) {
        this.idPost = idPost;
        this.titrePost = titrePost;
        this.descriptionPost = descriptionPost;
        this.datePost = datePost;
        this.imagePost = imagePost;
        this.user = user;
        this.commentaires = commentaires;
        this.is_liked=this.is_liked,
        this.likes_count=this.likes_count;
        this.displayDate = displayDate
    }
}