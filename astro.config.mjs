import { defineConfig } from 'astro/config';
import { copyFile } from 'node:fs/promises';

const sourceImages = [
  'e84761086e061d9524573d0f3df40ad162d9cabe.jpg',
  '9c127b4e9258d10900f7a3859758ccbf6c814db3.jpg',
  '8a5564540923dd54e666ad5f9709b3de9c8248b2.jpg',
  '901ee1bf6c81800aa4b78739f73533fa828b4779.jpg',
];

export default defineConfig({
  site: 'https://luoxiaoyi0712.github.io',
  integrations: [
    {
      name: 'copy-site-images',
      hooks: {
        'astro:build:done': async ({ dir }) => {
          await Promise.all(sourceImages.map((image) => copyFile(new URL(`./${image}`, import.meta.url), new URL(image, dir))));
        },
      },
    },
  ],
});
