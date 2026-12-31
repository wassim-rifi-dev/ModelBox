import { Routes } from '@angular/router';
import { ModelDetails } from './features/model/pages/model-details/model-details';
import { NotFound } from './features/notFound/pages/not-found/not-found';
import { Compare } from './features/compare/pages/compare';
import { Catalogue } from './features/catalogue/pages/catalogue';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'catalogue',
        pathMatch: 'full'
    },
    {
        path: 'catalogue',
        component: Catalogue
    },
    {
        path: 'compare',
        component: Compare
    },
    {
        path: 'model/:id',
        component: ModelDetails
    },
    {
        path: '404',
        component: NotFound
    },
    {
        path: '**',
        component: NotFound
    }
];
