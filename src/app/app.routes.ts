import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'inicio',
    pathMatch: 'full',
  },
  {
    path: 'inicio',
    loadComponent: () => import('./pages/inicio/inicio.component').then(m => m.InicioComponent),
  },
  {
    path: 'gestion',
    loadComponent: () => import('./pages/gestion/gestion.component').then(m => m.GestionComponent),
  },
  {
    path: 'configuraciones',
    loadComponent: () => import('./pages/configuraciones/configuraciones.component').then(m => m.ConfiguracionesComponent),
  },
];
