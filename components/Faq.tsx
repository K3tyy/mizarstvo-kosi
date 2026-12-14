import React from 'react';
import { FAQ } from '../seo';

const Faq: React.FC = () => (
  <section className="py-16 md:py-24 bg-wood-50" aria-labelledby="faq-naslov">
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <span className="text-wood-600 font-bold uppercase tracking-widest text-xs block mb-3">Pogosta vprašanja</span>
      <h2 id="faq-naslov" className="text-3xl md:text-4xl font-serif font-bold text-wood-900 mb-8 md:mb-10">
        Vse, kar vas zanima o mizarstvu Kosi
      </h2>
      <div className="divide-y divide-wood-200 border-y border-wood-200">
        {FAQ.map(({ q, a }) => (
          <details key={q} className="group py-5">
            <summary className="flex justify-between items-center gap-4 cursor-pointer list-none font-serif text-lg md:text-xl font-bold text-wood-900 hover:text-wood-600 transition-colors">
              {q}
              <span className="text-wood-500 text-2xl leading-none transition-transform group-open:rotate-45" aria-hidden="true">+</span>
            </summary>
            <p className="mt-3 text-wood-700 leading-relaxed">{a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default Faq;
