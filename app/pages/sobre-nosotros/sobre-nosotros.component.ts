import { Component } from '@angular/core';

@Component({
  selector: 'app-sobre-nosotros',
  standalone: true,
  template: `
    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p class="text-sm font-black uppercase tracking-[0.22em] text-amber-800 dark:text-amber-300">Sobre Casa de Artemisa</p>
          <h1 class="mt-4 font-serif text-5xl text-stone-950 dark:text-stone-50">Regalos con tacto de taller</h1>
        </div>
        <div class="space-y-6 text-lg leading-8 text-stone-600 dark:text-stone-300">
          <p>Casa de Artemisa nace en Sevilla con una mirada sencilla: crear piezas pequenas que se sientan personales, cuidadas y faciles de regalar.</p>
          <p>Trabajamos con ceramica, esmaltes suaves y packaging pensado para que cada pedido llegue con una sensacion calida, cercana y especial.</p>
          <p>La marca se inspira en la curiosidad del gato astronauta del logotipo: una mezcla de ternura, juego y pequenas exploraciones cotidianas.</p>
        </div>
      </div>

      <div class="mt-16 grid gap-5 md:grid-cols-3">
        @for (valor of valores; track valor.titulo) {
          <article class="rounded-2xl border border-stone-200 bg-white p-7 shadow-sm dark:border-stone-800 dark:bg-stone-900">
            <h2 class="font-serif text-2xl">{{ valor.titulo }}</h2>
            <p class="mt-4 leading-7 text-stone-600 dark:text-stone-300">{{ valor.texto }}</p>
          </article>
        }
      </div>
    </section>
  `
})
export class SobreNosotrosComponent {
  readonly valores = [
    { titulo: 'Artesania honesta', texto: 'Series pequenas, acabados manuales y detalles que aceptan la belleza de lo imperfecto.' },
    { titulo: 'Regalo cuidado', texto: 'Cada pedido se prepara con una experiencia visual coherente, limpia y lista para sorprender.' },
    { titulo: 'Compra sencilla', texto: 'La tienda queda preparada para Stripe Payment Links, sin backend en esta primera fase.' }
  ];
}
