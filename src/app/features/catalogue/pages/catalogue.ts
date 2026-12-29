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

  providers = this.modelService.getModels().map(
    m => m.provider
  )

  searchQuery = signal<string>('');
  selectedProvider = signal('All');

  filteredModels = computed(() => {
    const query = this.searchQuery().toLowerCase().trim();
    const provider = this.selectedProvider();

    return this.models.filter(model => {
      const matchesSearch = model.name.toLowerCase().includes(query) || model.provider.toLowerCase().includes(query);

      const matchesProvider = provider === 'All' || model.provider === provider;

      return matchesSearch && matchesProvider;
    })
  })
}
