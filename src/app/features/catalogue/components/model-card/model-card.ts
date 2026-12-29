import { Component, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-model-card',
  styleUrl: './model-card.css',
  templateUrl: './model-card.html',
})
export class ModelCard {
  @Input() model: any;
}
