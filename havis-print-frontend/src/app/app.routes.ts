import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: '',
    loadComponent: () => import('./public/public-layout/public-layout.component').then(m => m.PublicLayoutComponent),
    children: [
      {
        path: 'home',
        loadComponent: () => import('./public/home/home.component').then(m => m.HomeComponent),
        data: { title: 'Havis Print - Home' }
      },
      {
        path: 'products',
        loadComponent: () => import('./public/products/products.component').then(m => m.ProductsComponent),
        data: { title: 'Our Products - Havis Print' }
      },
      {
        path: 'contact',
        loadComponent: () => import('./public/contact-us/contact-us.component').then(m => m.ContactUsComponent),
        data: { title: 'Contact Us - Havis Print' }
      },
      {
        path: 'order',
        loadComponent: () => import('./public/order-form/order-form.component').then(m => m.OrderFormComponent),
        data: { title: 'Place an Order' }
      },
    ]
  },
  {
    path: 'admin',
    loadComponent: () => import('./layout').then(m => m.DefaultLayoutComponent),
    data: {
      title: 'Admin Dashboard'
    },
    children: [
      {
        path: 'dashboard',
        loadChildren: () => import('./views/dashboard/routes').then((m) => m.routes)
      },
      {
        path: 'theme',
        loadChildren: () => import('./views/theme/routes').then((m) => m.routes)
      },
      {
        path: 'orders',
        loadComponent: () => import('./public/admin/orders/orders.component').then(m => m.OrdersComponent),
        data: { title: 'Orders' }
      },
      {
        path: 'clients',
        loadComponent: () => import('./public/admin/clients/clients.component').then(m => m.ClientsComponent),
        data: { title: 'Clients' }
      },
      {
        path: 'inventory',
        loadComponent: () => import('./public/admin/inventory/inventory.component').then(m => m.InventoryComponent),
        data: { title: 'Products & Inventory' }
      }
    ]
  },
  {
    path: '404',
    loadComponent: () => import('./views/pages/page404/page404.component').then(m => m.Page404Component),
    data: {
      title: 'Page 404'
    }
  },
  {
    path: '500',
    loadComponent: () => import('./views/pages/page500/page500.component').then(m => m.Page500Component),
    data: {
      title: 'Page 500'
    }
  },
  {
    path: 'login',
    loadComponent: () => import('./views/pages/login/login.component').then(m => m.LoginComponent),
    data: {
      title: 'Login Page'
    }
  },
  {
    path: 'register',
    loadComponent: () => import('./views/pages/register/register.component').then(m => m.RegisterComponent),
    data: {
      title: 'Register Page'
    }
  },
  { path: '**', redirectTo: 'login' }
];
