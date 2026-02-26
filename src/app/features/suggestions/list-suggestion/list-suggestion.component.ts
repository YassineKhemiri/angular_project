import { Component } from '@angular/core';
import { Suggestion } from '../../../models/suggestion';
import { SuggestionService } from '../suggestion.service';

@Component({
  selector: 'app-list-suggestion',
  templateUrl: './list-suggestion.component.html',
  styleUrl: './list-suggestion.component.css'
})
export class ListSuggestionComponent {
  searchText: string = '';
  favorites: Suggestion[] = [];

  suggestions: Suggestion [] = []

constructor(private suggestionService: SuggestionService) {}

ngOnInit() {
  this.suggestions = this.suggestionService.getSuggestions();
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
