// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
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
			sidebar: [
				{
					label: 'Guides',
					items: [
						{ label: 'Getting Started', slug: 'guides/getting_started' },
						{ label: 'Add-ons', slug: 'guides/addons' },
						{ label: 'Authentication', slug: 'guides/auth' },
						{ label: 'Conditional Statements', slug: 'guides/stmt' },
						{ label: 'Custom Databases', slug: 'guides/custom_dbs' },
						{ label: 'Custom Functions', slug: 'guides/custom_functions' },
						{ label: 'Loading Custom Functions', slug: 'guides/load_functions' },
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
					label: 'Array',
					collapsed: true,
					items: [{ autogenerate: { directory: '/functions/array' } }]
				},
				{
					label: 'Auth',
					collapsed: true,
					items: [{ autogenerate: { directory: '/functions/auth' } }]
				},
				{
					label: 'Boolean',
					collapsed: true,
					items: [{ autogenerate: { directory: '/functions/boolean' } }]
				},
				{
					label: 'Buffer',
					collapsed: true,
					items: [{ autogenerate: { directory: '/functions/buffer' } }]
				},
				{
					label: 'Canvas',
					collapsed: true,
					items: [{ autogenerate: { directory: '/functions/canvas' } }]
				},
				{
					label: 'Condition',
					collapsed: true,
					items: [{ autogenerate: { directory: '/functions/condition' } }]
				},
				{
					label: 'Core',
					collapsed: true,
					items: [{ autogenerate: { directory: '/functions/core' } }]
				},
				{
					label: 'Date',
					collapsed: true,
					items: [{ autogenerate: { directory: '/functions/date' } }]
				},
				{
					label: 'File System',
					collapsed: true,
					items: [{ autogenerate: { directory: '/functions/fs' } }]
				},
				{
					label: 'HTTP',
					collapsed: true,
					items: [{ autogenerate: { directory: '/functions/http' } }]
				},
				{
					label: 'Info',
					collapsed: true,
					items: [{ autogenerate: { directory: '/functions/info' } }]
				},
				{
					label: 'Math',
					collapsed: true,
					items: [{ autogenerate: { directory: '/functions/math' } }]
				},
				{
					label: 'Middleware',
					collapsed: true,
					items: [{ autogenerate: { directory: '/functions/middleware' } }]
				},
				{
					label: 'Object',
					collapsed: true,
					items: [{ autogenerate: { directory: '/functions/object' } }]
				},
				{
					label: 'Other',
					collapsed: true,
					items: [{ autogenerate: { directory: '/functions/other' } }]
				},
				{
					label: 'Promise',
					collapsed: true,
					items: [{ autogenerate: { directory: '/functions/promise' } }]
				},
				{
					label: 'Statement',
					collapsed: true,
					items: [{ autogenerate: { directory: '/functions/statement' } }]
				},
				{
					label: 'String',
					collapsed: true,
					items: [{ autogenerate: { directory: '/functions/string' } }]
				},
				{
					label: 'Variables',
					collapsed: true,
					items: [{ autogenerate: { directory: '/functions/variables' } }]
				},
				{
					label: 'Try',
					collapsed: true,
					items: [{ autogenerate: { directory: '/functions/xtry' } }]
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
