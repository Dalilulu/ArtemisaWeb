import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'home'
  },
  {
    path: 'home',
    loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent)
  },
  {
    path: 'tienda',
    loadComponent: () => import('./pages/tienda/tienda.component').then((m) => m.TiendaComponent)
  },
  {
    path: 'producto/:id',
    loadComponent: () =>
      import('./pages/producto-detalle/producto-detalle.component').then((m) => m.ProductoDetalleComponent)
  },
  {
    path: 'sobre-nosotros',
    loadComponent: () =>
      import('./pages/sobre-nosotros/sobre-nosotros.component').then((m) => m.SobreNosotrosComponent)
  },
  {
    path: 'contacto',
    loadComponent: () => import('./pages/contacto/contacto.component').then((m) => m.ContactoComponent)
  },
  {
    path: 'faq',
    loadComponent: () => import('./pages/faq/faq.component').then((m) => m.FaqComponent)
  },
  {
    path: 'envios-y-devoluciones',
    loadComponent: () =>
      import('./pages/envios-y-devoluciones/envios-y-devoluciones.component').then(
        (m) => m.EnviosYDevolucionesComponent
      )
  },
  {
    path: '**',
    redirectTo: 'home'
  }
];
