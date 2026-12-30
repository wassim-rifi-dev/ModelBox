import { Injectable } from '@angular/core';
import { Model } from '../models/model.interface';

@Injectable({
    providedIn: 'root'
})
export class ModelService {
    models: Model[] = []

    getModels(): Model[] {
        return this.models;
    }
}
