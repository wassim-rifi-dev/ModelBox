import { DecimalPipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { Model } from '../../../../core/models/model.interface';
import { RouterLink } from '@angular/router';

@Component({
  imports: [DecimalPipe, RouterLink],
  selector: 'app-model-card',
  styleUrl: './model-card.css',
  templateUrl: './model-card.html',
})
export class ModelCard {
  model = input.required<Model>();
  isSelected = input(false);
  comparisonFull = input(false);

  modelSelected = output<Model>();

  index = input.required<number>();

  selectModel(): void {
    this.modelSelected.emit(this.model());
  }
  
}
