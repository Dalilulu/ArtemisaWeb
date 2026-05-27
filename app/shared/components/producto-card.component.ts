import { CurrencyPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Producto } from '../../models/producto.model';

@Component({
  selector: 'app-producto-card',
  standalone: true,
  imports: [CurrencyPipe, RouterLink],
  template: `
    <article class="group overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-stone-800 dark:bg-stone-900">
      <a [routerLink]="['/producto', producto().id]" class="block">
        <div class="relative aspect-[4/5] overflow-hidden">
          <div class="absolute inset-0 {{ producto().imagen }}"></div>
          <div class="absolute inset-6 rounded-full border border-white/30 bg-white/10 backdrop-blur-[1px] transition duration-500 group-hover:scale-105"></div>
          <div class="absolute bottom-4 left-4 right-4 rounded-xl bg-white/82 p-4 backdrop-blur dark:bg-stone-950/75">
            <p class="text-xs font-semibold uppercase tracking-[0.18em] text-amber-800 dark:text-amber-300">{{ producto().categoria }}</p>
            <h3 class="mt-1 font-serif text-xl text-stone-950 dark:text-stone-50">{{ producto().nombre }}</h3>
          </div>
        </div>
      </a>

      <div class="space-y-4 p-5">
        <p class="min-h-12 text-sm leading-6 text-stone-600 dark:text-stone-300">{{ producto().descripcion }}</p>
        <div class="flex items-center justify-between gap-4">
          <span class="font-semibold text-stone-950 dark:text-stone-50">{{ producto().precio | currency: 'EUR' }}</span>
          <a [routerLink]="['/producto', producto().id]" class="rounded-full border border-stone-900 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] transition hover:bg-stone-900 hover:text-white dark:border-stone-100 dark:hover:bg-stone-100 dark:hover:text-stone-950">
            Ver pieza
          </a>
        </div>
      </div>
    </article>
  `
})
export class ProductoCardComponent {
  readonly producto = input.required<Producto>();
}
