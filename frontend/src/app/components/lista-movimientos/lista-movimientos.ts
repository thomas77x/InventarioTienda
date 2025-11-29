import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InventoryService } from '../../services/inventory';
import { Movimiento } from '../../models/types';

@Component({
  selector: 'app-lista-movimientos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista-movimientos.html',
  styleUrl: './lista-movimientos.css'
})
export class ListaMovimientosComponent implements OnInit {
  movimientos: Movimiento[] = [];
  loading: boolean = true;

  constructor(private inventoryService: InventoryService) {}

  ngOnInit(): void {
    this.cargarMovimientos();
  }

  cargarMovimientos() {
    this.inventoryService.getMovimientos().subscribe({
      next: (data) => {
        this.movimientos = data;
        this.loading = false;
      },
      error: (e) => {
        console.error('Error:', e);
        this.loading = false;
      }
    });
  }
}
