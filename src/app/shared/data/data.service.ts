import { Injectable, Service, signal } from '@angular/core';
import { Model } from '../../core/models/model.interface';

@Injectable({
    providedIn: 'root'
})
export class DataService {
    selectedModal = signal<Model[]>([])
}