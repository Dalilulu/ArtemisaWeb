import { Component } from '@angular/core';

@Component({
  selector: 'app-contacto',
  standalone: true,
  template: `
    <section class="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
      <div>
        <p class="text-sm font-black uppercase tracking-[0.22em] text-amber-800 dark:text-amber-300">Contacto</p>
        <h1 class="mt-4 font-serif text-5xl text-stone-950 dark:text-stone-50">Hablemos de tu regalo</h1>
        <p class="mt-6 text-lg leading-8 text-stone-600 dark:text-stone-300">
          Escríbenos para pedidos personalizados, dudas de tallas, combinaciones de charms o colaboraciones.
        </p>

        <div class="mt-8 grid gap-3 text-sm font-semibold">
          <a href="https://wa.me/34000000000" target="_blank" rel="noreferrer" class="rounded-2xl border border-stone-200 bg-white p-5 transition hover:border-amber-800 dark:border-stone-800 dark:bg-stone-900">WhatsApp · +34 000 000 000</a>
          <a href="mailto:hola@casadeartemisa.com" class="rounded-2xl border border-stone-200 bg-white p-5 transition hover:border-amber-800 dark:border-stone-800 dark:bg-stone-900">hola&#64;casadeartemisa.com</a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" class="rounded-2xl border border-stone-200 bg-white p-5 transition hover:border-amber-800 dark:border-stone-800 dark:bg-stone-900">Instagram</a>
        </div>
      </div>

      <form class="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-stone-900 sm:p-8">
        <div class="grid gap-5">
          <label class="grid gap-2 text-sm font-bold">
            Nombre
            <input class="rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 outline-none transition focus:border-amber-800 dark:border-stone-800 dark:bg-stone-950" type="text" placeholder="Tu nombre">
          </label>
          <label class="grid gap-2 text-sm font-bold">
            Email
            <input class="rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 outline-none transition focus:border-amber-800 dark:border-stone-800 dark:bg-stone-950" type="email" placeholder="tu@email.com">
          </label>
          <label class="grid gap-2 text-sm font-bold">
            Mensaje
            <textarea class="min-h-36 rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 outline-none transition focus:border-amber-800 dark:border-stone-800 dark:bg-stone-950" placeholder="Cuentanos que necesitas"></textarea>
          </label>
          <button type="submit" class="rounded-full bg-stone-950 px-7 py-4 text-sm font-black uppercase tracking-[0.18em] text-white transition hover:bg-amber-900 dark:bg-stone-100 dark:text-stone-950">Enviar mensaje</button>
        </div>
      </form>
    </section>
  `
})
export class ContactoComponent {}
