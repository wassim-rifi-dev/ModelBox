import { booleanAttribute, Component, inject, input } from '@angular/core';
import { DataService } from '../../../../shared/data/data.service';
import { Model } from '../../../../core/models/model.interface';

@Component({
  imports: [],
  selector: 'app-model-column',
  styleUrl: './model-column.css',
  templateUrl: './model-column.html',
})
export class ModelColumn {
  protected dataService = inject(DataService);

  model = input.required<Model>()

  slot = input.required<number>();

  bestContext = input(false, { transform: booleanAttribute });
  bestInput = input(false, { transform: booleanAttribute });
  bestOutput = input(false, { transform: booleanAttribute });
}
