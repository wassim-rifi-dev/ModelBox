import { Injectable, effect, signal } from '@angular/core';
import { Model } from '../../core/models/model.interface';

const STORAGE_KEY = 'selectedModels';

@Injectable({
    providedIn: 'root'
})
export class DataService {
    selectedModal = signal<Model[]>(
        JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    );

    constructor() {
        effect(() => {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(this.selectedModal()));
        });
    }

    supprimeSelectedModal(model: Model) {
        this.selectedModal.update(
            selectedModal => selectedModal.filter(m => m != model)
        );
    }
}