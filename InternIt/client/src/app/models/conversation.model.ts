import { Messagerie } from "./messagerie.model";

export class Conversation {
    idConversation: number;
    listMessage: string;
    messageries: Messagerie[];

    constructor(idConversation: number, listMessage: string, messageries: Messagerie[]) {
        this.idConversation = idConversation;
        this.listMessage = listMessage;
        this.messageries = messageries;
    }
}