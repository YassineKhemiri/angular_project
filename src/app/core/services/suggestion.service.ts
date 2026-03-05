import { Injectable } from '@angular/core';
import { Suggestion } from '../../models/suggestion';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class SuggestionService {

  constructor(private http: HttpClient) { }
  suggestionUrl = 'http://localhost:3000/suggestions';

  suggestionList: Suggestion[] = [

{
id: 1,
title: 'Organiser une journée team building',
description: 'Suggestion pour organiser une journée...',
category: 'Événements',
date: new Date('2025-01-20'),
status: 'acceptee',
nbLikes: 10
},

{
id: 2,
title: 'Améliorer le système de réservation',
description: 'Proposition pour améliorer...',
category: 'Technologie',
date: new Date('2025-01-15'),
status: 'refusee',
nbLikes: 0
}

];

// getSuggestionsList(): Suggestion[] {
//   return this.suggestionList;
// }

getSuggestionsList(){
return this.http.get<Suggestion[]>(this.suggestionUrl);
}

getSuggestionById(id:number){
return this.http.get<Suggestion>(`${this.suggestionUrl}/${id}`);
}

deleteSuggestion(id:number){
return this.http.delete(`${this.suggestionUrl}/${id}`);
}

addSuggestion(s:Suggestion){
return this.http.post(this.suggestionUrl,s);
}

updateSuggestion(id:number,s:Suggestion){
return this.http.put(`${this.suggestionUrl}/${id}`,s);
}

}
