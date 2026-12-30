import { Component } from '@angular/core';
import { ModelColumn } from '../components/model-column/model-column';

@Component({
  imports: [ModelColumn],
  selector: 'app-compare',
  styleUrl: './compare.css',
  templateUrl: './compare.html',
})
export class Compare {}
