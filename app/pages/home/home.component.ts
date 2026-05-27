import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductosService } from '../../core/services/productos.service';
import { ProductoCardComponent } from '../../shared/components/producto-card.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, ProductoCardComponent],
  template: `
    <section class="relative overflow-hidden">
      <div class="absolute inset-0 bg-[url('/hero-playa.png')] bg-cover bg-center"></div>
      <div class="absolute inset-0 bg-stone-950/25"></div>
      <div class="relative mx-auto flex min-h-[calc(100vh-5rem)] max-w-7xl items-center px-4 py-24 sm:px-6 lg:px-8">
        <div class="max-w-3xl text-white">
          <p class="mb-5 text-sm font-black uppercase tracking-[0.28em]">Artesania hecha en Sevilla</p>
          <h1 class="font-serif text-5xl leading-none sm:text-7xl lg:text-8xl">Casa de Artemisa</h1>
          <p class="mt-6 max-w-2xl text-lg leading-8 text-white/88">
            Regalos hechos a mano, ceramica esmaltada y pequenos objetos pensados para contar historias bonitas.
          </p>
          <div class="mt-9 flex flex-col gap-3 sm:flex-row">
            <a routerLink="/tienda" class="rounded-full bg-white px-7 py-4 text-center text-sm font-black uppercase tracking-[0.16em] text-stone-950 transition hover:bg-amber-100">Ver tienda</a>
            <a routerLink="/sobre-nosotros" class="rounded-full border border-white/80 px-7 py-4 text-center text-sm font-black uppercase tracking-[0.16em] text-white transition hover:bg-white hover:text-stone-950">Nuestra historia</a>
          </div>
        </div>
      </div>
    </section>

    <section id="destacados" class="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div class="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p class="text-sm font-black uppercase tracking-[0.22em] text-amber-800 dark:text-amber-300">Seleccion del taller</p>
          <h2 class="mt-3 font-serif text-4xl text-stone-950 dark:text-stone-50 md:text-5xl">Productos destacados</h2>
        </div>
        <a routerLink="/tienda" class="text-sm font-bold uppercase tracking-[0.16em] text-stone-700 underline underline-offset-8 dark:text-stone-200">Ver catalogo</a>
      </div>

      <div class="grid gap-6 md:grid-cols-3">
        @for (producto of productos.destacados(); track producto.id) {
          <app-producto-card [producto]="producto" />
        }
      </div>
    </section>

    <section class="bg-[#f3e5d4] py-20 dark:bg-stone-900">
      <div class="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div class="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-sm dark:border-stone-800 dark:bg-stone-950">
          <span class="mb-6 grid h-20 w-20 place-items-center rounded-full border border-amber-800/40 bg-[#f6dfb9] font-serif text-4xl text-amber-950 shadow-sm dark:border-amber-200/30 dark:bg-stone-900 dark:text-amber-100" aria-hidden="true">A</span>
          <h2 class="font-serif text-4xl">Pequenas piezas, grandes detalles</h2>
          <p class="mt-5 leading-8 text-stone-600 dark:text-stone-300">
            Casa de Artemisa nace de una forma sencilla de entender el regalo: objetos cuidados, tacto artesanal y una historia detras de cada pieza.
          </p>
        </div>
        <div class="grid gap-4 sm:grid-cols-3">
          @for (valor of ['Hecho a mano', 'Series pequenas', 'Packaging cuidado']; track valor) {
            <article class="rounded-2xl border border-stone-200 bg-white/70 p-6 backdrop-blur dark:border-stone-800 dark:bg-stone-950/70">
              <span class="text-3xl">✦</span>
              <h3 class="mt-8 font-serif text-2xl">{{ valor }}</h3>
              <p class="mt-3 text-sm leading-6 text-stone-600 dark:text-stone-300">Una experiencia de compra lenta, cercana y preparada para regalar.</p>
            </article>
          }
        </div>
      </div>
    </section>
  `
})
export class HomeComponent {
  constructor(readonly productos: ProductosService) {}
}
