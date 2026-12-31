import { Component, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-model-selection',
  styleUrl: './model-selection.css',
  templateUrl: './model-selection.html',
})
export class ModelSelection {
  closed = output();
}
