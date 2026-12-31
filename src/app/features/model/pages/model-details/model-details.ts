import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-model-details',
  styleUrl: './model-details.css',
  templateUrl: './model-details.html',
})
export class ModelDetails {
  private route = inject(ActivatedRoute);

  id = this.route.snapshot.paramMap.get('id');
}
