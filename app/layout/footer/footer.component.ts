import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="border-t border-stone-200 bg-[#fbf4ec] text-stone-800 dark:border-stone-800 dark:bg-stone-950 dark:text-stone-200">
      <div class="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.25fr_0.7fr_0.7fr_0.9fr_1.15fr] lg:px-8">
        <section>
          <div class="flex items-center gap-4">
            <span class="grid h-16 w-16 place-items-center rounded-full border border-amber-800/40 bg-[#f6dfb9] font-serif text-3xl text-amber-950 shadow-sm dark:border-amber-200/30 dark:bg-stone-900 dark:text-amber-100" aria-hidden="true">A</span>
            <div>
              <strong class="font-serif text-2xl uppercase tracking-[0.16em]">Casa de<br>Artemisa</strong>
            </div>
          </div>
          <p class="mt-5 max-w-xs text-xs font-bold uppercase leading-5 tracking-[0.12em] text-stone-600 dark:text-stone-400">
            Joyas ceramicas artesanales y regalos hechos a mano.
          </p>
          <div class="mt-5 flex gap-4 text-sm font-bold">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" class="hover:text-amber-800">Instagram</a>
            <a href="https://pinterest.com" target="_blank" rel="noreferrer" class="hover:text-amber-800">Pinterest</a>
          </div>
        </section>

        <nav aria-label="Tienda" class="grid content-start gap-2 text-sm">
          <h3 class="mb-2 text-xs font-black uppercase tracking-[0.18em]">Tienda</h3>
          <a routerLink="/tienda" class="hover:text-amber-800">Todas las piezas</a>
          <a routerLink="/tienda" class="hover:text-amber-800">Pendientes</a>
          <a routerLink="/tienda" class="hover:text-amber-800">Ceramica</a>
          <a routerLink="/tienda" class="hover:text-amber-800">Sets regalo</a>
        </nav>

        <nav aria-label="Marca" class="grid content-start gap-2 text-sm">
          <h3 class="mb-2 text-xs font-black uppercase tracking-[0.18em]">Marca</h3>
          <a routerLink="/sobre-nosotros" class="hover:text-amber-800">Historia</a>
          <a routerLink="/home" fragment="destacados" class="hover:text-amber-800">Destacados</a>
          <a routerLink="/contacto" class="hover:text-amber-800">Contacto</a>
        </nav>

        <nav aria-label="Ayuda" class="grid content-start gap-2 text-sm">
          <h3 class="mb-2 text-xs font-black uppercase tracking-[0.18em]">Informacion</h3>
          <a routerLink="/faq" class="hover:text-amber-800">Preguntas frecuentes</a>
          <a routerLink="/envios-y-devoluciones" class="hover:text-amber-800">Envios y devoluciones</a>
          <a routerLink="/contacto" class="hover:text-amber-800">WhatsApp</a>
        </nav>

        <form class="content-start" aria-label="Lista de novedades">
          <label for="correo-footer" class="text-xs font-black uppercase tracking-[0.18em]">Unete a la lista</label>
          <p class="mt-3 text-sm leading-6 text-stone-600 dark:text-stone-400">Novedades, historias de taller y lanzamientos exclusivos.</p>
          <div class="mt-5 flex max-w-sm overflow-hidden rounded-full border border-stone-300 bg-white dark:border-stone-700 dark:bg-stone-900">
            <input id="correo-footer" type="email" placeholder="Tu email" class="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm outline-none">
            <button type="submit" class="bg-stone-950 px-5 text-white transition hover:bg-amber-900 dark:bg-stone-100 dark:text-stone-950">Enviar</button>
          </div>
        </form>
      </div>

      <div class="border-t border-stone-200 px-4 py-4 text-center text-xs text-stone-500 dark:border-stone-800">
        2026 Casa de Artemisa - Hecho a mano en Sevilla - Preparado para Stripe Payment Links
      </div>
    </footer>
  `
})
export class FooterComponent {}
