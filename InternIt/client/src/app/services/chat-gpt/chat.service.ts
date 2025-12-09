// dialogflow.service.ts

import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ChatService {
  private baseUrl = 'https://api.dialogflow.com/v1/query?v=20150910'; // URL de l'API Dialogflow
  private accessToken = 'AIzaSyDvGXcSIdal6tk4XCKWVfyk-wirhQfzzaU'; // Remplacez par votre jeton d'accès Dialogflow

  constructor(private http: HttpClient) { }

  sendMessage(message: string): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.accessToken}`
    });

    const data = {
      query: message,
      lang: 'fr', // Langue de la requête (facultatif, changez selon vos besoins)
      sessionId: '12345' // ID de session (peut être n'importe quoi de votre choix)
    };

    return this.http.post<any>(this.baseUrl, data, { headers });
  }
}
