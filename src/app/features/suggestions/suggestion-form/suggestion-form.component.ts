import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Suggestion } from '../../../models/suggestion';
import { SuggestionService } from '../../../core/services/suggestion.service';

@Component({
  selector: 'app-suggestion-form',
  templateUrl: './suggestion-form.component.html',
  styleUrl: './suggestion-form.component.css'
})
export class SuggestionFormComponent {

  suggestionForm!: FormGroup;

  id!: number;


  categories: string[] = [
    'Infrastructure et bâtiments',
    'Technologie et services numériques',
    'Restauration et cafétéria',
    'Hygiène et environnement',
    'Transport et mobilité',
    'Activités et événements',
    'Sécurité',
    'Communication interne',
    'Accessibilité',
    'Autre'
  ];

  constructor(private fb: FormBuilder, private router: Router, private service: SuggestionService, private ar: ActivatedRoute) { }


  ngOnInit() {
    this.suggestionForm = this.fb.group({
      title: ['', [
        Validators.required,
        Validators.minLength(5),
        Validators.pattern('^[A-Z][a-zA-Z]*$')
      ]],
      description: ['', [
        Validators.required,
        Validators.minLength(30)
      ]],
      category: ['', Validators.required],
      date: [{ value: new Date(), disabled: true }],
      status: [{ value: 'en_attente', disabled: true }]
    });

    this.id = this.ar.snapshot.params['id'];

    if (this.id) {

      this.service.getSuggestionById(this.id).subscribe(data => {

        this.suggestionForm.patchValue(data);

      });
    }
  }

  onSubmit() {
    if (this.id) {

      this.service.updateSuggestion(this.id, this.suggestionForm.getRawValue())
        .subscribe(() => {
          this.router.navigate(['/suggestions']);
        });

    }
  }

}

