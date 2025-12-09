import { Component, OnInit } from '@angular/core';
import { ChatService } from 'src/app/services/chat-gpt/chat.service';
import { UserService } from 'src/app/services/user/user.service';

@Component({
  selector: 'app-sidebarRight',
  templateUrl: './sidebarRight.component.html',
  styleUrls: ['./sidebarRight.component.css']
})
export class SidebarRightComponent implements OnInit {
  userImage!: string;

  constructor(private service : UserService, private chatService: ChatService) { }

  ngOnInit() {
    this.getUserImage();
  }
  getUserImage(): void {
    this.service.getUserImage().subscribe({
      next: (response: Blob) => {
        this.userImage = URL.createObjectURL(response);
      },
      error: (error) => {
        console.log(error);
      },
    });
  }

  messages: any[] = [];
  userInput: string = '';


  sendMessage() {
    if (this.userInput.trim() === '') return;
    this.messages.push({ text: this.userInput, sender: 'user' });
    this.chatService.sendMessage(this.userInput).subscribe(response => {
      this.messages.push({ text: response.result.fulfillment.speech, sender: 'bot' });
    });
    this.userInput = '';
  }

}
