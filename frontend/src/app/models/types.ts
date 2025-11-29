export interface Categoria {
  id?: number;
  nombre: string;
}

export interface Producto {
  id?: number;
  sku: string;
  nombre: string;
  precio: number;
  stock: number;
  categoria_id: number;
  // Campo extra que viene del JOIN en tu backend
  categoria_nombre?: string;
}

export interface Movimiento {
  id?: number;
  producto_id: number;
  tipo: 'entrada' | 'salida';
  cantidad: number;
  fecha?: string;
  // Campos extras que vienen del JOIN en tu backend
  producto_nombre?: string;
  sku?: string;
}
