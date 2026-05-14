import { Routes } from '@angular/router';
import { authGuard } from './auth.guard';

export const routes: Routes = [
  { 
    path: 'login', 
    loadComponent: () => import('./login/login.component').then(m => m.LoginComponent) 
  },
  { 
    path: 'admin', 
    canActivate: [authGuard],
    loadComponent: () => import('./layout/admin-layout.component').then(m => m.AdminLayoutComponent),
    children: [
      { 
        path: 'dashboard', 
        loadComponent: () => import('./dashboard/dashboard.component').then(m => m.DashboardComponent) 
      },
      { 
        path: 'posts', 
        loadComponent: () => import('./blog/post-list.component').then(m => m.PostListComponent) 
      },
      { 
        path: 'posts/new', 
        loadComponent: () => import('./blog/post-form.component').then(m => m.PostFormComponent) 
      },
      { 
        path: 'posts/edit/:id', 
        loadComponent: () => import('./blog/post-form.component').then(m => m.PostFormComponent) 
      },
      { 
        path: 'services', 
        loadComponent: () => import('./services-management/service-list.component').then(m => m.ServiceListComponent) 
      },
      { 
        path: 'services/new', 
        loadComponent: () => import('./services-management/service-form.component').then(m => m.ServiceFormComponent) 
      },
      { 
        path: 'services/edit/:id', 
        loadComponent: () => import('./services-management/service-form.component').then(m => m.ServiceFormComponent) 
      },
      { 
        path: 'settings', 
        loadComponent: () => import('./settings/settings.component').then(m => m.SettingsComponent) 
      },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },
  { path: '', redirectTo: 'admin', pathMatch: 'full' },
  { path: '**', redirectTo: 'login' }
];
