import { defineConfig } from 'vite';
import seo from './vite-seo.js';

export default defineConfig({
  base: './',
  // one page per project, and sitemap.xml, made from src/data.js
  plugins: [seo()],
  build: {
    outDir: 'dist',
    // five real pages; mockups are kept outside the repo
    rollupOptions: {
      input: {
        main: 'index.html',
        projects: 'projects.html',
        project: 'project.html',
        about: 'about.html',
        contact: 'contact.html',
      },
    },
  },
});
