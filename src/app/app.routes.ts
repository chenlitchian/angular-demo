import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: 'home',
    loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'users',
    loadComponent: () => import('./features/users/user-list.component').then(m => m.UserListComponent)
  },
  {
    path: 'contact',
    loadComponent: () => import('./features/contact/contact-form.component').then(m => m.ContactFormComponent)
  },
  {
    path: 'signals-demo',
    loadComponent: () => import('./features/signals-demo/signals-demo.component').then(m => m.SignalsDemoComponent)
  },
  {
    path: 'forms-demo',
    loadComponent: () => import('./features/forms-demo/forms-demo.component').then(m => m.FormsDemoComponent)
  },
  {
    path: 'api-demo',
    loadComponent: () => import('./features/api-demo/api-demo.component').then(m => m.ApiDemoComponent)
  },
  {
    path: 'alert-demo',
    loadComponent: () => import('./features/alert-demo/alert-demo.component').then(m => m.AlertDemoComponent)
  },
  {
    path: 'map-demo',
    loadComponent: () => import('./features/map-demo/map-demo.component').then(m => m.MapDemoComponent)
  },
  {
    path: 'storage-demo',
    loadComponent: () => import('./features/storage-demo/storage-demo.component').then(c => c.StorageDemoComponent)
  },
  {
    path: 'sse-demo',
    loadComponent: () => import('./features/sse-demo/sse-demo.component').then(c => c.SseDemoComponent)
  },
  {
    path: 'apex-demo',
    loadComponent: () => import('./features/apex-demo/apex-demo.component').then(m => m.ApexDemoComponent)
  },
  {
    path: 'file-demo',
    loadComponent: () => import('./features/file-demo/file-demo.component').then(m => m.FileDemoComponent),
    title: 'Frontend File Upload Demo'
  },
  {
    path: 'payment-demo',
    loadComponent: () => import('./features/payment-demo/payment-demo.component').then(m => m.PaymentDemoComponent)
  },
  {
    path: 'auth-demo',
    loadComponent: () => import('./features/auth-demo/auth-demo.component').then(m => m.AuthDemoComponent)
  },
  {
    path: 'i18n-demo',
    loadComponent: () => import('./features/i18n-demo/i18n-demo.component').then(m => m.I18nDemoComponent),
    title: 'i18n Demo — @angular/localize'
  },
  { path: '**', redirectTo: 'home' } // Fallback generic route
];
