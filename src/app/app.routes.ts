import { Routes } from '@angular/router';

export const routes: Routes = [
      
      { path:'', loadChildren: () => import('./layout/panel.routes').then(m => m.panelRoutes) },    
      { path: '**', redirectTo: '' },
];
