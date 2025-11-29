import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Producto, Categoria, Movimiento } from '../models/types';

@Injectable({
  providedIn: 'root'
})
export class InventoryService {
  // Ajusta el puerto si tu backend corre en otro (ej: 4000)
  private apiUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) { }

  // --- PRODUCTOS ---
  getProductos(): Observable<Producto[]> {
    return this.http.get<Producto[]>(`${this.apiUrl}/productos`);
  }

  createProducto(producto: Producto): Observable<any> {
    return this.http.post(`${this.apiUrl}/productos`, producto);
  }

  // --- CATEGORÍAS ---
  getCategorias(): Observable<Categoria[]> {
    return this.http.get<Categoria[]>(`${this.apiUrl}/categorias`);
  }

  createCategoria(categoria: Categoria): Observable<any> {
    return this.http.post(`${this.apiUrl}/categorias`, categoria);
  }

  // --- MOVIMIENTOS ---
  getMovimientos(): Observable<Movimiento[]> {
    return this.http.get<Movimiento[]>(`${this.apiUrl}/movimientos`);
  }

  registrarMovimiento(movimiento: Movimiento): Observable<any> {
    return this.http.post(`${this.apiUrl}/movimientos`, movimiento);
  }
}
