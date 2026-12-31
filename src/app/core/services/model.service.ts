import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Model } from '../models/model.interface';

@Injectable({
    providedIn: 'root'
})
export class ModelService {
    private readonly apiUrl = 'http://localhost:3000/models';
    private http = inject(HttpClient)

    getModels(): Observable<Model[]> {
        return this.http.get<Model[]>(this.apiUrl);
    }

    getModelById(id: number): Observable<Model> {
        return this.http.get<Model>(`${this.apiUrl}/${id}`);
    }
}