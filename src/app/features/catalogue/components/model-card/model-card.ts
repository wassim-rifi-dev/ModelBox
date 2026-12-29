import { Component, Input } from '@angular/core';
import { Model } from '../../../../core/models/model.interface';

@Component({
  imports: [],
  selector: 'app-model-card',
  styleUrl: './model-card.css',
  templateUrl: './model-card.html',
})
export class ModelCard {
  @Input({required: true}) model!: Model;
}
