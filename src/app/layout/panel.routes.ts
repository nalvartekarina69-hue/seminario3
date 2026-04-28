import { Routes } from '@angular/router';

export const panelRoutes: Routes = [
   {
        path: '',
        loadComponent: () => import('./panel/panel').then(m => m.Panel),
        children: [
          { path: 'files', loadComponent: () => import('../featured/content/content').then(m => m.Content) },
          { path: 'shared', loadComponent: () => import('../featured/shared/shared').then(m => m.Shared) },
          { path: 'favorites', loadComponent: () => import('../featured/favorites/favorites').then(m => m.Favorites) },
          { path: 'calendar', loadComponent: () => import('../featured/calendar/calendar').then(m => m.Calendar) },
          { path: 'contact', loadComponent: () => import('../featured/contact/contact').then(m => m.Contact) },
          { path: 'recent', loadComponent: () => import('../featured/recent/recent').then(m => m.Recent) },
          { path: 'tags', loadComponent: () => import('../featured/tags/tags').then(m => m.Tags) },
          { path: '', redirectTo: 'files', pathMatch: 'full' },
        ],
      },
];
