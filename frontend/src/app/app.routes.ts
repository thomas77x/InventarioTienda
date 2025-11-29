import { Routes } from '@angular/router';

import { ListaProductosComponent } from './components/lista-productos/lista-productos';
import { RegistroProductosComponent } from './components/registro-productos/registro-productos';
import { ListaCategoriasComponent } from './components/lista-categorias/lista-categorias';
import { RegistroCategoriasComponent } from './components/registro-categorias/registro-categorias';
import { ListaMovimientosComponent } from './components/lista-movimientos/lista-movimientos';
import { RegistroMovimientosComponent } from './components/registro-movimientos/registro-movimientos';

export const routes: Routes = [
  { path: '', redirectTo: 'productos', pathMatch: 'full' },

  // Productos
  { path: 'productos', component: ListaProductosComponent },
  { path: 'productos/registro', component: RegistroProductosComponent },

  // Categorías
  { path: 'categorias', component: ListaCategoriasComponent },
  { path: 'categorias/registro', component: RegistroCategoriasComponent },

  // Movimientos
  { path: 'movimientos', component: ListaMovimientosComponent },
  { path: 'movimientos/registro', component: RegistroMovimientosComponent },

  { path: '**', redirectTo: 'productos' }
];
