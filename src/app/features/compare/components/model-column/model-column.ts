import { booleanAttribute, Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-model-column',
  styleUrl: './model-column.css',
  templateUrl: './model-column.html',
})
export class ModelColumn {
  slot = input.required<number>();
  provider = input.required<string>();
  name = input.required<string>();
  type = input.required<string>();
  releaseDate = input.required<string>();
  context = input.required<number>();
  inputPrice = input.required<number>();
  outputPrice = input.required<number>();

  bestContext = input(false, { transform: booleanAttribute });
  bestInput = input(false, { transform: booleanAttribute });
  bestOutput = input(false, { transform: booleanAttribute });
}
