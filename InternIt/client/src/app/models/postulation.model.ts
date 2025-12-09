import { Publication } from "./publication.model";
import { User } from "./user.model";

export class Postulation {
    idPostulation: number;
    cv: string;
    lettreMotivation: string;
    publications: Publication[];
    user: User;

    constructor(idPostulation: number, cv: string, lettreMotivation: string, publications: Publication[], user: User) {
        this.idPostulation = idPostulation;
        this.cv = cv;
        this.lettreMotivation = lettreMotivation;
        this.publications = publications;
        this.user = user;
    }
}