import { DecimalPipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Model } from '../../../../core/models/model.interface';

@Component({
  imports: [DecimalPipe],
  selector: 'app-model-card',
  styleUrl: './model-card.css',
  templateUrl: './model-card.html',
})
export class ModelCard {
  @Input({required: true}) model!: Model;
  @Input() isSelected = false;
  @Input() comparisonFull = false;

  @Output() modelSelected = new EventEmitter<Model>();

  selectModel(): void {
    this.modelSelected.emit(this.model);
  }
  
}
