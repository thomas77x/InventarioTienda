import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { InventoryService } from '../../services/inventory';

@Component({
  selector: 'app-registro-categorias',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './registro-categorias.html',
  styleUrl: './registro-categorias.css'
})
export class RegistroCategoriasComponent {
  catForm: FormGroup;
  enviando: boolean = false;

  constructor(
    private fb: FormBuilder,
    private inventoryService: InventoryService,
    private router: Router
  ) {
    this.catForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]]
    });
  }

  onSubmit() {
    if (this.catForm.invalid) {
      this.catForm.markAllAsTouched();
      return;
    }

    this.enviando = true;

    this.inventoryService.createCategoria(this.catForm.value).subscribe({
      next: () => {
        alert('Categoría creada exitosamente');
        this.router.navigate(['/categorias']);
      },
      error: (err) => {
        console.error(err);
        alert('Error al guardar. Verifica que el nombre no exista ya.');
        this.enviando = false;
      }
    });
  }
}
