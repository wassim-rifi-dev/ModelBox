import { Routes } from '@angular/router';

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
        path: '**',
        redirectTo: 'catalogue'
    }
];
