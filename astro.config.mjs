// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';
import icon from 'astro-icon';

import cloudflare from '@astrojs/cloudflare';
import '@fontsource-variable/geist-pixel';


// https://astro.build/config
export default defineConfig({
    site: 'https://bmeson.github.io',
    integrations: [mdx(), sitemap(), icon()],

    fonts: [
        {
            provider: fontProviders.fontsource(),
            name: "Zen Maru Gothic",
            cssVariable: "--font-zen-maru-gothic",
        },
        {
            provider: fontProviders.local(),
            name: "Geist Pixel Variable",
            cssVariable: "--font-geist-pixel",
            options: {
                variants: [{
                    src: ['./src/assets/fonts/geist-pixel-latin-400-normal.woff'],
                    weight: 'normal',
                    style: 'normal'
                }]
            }
        }]
});