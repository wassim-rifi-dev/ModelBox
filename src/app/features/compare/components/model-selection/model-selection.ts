import { Component, computed, inject, output, signal } from '@angular/core';
import { DataService } from '../../../../shared/data/data.service';
import { ModelService } from '../../../../core/services/model.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { DecimalPipe } from '@angular/common';
import { Model } from '../../../../core/models/model.interface';

@Component({
  imports: [DecimalPipe],
  selector: 'app-model-selection',
  styleUrl: './model-selection.css',
  templateUrl: './model-selection.html',
})
export class ModelSelection {
  dataService = inject(DataService)
  modelService = inject(ModelService)
  closed = output();

  models = toSignal(this.modelService.getModels(), {
      initialValue: []
  });

  searchQuery = signal('');

  unselectedModel = computed(() => {
      const query = this.searchQuery().toLowerCase().trim();

      return this.models().filter(model =>
          !this.dataService.isSelected(model) &&
          (model.name.toLowerCase().includes(query) ||
              model.provider.toLowerCase().includes(query))
      );
  });

  addToSelectedModel(model: Model): void {
    if (this.dataService.selectedModal().length >= 3) return;

    this.dataService.toggleComparison(model);

    if (this.dataService.selectedModal().length === 3) {
        this.closed.emit();
    }
  }
}
