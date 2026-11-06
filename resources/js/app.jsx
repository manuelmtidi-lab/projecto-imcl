import '../css/app.css';
import { createRoot } from 'react-dom/client';
import { createInertiaApp } from '@inertiajs/react';

createInertiaApp({
  resolve: name => {
    const pages = import.meta.glob('./Pages/**/*.jsx', { eager: true });
    const key = Object.keys(pages).find(
      k => k.toLowerCase() === `./pages/${name}.jsx`.toLowerCase()
    );

    if (!key) {
      throw new Error(`Página não encontrada: "${name}"`);
    }

    return pages[key];
  },
  setup({ el, App, props }) {
    createRoot(el).render(<App {...props} />);
  },
});