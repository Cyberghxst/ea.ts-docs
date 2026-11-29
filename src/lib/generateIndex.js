/**
 * Pure code generator for the index.js Generator tool.
 * Takes the tool's options and returns a complete, ready-to-run
 * `index.js` for an easy-api.ts project. No DOM access here, so this
 * module can be unit-tested with plain Node.
 *
 * @param {object} options
 * @param {'cjs' | 'esm'} [options.moduleSystem='cjs']
 * @param {string} [options.host='localhost']
 * @param {number} [options.port=3000]
 * @param {boolean} [options.reverse=false] - bottom-to-top execution
 * @param {boolean} [options.dots=false] - colon syntax ($fn:[])
 * @param {Array<{method: string, url: string, replyType: 'json' | 'text' | 'redirect', body: string}>} [options.routes=[]]
 * @returns {string} The generated index.js source.
 */
export function generateIndex(options = {}) {
	const {
		moduleSystem = 'cjs',
		host = 'localhost',
		port = 3000,
		reverse = false,
		dots = false,
		routes = [],
	} = options

	const importLine =
		moduleSystem === 'esm'
			? 'import { API } from "easy-api.ts";'
			: 'const { API } = require("easy-api.ts");'

	const routeBlocks = routes.map((route) => {
		const method = (route.method || 'get').toLowerCase()
		const url = route.url?.startsWith('/') ? route.url : '/' + (route.url || '')
		const code = routeCode(route)
		return [
			'api.route({',
			`    url: "${url}",`,
			`    method: "${method}",`,
			'    code: `',
			...code.split('\n').map((line) => '        ' + line),
			'    `,',
			'});',
		].join('\n')
	})

	const parts = [
		importLine,
		'',
		'const api = new API({',
		`    dots: ${dots},`,
		`    reverse: ${reverse},`,
		'});',
	]

	for (const block of routeBlocks) {
		parts.push('', block)
	}

	parts.push(
		'',
		'api.connect({',
		`    host: "${host}",`,
		`    port: ${port},`,
		'});',
		''
	)

	return parts.join('\n')
}

/**
 * Builds the eats code for one route, without the outer indentation.
 * The caller indents every line by 8 spaces.
 */
function routeCode(route) {
	const type = route.replyType || 'json'
	const body = (route.body ?? '').trim()

	if (type === 'redirect') {
		return [
			'$reply[',
			'    $setCode[302]',
			'    $setType[redirect]',
			`    $setBody[${body || 'https://example.com'}]`,
			']',
		].join('\n')
	}

	if (type === 'text') {
		return [
			'$reply[',
			'    $setCode[200]',
			'    $setType[other]',
			`    $setBody[${body || 'Hello, world!'}]`,
			']',
		].join('\n')
	}

	// json
	// NOTE: the closing ] of $setBody must sit on the same line as the
	// JSON's closing brace (like the Getting Started example). A ] on its
	// own line after } makes the reply fail with a JSON parse error.
	const json = body || '{\n    "hello": "world"\n}'
	const lines = json.split('\n')
	const indented = lines.map((line, i) =>
		i === 0 || line.trim() === '' ? line : '    ' + line
	)
	// The caller indents every line by 8 more spaces, so 4 here puts the
	// JSON content at 16 spaces and its closing brace at 12, matching the
	// Getting Started example.
	indented[indented.length - 1] += ']'
	return [
		'$reply[',
		'    $setCode[200]',
		'    $setType[json]',
		`    $setBody[${indented[0]}`,
		...indented.slice(1),
		']',
	].join('\n')
}
