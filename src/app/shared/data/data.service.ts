import { Injectable, effect, signal } from '@angular/core';
import { Model } from '../../core/models/model.interface';

const STORAGE_KEY = 'selectedModels';
const MAX_SELECTED = 3;

@Injectable({
    providedIn: 'root'
})
export class DataService {
    // Panne simulée par le bouton "API: OK / ERR" du header
    apiError = signal(false);

    selectedModal = signal<Model[]>(
        JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    );

    constructor() {
        effect(() => {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(this.selectedModal()));
        });
    }

    toggleComparison(model: Model): void {
        this.selectedModal.update(models => {
            if (models.some(m => m.id === model.id)) {
                return models.filter(m => m.id !== model.id);
            }
            return models.length >= MAX_SELECTED ? models : [...models, model];
        });
    }

    isSelected(model: Model): boolean {
        return this.selectedModal().some(m => m.id === model.id);
    }

    isComparisonFull(): boolean {
        return this.selectedModal().length >= MAX_SELECTED;
    }

    supprimeSelectedModal(model: Model): void {
        this.selectedModal.update(
            models => models.filter(m => m.id !== model.id)
        );
    }

    clearSelectedModal(): void {
        this.selectedModal.set([]);
    }
}
