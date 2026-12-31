import { Component, computed, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ModelService } from '../../../../core/services/model.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { DataService } from '../../../../shared/data/data.service';

@Component({
  imports: [RouterLink, DecimalPipe],
  selector: 'app-model-details',
  styleUrl: './model-details.css',
  templateUrl: './model-details.html',
})
export class ModelDetails {
  private modelService = inject(ModelService);
  private dataService = inject(DataService);
  private route = inject(ActivatedRoute);

  id = this.route.snapshot.paramMap.get('id');

  model = toSignal(
    this.modelService.getModelById(Number(this.id))
  );

  isSelected = computed(() =>
    this.dataService.selectedModal().some(m => m.id === this.model()?.id)
  );

  isDisabled = computed(() =>
    !this.isSelected() && this.dataService.selectedModal().length >= 3
  );

  ratio = computed(() => {
    const model = this.model();
    if (!model?.inputPrice) {
      return '—';
    }
    const ratio = model.outputPrice / model.inputPrice;
    return `1:${Number.isInteger(ratio) ? ratio : ratio.toFixed(1)}`;
  });

  // Estimation : 1 token ≈ 0,75 mot
  words = computed(() => Math.round((this.model()?.contextWindow ?? 0) * 0.75));

  toggleComparison(): void {
    const model = this.model();
    if (!model || this.isDisabled()) {
      return;
    }
    this.dataService.selectedModal.update(models =>
      this.isSelected()
        ? models.filter(m => m.id !== model.id)
        : [...models, model]
    );
  }
}
