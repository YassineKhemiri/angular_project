import { Component } from '@angular/core';
import { Suggestion } from '../../../models/suggestion';
import { SuggestionService } from '../../../core/services/suggestion.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-list-suggestion',
  templateUrl: './list-suggestion.component.html',
  styleUrl: './list-suggestion.component.css'
})
export class ListSuggestionComponent {
  searchText: string = '';
  favorites: Suggestion[] = [];

  suggestions: Suggestion[] = []

  // constructor(private suggestionService: SuggestionService) {}
  constructor(private suggestionService: SuggestionService, private r: Router) { }
  ngOnInit() {
    //this.suggestions = this.suggestionService.getSuggestions();

    //this.suggestions = this.suggestionService.getSuggestionsList();
    this.suggestionService.getSuggestionsList().subscribe(data => {
      this.suggestions = data;
    });
  }

  deleteSuggestion(id:number){

this.suggestionService.deleteSuggestion(id).subscribe(()=>{
this.r.navigate(['/suggestions']);
});

}

  likeSuggestion(s: Suggestion) {
    s.nbLikes++;
  }

  addToFavorites(s: Suggestion) {
    if (!this.favorites.includes(s)) {
      this.favorites.push(s);
    }
  }


  filteredSuggestions() {
    return this.suggestions.filter(s =>
      s.title.toLowerCase().includes(this.searchText.toLowerCase()) ||
      s.category.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }
}
