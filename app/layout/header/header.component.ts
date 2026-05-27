import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TemaService } from '../../core/services/tema.service';
import { EnlaceNavegacion } from '../../interfaces/navegacion.interface';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="fixed inset-x-0 top-0 z-50 border-b border-stone-200/80 bg-stone-50/88 backdrop-blur-xl dark:border-stone-800 dark:bg-stone-950/86">
      <div class="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a routerLink="/home" class="flex items-center gap-3" aria-label="Casa de Artemisa">
          <span class="grid h-12 w-12 place-items-center rounded-full border border-amber-800/40 bg-[#f6dfb9] font-serif text-2xl text-amber-950 shadow-sm dark:border-amber-200/30 dark:bg-stone-900 dark:text-amber-100">A</span>
          <span class="hidden font-serif text-xl uppercase tracking-[0.16em] text-stone-950 dark:text-stone-50 sm:block">Casa de Artemisa</span>
        </a>

        <nav class="hidden items-center gap-7 text-sm font-semibold text-stone-700 dark:text-stone-200 lg:flex" aria-label="Navegacion principal">
          @for (enlace of enlaces; track enlace.ruta) {
            <a
              [routerLink]="enlace.ruta"
              routerLinkActive="text-amber-800 dark:text-amber-300"
              class="transition hover:text-amber-800 dark:hover:text-amber-300"
            >
              {{ enlace.etiqueta }}
            </a>
          }
        </nav>

        <div class="flex items-center gap-2">
          <button
            type="button"
            (click)="tema.alternarTema()"
            class="grid h-10 w-10 place-items-center rounded-full border border-stone-200 bg-white text-stone-700 transition hover:border-amber-800 hover:text-amber-800 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-200"
            aria-label="Cambiar modo claro u oscuro"
          >
            @if (tema.tema() === 'dark') {
              <span aria-hidden="true">☀</span>
            } @else {
              <span aria-hidden="true">☾</span>
            }
          </button>

          <a routerLink="/tienda" class="hidden rounded-full bg-stone-950 px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white transition hover:bg-amber-900 dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-amber-200 sm:inline-flex">
            Comprar
          </a>

          <button
            type="button"
            (click)="menuAbierto.set(!menuAbierto())"
            class="grid h-10 w-10 place-items-center rounded-full border border-stone-200 bg-white text-stone-700 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-200 lg:hidden"
            aria-label="Abrir menu"
          >
            <span aria-hidden="true">☰</span>
          </button>
        </div>
      </div>

      @if (menuAbierto()) {
        <nav class="border-t border-stone-200 bg-stone-50 px-4 py-4 shadow-lg dark:border-stone-800 dark:bg-stone-950 lg:hidden" aria-label="Navegacion movil">
          <div class="mx-auto grid max-w-7xl gap-3">
            @for (enlace of enlaces; track enlace.ruta) {
              <a
                [routerLink]="enlace.ruta"
                routerLinkActive="text-amber-800 dark:text-amber-300"
                (click)="menuAbierto.set(false)"
                class="rounded-xl px-3 py-3 font-semibold text-stone-700 transition hover:bg-stone-100 dark:text-stone-200 dark:hover:bg-stone-900"
              >
                {{ enlace.etiqueta }}
              </a>
            }
          </div>
        </nav>
      }
    </header>
  `
})
export class HeaderComponent {
  readonly menuAbierto = signal(false);

  readonly enlaces: EnlaceNavegacion[] = [
    { etiqueta: 'Inicio', ruta: '/home' },
    { etiqueta: 'Tienda', ruta: '/tienda' },
    { etiqueta: 'Sobre nosotros', ruta: '/sobre-nosotros' },
    { etiqueta: 'FAQ', ruta: '/faq' },
    { etiqueta: 'Contacto', ruta: '/contacto' }
  ];

  constructor(readonly tema: TemaService) {}
}
