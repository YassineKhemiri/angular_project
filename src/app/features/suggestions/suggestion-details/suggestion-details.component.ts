import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Suggestion } from '../../../models/suggestion';
import { SuggestionService } from '../../../core/services/suggestion.service';

@Component({
  selector: 'app-suggestion-details',
  templateUrl: './suggestion-details.component.html',
  styleUrl: './suggestion-details.component.css'
})
export class SuggestionDetailsComponent {

  suggestion !: Suggestion;

  // suggestions: Suggestion[] = [
  //   {
  //     id: 1,
  //     title: 'Organiser une journée team building',
  //     description: 'Suggestion pour organiser une journée de team building pour renforcer les  liens entre les membres de l\'équipe',
  //     category: 'Événements',
  //     date: new Date('2025-01-20'),
  //     status: 'acceptee',
  //     nbLikes: 10
  //   },
  //   {
  //     id: 2,
  //     title: 'Améliorer le système de réservation',
  //     description: 'Proposition pour améliorer la gestion des réservations en ligne avec un système de confirmation automatique.',
  //     category: 'Technologie',
  //     date: new Date('2025-01-15'),
  //     status: 'refusee',
  //     nbLikes: 0
  //   },
  //   {
  //     id: 3,
  //     title: 'Créer un système de récompenses',
  //     description: 'Mise en place d\'un programme de récompenses pour motiver les employés et reconnaître leurs efforts.',
  //     category: 'Ressources Humaines',
  //     date: new Date('2025-01-25'),
  //     status: 'refusee',
  //     nbLikes: 0
  //   },
  //   {
  //     id: 4,
  //     title: 'Moderniser l\'interface utilisateur',
  //     description: 'Refonte complète de l\'interface utilisateur pour une meilleure expérience utilisateur.',
  //     category: 'Technologie',
  //     date: new Date('2025-01-30'),
  //     status: 'en_attente',
  //     nbLikes: 0
  //   },
  // ];

  constructor(private ar: ActivatedRoute, private r: Router, private service: SuggestionService) { }

  ngOnInit() {
    // const id = Number(this.ar.snapshot.params['id']);

    // this.suggestion = this.suggestions.find(s => s.id === id)!;

    // const id = Number(this.ar.snapshot.params['id']);

    // const list = this.service.getSuggestionsList();

    // this.suggestion = list.find(s => s.id === id)!;

    const id = Number(this.ar.snapshot.params['id']);

    this.service.getSuggestionById(id).subscribe(data => {
      this.suggestion = data;
    });
  }

  goBack() {
    this.r.navigate(['/suggestions']);
  }
}
