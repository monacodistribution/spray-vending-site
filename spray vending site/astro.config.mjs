import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  integrations: [
    starlight({
      title: 'Profuma il Successo',
      description: 'Vendita e noleggio di macchine vending per profumo. Trasforma l\'esperienza dei tuoi clienti e genera nuovi profitti.',
      logo: {
        src: './src/assets/logo.svg',
        replacesTitle: true
      },
      social: {
        github: 'https://github.com/TUO_USERNAME/TUO_REPOSITORY', // <-- MODIFICA QUI
      },
      sidebar: [], // Sidebar vuota per un look da landing page
      customCss: [
        './src/styles/custom.css'
      ]
    }),
  ],
  output: 'static',
});