import { Component, computed, signal } from '@angular/core';
import { CategoriaProducto } from '../../models/producto.model';
import { ProductosService } from '../../core/services/productos.service';
import { ProductoCardComponent } from '../../shared/components/producto-card.component';

type Filtro = CategoriaProducto | 'todos';

@Component({
  selector: 'app-tienda',
  standalone: true,
  imports: [ProductoCardComponent],
  template: `
    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="max-w-3xl">
        <p class="text-sm font-black uppercase tracking-[0.22em] text-amber-800 dark:text-amber-300">Catalogo</p>
        <h1 class="mt-4 font-serif text-5xl text-stone-950 dark:text-stone-50">Tienda artesanal</h1>
        <p class="mt-5 text-lg leading-8 text-stone-600 dark:text-stone-300">
          Explora piezas de ceramica, pendientes, sets y regalos pensados para comprar ahora y conectar despues con Stripe Payment Links.
        </p>
      </div>

      <div class="mt-10 flex flex-wrap gap-3">
        @for (filtro of filtros; track filtro.valor) {
          <button
            type="button"
            (click)="filtroActivo.set(filtro.valor)"
            class="rounded-full border px-5 py-3 text-sm font-bold transition"
            [class.border-stone-950]="filtroActivo() === filtro.valor"
            [class.bg-stone-950]="filtroActivo() === filtro.valor"
            [class.text-white]="filtroActivo() === filtro.valor"
            [class.border-stone-200]="filtroActivo() !== filtro.valor"
            [class.bg-white]="filtroActivo() !== filtro.valor"
            [class.text-stone-700]="filtroActivo() !== filtro.valor"
          >
            {{ filtro.etiqueta }}
          </button>
        }
      </div>

      <div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        @for (producto of productosFiltrados(); track producto.id) {
          <app-producto-card [producto]="producto" />
        }
      </div>
    </section>
  `
})
export class TiendaComponent {
  readonly filtroActivo = signal<Filtro>('todos');

  readonly filtros: { etiqueta: string; valor: Filtro }[] = [
    { etiqueta: 'Todo', valor: 'todos' },
    { etiqueta: 'Pendientes', valor: 'pendientes' },
    { etiqueta: 'Ceramica', valor: 'ceramica' },
    { etiqueta: 'Regalos', valor: 'regalos' },
    { etiqueta: 'Sets', valor: 'sets' }
  ];

  readonly productosFiltrados = computed(() => this.productosService.porCategoria(this.filtroActivo()));

  constructor(private readonly productosService: ProductosService) {}
}
