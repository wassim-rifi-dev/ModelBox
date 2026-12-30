import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ModelCard } from '../components/model-card/model-card';
import { Model } from '../../../core/models/model.interface';
import { ModelService } from '../../../core/services/model.service';
import { DataService } from '../../../shared/data/data.service';

@Component({
  imports: [ModelCard],
  selector: 'app-catalogue',
  styleUrl: './catalogue.css',
  templateUrl: './catalogue.html',
})
export class Catalogue {
  private modelService = inject(ModelService);
  private dataService = inject(DataService);

  models = toSignal(this.modelService.getModels(), { initialValue: [] as Model[] });
  selectedModels = signal<Model[]>([]);

  providers = computed(() => [...new Set(this.models().map(m => m.provider))]);

  searchQuery = signal('');
  selectedProvider = signal('All');
  typeSearch = signal('All');

  filteredModels = computed(() => {
    const query = this.searchQuery().toLowerCase().trim();
    const provider = this.selectedProvider();
    const type = this.typeSearch();

    return this.models().filter(model => {
      const matchesSearch =
        model.name.toLowerCase().includes(query) ||
        model.provider.toLowerCase().includes(query);
      const matchesProvider = provider === 'All' || model.provider === provider;
      const matchesType = type === 'All' || model.type === type;

      return matchesSearch && matchesProvider && matchesType;
    });
  });

  toggleComparison(model: Model): void {
    this.selectedModels.update(models => {
      if (models.some(m => m.name === model.name)) {
        return models.filter(m => m.name !== model.name);
      }
      return models.length >= 3 ? models : [...models, model];
    });

    this.sendData();
  }

  isSelected(model: Model): boolean {
    return this.selectedModels().some(m => m.name === model.name);
  }

  isComparisonFull(): boolean {
    return this.selectedModels().length >= 3;
  }

  sendData() {
    this.dataService.selectedModal.set(this.selectedModels());
  }
}