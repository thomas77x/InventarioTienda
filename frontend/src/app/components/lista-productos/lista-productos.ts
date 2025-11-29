import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InventoryService } from '../../services/inventory';
import { Producto } from '../../models/types';

@Component({
  selector: 'app-lista-productos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista-productos.html',
  styleUrl: './lista-productos.css'
})
export class ListaProductosComponent implements OnInit {
  productos: Producto[] = [];
  loading: boolean = true;

  constructor(private inventoryService: InventoryService) {}

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos() {
    this.inventoryService.getProductos().subscribe({
      next: (data) => {
        this.productos = data;
        this.loading = false;
      },
      error: (e) => {
        console.error('Error cargando productos:', e);
        this.loading = false;
      }
    });
  }
}
