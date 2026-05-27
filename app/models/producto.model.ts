export type CategoriaProducto = 'pendientes' | 'ceramica' | 'regalos' | 'sets';

export interface Producto {
  id: string;
  nombre: string;
  categoria: CategoriaProducto;
  descripcion: string;
  detalle: string;
  precio: number;
  imagen: string;
  destacado: boolean;
  stripePaymentLink?: string;
  etiquetas: string[];
}
