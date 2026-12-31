import { computed, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { HttpErrorResponse } from '@angular/common/http';
import { Model } from '../models/model.interface';
import { ModelService } from './model.service';
import { DataService } from '../../shared/data/data.service';

// Requête /models et état d'erreur, communs au catalogue et au comparateur
export function injectModelsApi() {
  const modelService = inject(ModelService);
  const dataService = inject(DataService);
  const resource = rxResource({ stream: () => modelService.getModels() });

  return {
    url: modelService.apiUrl,
    // value() lance une exception quand la requête a échoué, d'où hasValue()
    models: computed<Model[]>(() => (resource.hasValue() ? resource.value() : [])),
    isLoading: resource.isLoading,
    hasError: computed(() => dataService.apiError() || !!resource.error()),
    // status vaut 0 quand le serveur est injoignable : on affiche 503
    errorStatus: computed(
      () => (resource.error() as HttpErrorResponse | undefined)?.status || 503
    ),
    restore(): void {
      dataService.apiError.set(false);
      if (resource.error()) {
        resource.reload();
      }
    },
  };
}
