import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { InventoryService } from '../../services/inventory';
import { Categoria } from '../../models/types';

@Component({
  selector: 'app-registro-productos',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './registro-productos.html',
  styleUrl: './registro-productos.css'
})
export class RegistroProductosComponent implements OnInit {
  productForm: FormGroup;
  categorias: Categoria[] = [];
  enviando: boolean = false;

  constructor(
    private fb: FormBuilder,
    private inventoryService: InventoryService,
    private router: Router
  ) {
    this.productForm = this.fb.group({
      sku: ['', [Validators.required, Validators.minLength(3)]],
      nombre: ['', Validators.required],
      precio: ['', [Validators.required, Validators.min(0.01)]],
      stock: [0, [Validators.required, Validators.min(0)]],
      categoria_id: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.inventoryService.getCategorias().subscribe({
      next: (data) => this.categorias = data,
      error: (err) => console.error('Error cargando categorías', err)
    });
  }

  onSubmit() {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    this.enviando = true;

    this.inventoryService.createProducto(this.productForm.value).subscribe({
      next: () => {
        alert('Producto creado exitosamente');
        this.router.navigate(['/productos']);
      },
      error: (err) => {
        console.error(err);
        alert('Ocurrió un error al guardar el producto');
        this.enviando = false;
      }
    });
  }
}
