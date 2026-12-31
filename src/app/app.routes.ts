import { Routes } from '@angular/router';
import { ModelDetails } from './features/model/pages/model-details/model-details';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'catalogue',
        pathMatch: 'full'
    },
    {
        path: 'catalogue',
        loadComponent: () =>
            import('./features/catalogue/pages/catalogue')
                .then(m => m.Catalogue)
    },
    {
        path: 'compare',
        loadComponent: () => 
            import('./features/compare/pages/compare')
                .then(m => m.Compare)
    },
    {
        path: 'model/:id',
        component: ModelDetails
    },
    {
        path: '**',
        redirectTo: 'catalogue'
    }
];
