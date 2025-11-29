import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { InventoryService } from '../../services/inventory';
import { Producto } from '../../models/types';

@Component({
  selector: 'app-registro-movimientos',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './registro-movimientos.html',
  styleUrl: './registro-movimientos.css'
})
export class RegistroMovimientosComponent implements OnInit {
  moveForm: FormGroup;
  productos: Producto[] = [];
  enviando: boolean = false;

  stockActual: number | null = null;

  constructor(
    private fb: FormBuilder,
    private inventoryService: InventoryService,
    private router: Router
  ) {
    this.moveForm = this.fb.group({
      producto_id: ['', Validators.required],
      tipo: ['entrada', Validators.required],
      cantidad: [1, [Validators.required, Validators.min(1)]]
    });
  }

  ngOnInit(): void {
    this.inventoryService.getProductos().subscribe(data => this.productos = data);

    this.moveForm.get('producto_id')?.valueChanges.subscribe(id => {
      const prod = this.productos.find(p => p.id == id);
      this.stockActual = prod ? prod.stock : null;
    });
  }

  onSubmit() {
    if (this.moveForm.invalid) {
      this.moveForm.markAllAsTouched();
      return;
    }

    this.enviando = true;

    this.inventoryService.registrarMovimiento(this.moveForm.value).subscribe({
      next: () => {
        alert('Movimiento registrado correctamente');
        this.router.navigate(['/movimientos']);
      },
      error: (err) => {
        console.error(err);
        alert('Error: ' + (err.error?.error || 'No se pudo registrar'));
        this.enviando = false;
      }
    });
  }
}
