import { Component, computed, inject, signal } from '@angular/core';
import { ModelCard } from '../components/model-card/model-card';
import { Model } from '../../../core/models/model.interface';
import { injectModelsApi } from '../../../core/services/models-api';
import { ApiErrorBanner } from '../../../shared/components/api-error-banner/api-error-banner';
import { DataService } from '../../../shared/data/data.service';
import { RouterLink } from '@angular/router';

@Component({
  imports: [ModelCard, ApiErrorBanner, RouterLink],
  selector: 'app-catalogue',
  styleUrl: './catalogue.css',
  templateUrl: './catalogue.html',
})
export class Catalogue {
  protected dataService = inject(DataService);

  protected api = injectModelsApi();
  models = this.api.models;

  selectedModels = this.dataService.selectedModal;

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
}