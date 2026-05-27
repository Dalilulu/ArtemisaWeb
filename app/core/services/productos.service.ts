import { Injectable, computed, signal } from '@angular/core';
import { CategoriaProducto, Producto } from '../../models/producto.model';

const PRODUCTOS: Producto[] = [
  {
    id: 'pendientes-corazon-azul',
    nombre: 'Pendientes corazon azul',
    categoria: 'pendientes',
    descripcion: 'Charm ceramico esmaltado en azul profundo con aro dorado.',
    detalle:
      'Pieza modelada y esmaltada a mano en Sevilla. Cada corazon tiene pequenas variaciones de color que hacen unico cada par.',
    precio: 28,
    imagen: 'bg-[radial-gradient(circle_at_35%_25%,#3b8bd1,#074d8f_45%,#032b54_100%)]',
    destacado: true,
    stripePaymentLink: '',
    etiquetas: ['Ceramica esmaltada', 'Acero inoxidable', 'Edicion limitada']
  },
  {
    id: 'charm-pez-marea',
    nombre: 'Charm pez Marea',
    categoria: 'ceramica',
    descripcion: 'Pez de ceramica blanca con detalles azules pintados a mano.',
    detalle:
      'Inspirado en el mar andaluz, pensado para combinar con argollas, collares o packaging regalo.',
    precio: 18,
    imagen: 'bg-[linear-gradient(135deg,#fffaf0,#e7d2b8)]',
    destacado: true,
    stripePaymentLink: '',
    etiquetas: ['Pintado a mano', 'Intercambiable', 'Ligero']
  },
  {
    id: 'set-botanica-verde',
    nombre: 'Set botanica verde',
    categoria: 'sets',
    descripcion: 'Set de hojas ceramicas con esmalte verde salvia.',
    detalle:
      'Un conjunto delicado de inspiracion natural, preparado para regalar con bolsa de algodon y tarjeta.',
    precio: 36,
    imagen: 'bg-[linear-gradient(135deg,#87936f,#536146)]',
    destacado: true,
    stripePaymentLink: '',
    etiquetas: ['Packaging incluido', 'Inspiracion natural', 'Hecho a mano']
  },
  {
    id: 'pack-regalo-mini',
    nombre: 'Pack regalo mini',
    categoria: 'regalos',
    descripcion: 'Caja regalo con charm, tarjeta artesanal y bolsa de tela.',
    detalle:
      'Una opcion cuidada para detalles pequenos: lista para entregar, con acabados calidos y tacto artesanal.',
    precio: 24,
    imagen: 'bg-[linear-gradient(135deg,#d7b891,#f7ead9)]',
    destacado: false,
    stripePaymentLink: '',
    etiquetas: ['Listo para regalar', 'Caja kraft', 'Detalle especial']
  },
  {
    id: 'argollas-doradas-base',
    nombre: 'Argollas doradas base',
    categoria: 'pendientes',
    descripcion: 'Argollas de acero inoxidable para combinar con charms.',
    detalle:
      'Base hipoalergenica y resistente para crear combinaciones distintas segun el dia.',
    precio: 14,
    imagen: 'bg-[radial-gradient(circle,#d9a847,#9f6b22)]',
    destacado: false,
    stripePaymentLink: '',
    etiquetas: ['Acero inoxidable', 'Combinables', 'Base diaria']
  },
  {
    id: 'cuenco-concha',
    nombre: 'Cuenco concha',
    categoria: 'ceramica',
    descripcion: 'Pequeno objeto ceramico para joyas, llaves o rituales diarios.',
    detalle:
      'Modelado organico con textura de concha y esmalte marfil. Una pieza funcional y decorativa.',
    precio: 32,
    imagen: 'bg-[linear-gradient(135deg,#fff8eb,#d8c3a8)]',
    destacado: false,
    stripePaymentLink: '',
    etiquetas: ['Objeto decorativo', 'Marfil', 'Pieza unica']
  }
];

@Injectable({ providedIn: 'root' })
export class ProductosService {
  private readonly productosSignal = signal(PRODUCTOS);

  readonly productos = this.productosSignal.asReadonly();
  readonly destacados = computed(() => this.productos().filter((producto) => producto.destacado));

  porCategoria(categoria: CategoriaProducto | 'todos'): Producto[] {
    if (categoria === 'todos') {
      return this.productos();
    }

    return this.productos().filter((producto) => producto.categoria === categoria);
  }

  porId(id: string | null): Producto | undefined {
    return this.productos().find((producto) => producto.id === id);
  }
}
