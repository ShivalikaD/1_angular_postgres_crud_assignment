import { Routes } from '@angular/router';
import { ObjectList } from './object-list/object-list';
import { ObjectForm } from './object-form/object-form';
import { ObjectView } from './object-view/object-view';

export const routes: Routes = [
    { path: '', component: ObjectList },
    { path: 'object-form', component: ObjectForm },
    { path: 'object-form/:id', component: ObjectForm },
    { path: 'object-view/:id', component: ObjectView },
    { path: '**', redirectTo: '' }
];