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
            import('./features/catalogue/catalogue')
                .then(m => m.Catalogue)
    },
    {
        path: '**',
        redirectTo: 'catalogue'
    }
];
