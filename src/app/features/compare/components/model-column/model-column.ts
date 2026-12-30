import { booleanAttribute, Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-model-column',
  styleUrl: './model-column.css',
  templateUrl: './model-column.html',
})
export class ModelColumn {
  readonly slot = input.required<string>();
  readonly provider = input.required<string>();
  readonly name = input.required<string>();
  readonly type = input.required<string>();
  readonly releaseDate = input.required<string>();
  readonly context = input.required<string>();
  readonly inputPrice = input.required<string>();
  readonly outputPrice = input.required<string>();
  readonly mmlu = input.required<string>();

  readonly bestContext = input(false, { transform: booleanAttribute });
  readonly bestInput = input(false, { transform: booleanAttribute });
  readonly bestOutput = input(false, { transform: booleanAttribute });
}
