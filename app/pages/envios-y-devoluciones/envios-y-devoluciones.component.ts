import { Component } from '@angular/core';

@Component({
  selector: 'app-envios-y-devoluciones',
  standalone: true,
  template: `
    <section class="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <p class="text-sm font-black uppercase tracking-[0.22em] text-amber-800 dark:text-amber-300">Informacion de compra</p>
      <h1 class="mt-4 font-serif text-5xl text-stone-950 dark:text-stone-50">Envios y devoluciones</h1>

      <div class="mt-10 grid gap-5 md:grid-cols-2">
        @for (bloque of bloques; track bloque.titulo) {
          <article class="rounded-2xl border border-stone-200 bg-white p-7 shadow-sm dark:border-stone-800 dark:bg-stone-900">
            <h2 class="font-serif text-3xl">{{ bloque.titulo }}</h2>
            <p class="mt-4 leading-7 text-stone-600 dark:text-stone-300">{{ bloque.texto }}</p>
          </article>
        }
      </div>
    </section>
  `
})
export class EnviosYDevolucionesComponent {
  readonly bloques = [
    { titulo: 'Preparacion', texto: 'Los pedidos se preparan con cuidado en Sevilla. El tiempo estimado de preparacion es de 1 a 3 dias laborables.' },
    { titulo: 'Envios', texto: 'El envio nacional se puede configurar con tarifa plana o gratuita a partir de un importe cuando se conecte el checkout.' },
    { titulo: 'Devoluciones', texto: 'Aceptamos cambios o devoluciones en productos no personalizados si se conservan en perfecto estado.' },
    { titulo: 'Piezas personalizadas', texto: 'Los encargos personalizados se revisan por mensaje antes de confirmarlos y pueden no admitir devolucion.' }
  ];
}
