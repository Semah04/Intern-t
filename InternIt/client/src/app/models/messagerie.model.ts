import { Conversation } from "./conversation.model";
import { User } from "./user.model";

export class Messagerie {
    idMessagerie: string;
    contenuMessage: string;
    dateMessage: Date;
    user: User;
    conversation: Conversation;

    constructor(idMessagerie: string, contenuMessage: string, dateMessage: Date, user: User, conversation: Conversation) {
        this.idMessagerie = idMessagerie;
        this.contenuMessage = contenuMessage;
        this.dateMessage = dateMessage;
        this.user = user;
        this.conversation = conversation;
    }
}