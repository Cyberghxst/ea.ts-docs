// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import lucode from 'lucode-starlight';
import { bundledLanguages } from 'shiki';
import { readFileSync } from 'fs';

const EATS_CUSTOM_LANG = JSON.parse(readFileSync('./grammar.json', 'utf-8'));

// https://astro.build/config
export default defineConfig({
	site: 'https://cyberghxst.github.io',
	base: '/ea.ts-docs',
	integrations: [
		starlight({
			title: 'easy-api.ts',
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/Cyberghxst/ea.ts-docs' },
				{ icon: 'npm', label: 'npm', href: 'https://www.npmjs.com/package/easy-api.ts' }
			],
			plugins: [
				lucode({
					navLinks: [
						{ label: 'Guides', link: '/guides/getting_started/' },
						{ label: 'Functions', link: '/functions/math/abs/' },
						{ label: 'Tools', link: '/tools/index-generator/' },
					],
					footerText:
						'Documentation for [easy-api.ts](https://github.com/Cyberghxst/easy-api.ts) — built with [Astro](https://astro.build), [Starlight](https://starlight.astro.build) and [Lucode](https://lucas-labs.github.io/lucode-starlight-theme/).',
				}),
			],
			sidebar: [
				{
					label: 'Guides',
					items: [
						{ label: 'Getting Started', slug: 'guides/getting_started' },
						{ label: 'Add-ons', slug: 'guides/addons' },
						{ label: 'Async Tasks', slug: 'guides/async' },
						{ label: 'Authentication', slug: 'guides/auth' },
						{ label: 'Conditional Statements', slug: 'guides/stmt' },
						{ label: 'Cookbook', slug: 'guides/cookbook' },
						{ label: 'Custom Databases', slug: 'guides/custom_dbs' },
						{ label: 'Custom Functions', slug: 'guides/custom_functions' },
						{ label: 'Loading Custom Functions', slug: 'guides/load_functions' },
						{ label: 'Migration from v2 to v3', slug: 'guides/migration-v2-v3' },
						{ label: 'Escapers', slug: 'guides/escapers' },
						{ label: 'Not Found Handler', slug: 'guides/not_found_handler' },
						{ label: 'Placeholders', slug: 'guides/placeholders' },
						{ label: 'Reverse Reading', slug: 'guides/reverse_reading' },
						{ label: 'Syntax', slug: 'guides/syntax' },
						{ label: 'Scoped Functions', slug: 'guides/scoped_functions' },
					],
				},
				{
					label: 'Tools',
					items: [
						{ label: 'index.js Generator', slug: 'tools/index-generator' },
					],
				},
				{
					label: 'Functions',
					collapsed: true,
					items: [{ autogenerate: { directory: '/functions' } }]
				}
			]
		}),
	],
	markdown: {
		shikiConfig: {
			langs: [EATS_CUSTOM_LANG]
		}
	}
});
