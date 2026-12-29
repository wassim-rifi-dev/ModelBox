import { Injectable } from '@angular/core';
import { Model } from '../models/model.interface';

@Injectable({
    providedIn: 'root'
})
export class ModelService {
    models: Model[] = [
        {
            id: '1',
            name: 'Claude Opus 5.6',
            provider: 'Anthropic',
            type: 'Multimodal',
            contextWindow: 1000000,
            inputPrice: 4,
            outputPrice: 20,
            releasedAt: '2026-12-21',
            status: 'available',
            openWeights: false,
            description: "Modèle haut de gamme d'Anthropic, conçu pour le code et les tâches d'agent de longue durée."
        }
    ];

    getModels(): Model[] {
        return this.models;
    }
}
