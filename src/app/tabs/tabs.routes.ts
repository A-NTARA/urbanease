import { Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

export const routes: Routes = [

  {
    path: 'log-in',
    loadComponent: () =>
      import('../log-in/log-in.page').then(m => m.LogInPage)
  },
  {
    path: 'service-list/:category',
    loadComponent: () => import('../service-list/service-list.page').then( m => m.ServiceListPage)
  },
  {
    path: 'book/:service',
    loadComponent: () => import('../book/book.page').then( m => m.BookPage)
  },
  {
    path: 'provider',
    loadComponent: () => import('../provider/provider.page').then( m => m.ProviderPage)
  },
  {
    path: 'checkout/:name',
    loadComponent: () => import('../checkout/checkout.page').then( m => m.CheckoutPage)
  },
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      {
        path: 'tab1',
        loadComponent: () =>
          import('../tab1/tab1.page').then(m => m.Tab1Page),
      },
      {
        path: 'tab2',
        loadComponent: () =>
          import('../tab2/tab2.page').then(m => m.Tab2Page),
      },
      {
        path: 'tab3',
        loadComponent: () =>
          import('../tab3/tab3.page').then(m => m.Tab3Page),
      },
      {
        path: 'profile',
        loadComponent: () =>
           import('../profile/profile.page').then( m => m.ProfilePage),
      },
      {
        path: '',
        redirectTo: '/tabs/tab1',
        pathMatch: 'full',
      }
    ]
  },

  {
    path: '',
    redirectTo: '/log-in',
    pathMatch: 'full'
  }

];