import { INavData } from '@coreui/angular';

export const navItems: INavData[] = [
  {
    name: 'Dashboard',
    url: '/admin/dashboard',
    iconComponent: { name: 'cil-speedometer' },
  },
  {
    title: true,
    name: 'Management'
  },
  {
    name: 'Orders',
    url: '/admin/orders',
    iconComponent: { name: 'cil-list-numbered' }
  },
  {
    name: 'Clients',
    url: '/admin/clients',
    iconComponent: { name: 'cil-people' }
  },
  {
    name: 'Products (Inventory)',
    url: '/admin/inventory',
    iconComponent: { name: 'cil-library' }
  }
];
