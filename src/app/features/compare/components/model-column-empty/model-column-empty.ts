import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-model-column-empty',
  styleUrl: './model-column-empty.css',
  templateUrl: './model-column-empty.html',
})
export class ModelColumnEmpty {
  slot = input.required();
}
