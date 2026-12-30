import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Model } from '../models/model.interface';

@Injectable({
    providedIn: 'root'
})
export class ModelService {
    private apiUrl = 'http://localhost:3000/models';

    constructor(private http: HttpClient) {}

    getModels(): Observable<Model[]> {
        return this.http.get<Model[]>(this.apiUrl);
    }
}