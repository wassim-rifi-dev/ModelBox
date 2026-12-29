import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Model } from '../../../../core/models/model.interface';

@Component({
  imports: [],
  selector: 'app-model-card',
  styleUrl: './model-card.css',
  templateUrl: './model-card.html',
})
export class ModelCard {
  @Input({required: true}) model!: Model;

  @Output() modelSelected = new EventEmitter<Model>();

  selectModel(): void {
    this.modelSelected.emit(this.model);
  }
}
