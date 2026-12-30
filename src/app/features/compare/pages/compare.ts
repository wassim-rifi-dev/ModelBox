import { Component, inject } from '@angular/core';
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
}
