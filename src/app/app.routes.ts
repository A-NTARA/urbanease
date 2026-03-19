import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./tabs/tabs.routes').then((m) => m.routes),
  },
  {
    path: 'log-in',
    loadComponent: () => import('./log-in/log-in.page').then( m => m.LogInPage)
  },
  {
    path: 'profile',
    loadComponent: () => import('./profile/profile.page').then( m => m.ProfilePage)
  },
  {
    path: 'service-list/:category',
    loadComponent: () => import('./service-list/service-list.page').then( m => m.ServiceListPage)
  },
  {
    path: 'book/:service',
    loadComponent: () => import('./book/book.page').then( m => m.BookPage)
  },
  {
    path: 'provider',
    loadComponent: () => import('./provider/provider.page').then( m => m.ProviderPage)
  },
  {
    path: 'checkout',
    loadComponent: () => import('./checkout/checkout.page').then( m => m.CheckoutPage)
  },
];
