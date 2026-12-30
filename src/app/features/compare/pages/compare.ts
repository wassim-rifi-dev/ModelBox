import { Component, computed, inject } from '@angular/core';
import { ModelColumn } from '../components/model-column/model-column';
import { DataService } from '../../../shared/data/data.service';
import { ModelColumnEmpty } from '../components/model-column-empty/model-column-empty';

@Component({
  imports: [ModelColumn, ModelColumnEmpty],
  selector: 'app-compare',
  styleUrl: './compare.css',
  templateUrl: './compare.html',
})
export class Compare {
  private dataService = inject(DataService);

  selectedModels = this.dataService.selectedModal;

  bestContext = computed(() => Math.max(...this.selectedModels().map(m => m.contextWindow)));
  bestInput = computed(() => Math.min(...this.selectedModels().map(m => m.inputPrice)));
  bestOutput = computed(() => Math.min(...this.selectedModels().map(m => m.outputPrice)));

  emptySelectedModel() {
    this.dataService.selectedModal.set([]);
  }
}
