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
  { path: '**', redirectTo: 'home' } // Fallback generic route
];
