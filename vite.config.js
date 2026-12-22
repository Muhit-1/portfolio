import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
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
