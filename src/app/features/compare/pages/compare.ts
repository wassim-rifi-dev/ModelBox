import { Component, computed, inject, signal } from '@angular/core';
import { ModelColumn } from '../components/model-column/model-column';
import { DataService } from '../../../shared/data/data.service';
import { ModelColumnEmpty } from '../components/model-column-empty/model-column-empty';
import { injectModelsApi } from '../../../core/services/models-api';
import { ModelSelection } from '../components/model-selection/model-selection';
import { ApiErrorBanner } from '../../../shared/components/api-error-banner/api-error-banner';

@Component({
  imports: [ModelColumn, ModelColumnEmpty, ApiErrorBanner, ModelSelection],
  selector: 'app-compare',
  styleUrl: './compare.css',
  templateUrl: './compare.html',
})
export class Compare {
  private dataService = inject(DataService);

  protected api = injectModelsApi();

  selectedModels = this.dataService.selectedModal;

  protected selectionOpen = signal(false);

  bestContext = computed(() => Math.max(...this.selectedModels().map(m => m.contextWindow)));
  bestInput = computed(() => Math.min(...this.selectedModels().map(m => m.inputPrice)));
  bestOutput = computed(() => Math.min(...this.selectedModels().map(m => m.outputPrice)));

  emptySelectedModel() {
    this.dataService.clearSelectedModal();
  }
}
