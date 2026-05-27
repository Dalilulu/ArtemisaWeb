import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductosService } from '../../core/services/productos.service';

@Component({
  selector: 'app-producto-detalle',
  standalone: true,
  imports: [CurrencyPipe, RouterLink],
  template: `
    @if (producto; as pieza) {
      <section class="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div class="overflow-hidden rounded-[2rem] border border-stone-200 bg-white p-5 shadow-sm dark:border-stone-800 dark:bg-stone-900">
          <div class="relative aspect-square overflow-hidden rounded-[1.5rem]">
            <div class="absolute inset-0 {{ pieza.imagen }}"></div>
            <div class="absolute inset-12 rounded-full border border-white/30 bg-white/10"></div>
          </div>
        </div>

        <div class="self-center">
          <a routerLink="/tienda" class="text-sm font-bold uppercase tracking-[0.16em] text-stone-500 hover:text-amber-800">Volver a tienda</a>
          <p class="mt-8 text-sm font-black uppercase tracking-[0.22em] text-amber-800 dark:text-amber-300">{{ pieza.categoria }}</p>
          <h1 class="mt-3 font-serif text-5xl text-stone-950 dark:text-stone-50">{{ pieza.nombre }}</h1>
          <p class="mt-5 text-2xl font-semibold">{{ pieza.precio | currency: 'EUR' }}</p>
          <p class="mt-6 text-lg leading-8 text-stone-600 dark:text-stone-300">{{ pieza.detalle }}</p>

          <div class="mt-7 flex flex-wrap gap-2">
            @for (etiqueta of pieza.etiquetas; track etiqueta) {
              <span class="rounded-full bg-stone-100 px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-stone-600 dark:bg-stone-800 dark:text-stone-200">{{ etiqueta }}</span>
            }
          </div>

          <a
            [href]="pieza.stripePaymentLink || '#'"
            class="mt-9 inline-flex w-full justify-center rounded-full bg-stone-950 px-8 py-4 text-sm font-black uppercase tracking-[0.18em] text-white transition hover:bg-amber-900 dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-amber-200 sm:w-auto"
          >
            Comprar
          </a>
          <p class="mt-4 text-sm text-stone-500">El boton esta preparado para conectar un Stripe Payment Link por producto.</p>
        </div>
      </section>
    } @else {
      <section class="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 class="font-serif text-5xl">Producto no encontrado</h1>
        <a routerLink="/tienda" class="mt-8 inline-flex rounded-full bg-stone-950 px-7 py-4 text-sm font-black uppercase tracking-[0.16em] text-white">Volver a tienda</a>
      </section>
    }
  `
})
export class ProductoDetalleComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly productosService = inject(ProductosService);

  readonly producto = this.productosService.porId(this.route.snapshot.paramMap.get('id'));
}
