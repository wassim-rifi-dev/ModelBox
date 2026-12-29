import { Component, computed, inject, model, signal } from '@angular/core';
import { ModelCard } from '../components/model-card/model-card';
import { Model } from '../../../core/models/model.interface';
import { ModelService } from '../../../core/services/model.service';

@Component({
  imports: [ModelCard],
  selector: 'app-catalogue',
  styleUrl: './catalogue.css',
  templateUrl: './catalogue.html',
})
export class Catalogue {
  private modelService = inject(ModelService);

  models: Model[] = this.modelService.getModels();

  searchQuery = signal<string>('');

  filteredModels = computed(() => {
    const query = this.searchQuery().toLowerCase().trim();

    return this.models.filter(model =>
      model.name.toLowerCase().trim().includes(query) ||
      model.provider.toLowerCase().trim().includes(query)
    )
  })
}
