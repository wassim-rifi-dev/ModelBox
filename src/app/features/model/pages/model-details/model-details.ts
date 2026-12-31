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

  isSelected = computed(() => {
    const model = this.model();
    return !!model && this.dataService.isSelected(model);
  });

  isDisabled = computed(() =>
    !this.isSelected() && this.dataService.isComparisonFull()
  );

  toggleComparison(): void {
    const model = this.model();
    if (model) {
      this.dataService.toggleComparison(model);
    }
  }
}
