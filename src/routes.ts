export interface SubRouteI {
  label: string;
  path: string;
  icon?: string;
}

export interface RouteI {
  label: string;
  path: string;
  icon?: string;
  subRoute?: SubRouteI[] | [];
}

const adminRoutes: RouteI[] = [
  {
    label: 'Dashboard',
    path: '/dashboard',
    icon: 'fa-solid fa-house',
  },
  {
    label: 'Pengaturan',
    path: '/settings',
    icon: 'fa-solid fa-gear',
  },
];

export const userRoutes = (role: string) => {
  switch (role) {
    case 'admin':
      return adminRoutes;
    default:
      return [];
  }
};
