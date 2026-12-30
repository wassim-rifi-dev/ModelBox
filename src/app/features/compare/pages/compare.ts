import { Component, inject } from '@angular/core';
import { ModelColumn } from '../components/model-column/model-column';
import { DataService } from '../../../shared/data/data.service';
import { Model } from '../../../core/models/model.interface';
import { ModelColumnEmpty } from '../components/model-column-empty/model-column-empty';

@Component({
  imports: [ModelColumn, ModelColumnEmpty],
  selector: 'app-compare',
  styleUrl: './compare.css',
  templateUrl: './compare.html',
})
export class Compare {
  private dataService = inject(DataService);

  selectedModels: Model[] = this.dataService.selectedModal();

  emptySlots: number[] = [1, 2, 3].slice(this.selectedModels.length);
}
