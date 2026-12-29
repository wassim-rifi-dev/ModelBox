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
  selectedModels = signal<Model[]>([]);

  providers = this.modelService.getModels().map(
    m => m.provider
  )

  searchQuery = signal<string>('');
  selectedProvider = signal('All');
  typeSearch = signal('All');

  filteredModels = computed(() => {
    const query = this.searchQuery().toLowerCase().trim();
    const provider = this.selectedProvider();
    const type = this.typeSearch();

    return this.models.filter(model => {
      const matchesSearch = model.name.toLowerCase().includes(query) || model.provider.toLowerCase().includes(query);

      const matchesProvider = provider === 'All' || model.provider === provider;

      const matchesType = type == 'All' || model.type === type;

      return matchesSearch && matchesProvider && matchesType;
    })
  })

  toggleComparison(model: Model): void {
    this.selectedModels.update(models => {
      const exists = models.some(m => m.name === model.name);

      if (exists) {
        return models.filter(m => m.name !== model.name);
      }

      if (models.length >= 3) {
        return models;
      }

      return [...models, model];
    });
  }

  isSelected(model: Model): boolean {
    return this.selectedModels().some(
      m => m.name === model.name
    );
  }

  isComparisonFull(): boolean {
    return this.selectedModels.length >= 3;
  }
}
