import fs from 'fs'
import inquirer from 'inquirer'
import path from 'path'
import { LOGO_MAP } from './logo-map.js'

function makeBadge(label, version = '', logo = '', logoColor = '', color = '424242') {
	const decodedLabel = label.replace(/-/g, '--')
	const labelWithVersion = encodeURIComponent(version ? `${decodedLabel}_${version}` : decodedLabel)
	const logoParam = logo ? `?logo=${logo}` : ''
	let logoColorParam = ''
	if (logoParam !== '') {
		logoColorParam = logoColor && logoColor !== '' ? `&logoColor=${logoColor}` : ''
	}
	return `![${label}](https://img.shields.io/badge/${labelWithVersion}-${color}${logoParam}${logoColorParam})`
}

function extractPackageJson(filePath, showAll = false) {
	const json = JSON.parse(fs.readFileSync(filePath, 'utf-8'))
	const deps = { ...json.dependencies, ...json.devDependencies }

	// 🔹 Исключаем служебные пакеты
	const EXCLUDE_PATTERNS = [
		/^@types\//,
		/^eslint/,
		/eslint-plugin/,
		/plugin-/,
		/^vite-plugin/,
		/^@vitejs\//,
		/^prettier/,
		/prop-types/,
		// /^typescript$/,
		// /^gh-pages$/,
		/^webpack/,
		/^babel/,
	]

	// 🔹 Основной стек (для заглавного формата)
	const CORE_FRAMEWORKS = [
		'next',
		'next.js',
		'react',
		'vite',
		'node',
		'node.js',
		'express',
		'sanity',
		'prisma',
		'pg',
		'better-sqlite',
		'.net',
		'net framework',
		'windows forms',
		'c#',
		'typescript',
		'javascript',
	]

	// 🔹 Разделяем зависимости
	const mainStack = []
	const libraries = []

	for (const [name, version] of Object.entries(deps)) {
		if (!showAll && EXCLUDE_PATTERNS.some(p => p.test(name))) continue

		const cleanVersion = version.replace(/^[\^~]/, '')
		const { logo, logoColor } = LOGO_MAP[name] || { logo: '', logoColor: '' }

		const normalized = name.toLowerCase()

		if (CORE_FRAMEWORKS.includes(normalized)) {
			// Форматирование ключевых фреймворков
			let displayName = name
			if (/^react$/.test(name)) displayName = 'React'
			else if (/^next/.test(name)) displayName = 'Next.js'
			else if (/^vite$/.test(name)) displayName = 'Vite'
			else if (/^express$/.test(name)) displayName = 'Express'
			else if (/^prisma$/.test(name)) displayName = 'Prisma'
			else if (/^sanity$/.test(name)) displayName = 'Sanity'
			else if (/^typescript$/.test(name)) displayName = 'TypeScript'
			else if (/^node/.test(name)) displayName = 'Node.js'
			else if (/^\.?net$/.test(name)) displayName = '.NET'
			else if (/^c#$/i.test(name)) displayName = 'C#'
			mainStack.push(makeBadge(displayName, cleanVersion, logo, logoColor))
		} else {
			// npm-пакеты — строчные
			libraries.push(makeBadge(name, cleanVersion, logo, logoColor))
		}
	}

	// 🔹 Вывод
	console.log('\n### 🧩 Tech Stack\n')
	console.log(mainStack.join('\n') || '_None_')
	console.log('\n### ⚙️ Libraries & Technologies\n')
	console.log(libraries.join('\n') || '_None_')
	console.log('\n<!-- end:tech-stack -->')
}

async function main() {
	const showAll = process.argv.includes('--all')
	let file = process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : null

	if (!file) {
		const { chosen } = await inquirer.prompt([
			{
				type: 'input',
				name: 'chosen',
				message: 'Drag & drop your package.json here, or enter its path manually:',
				validate: input => {
					const cleaned = input
						.replace(/^[\uFEFF\xA0\s&'"]+/, '')
						.replace(/['"\s]+$/, '')
						.replace(/\\/g, '/')
					return fs.existsSync(cleaned) || `File not found at: ${cleaned}`
				},
			},
		])
		file = chosen
			.replace(/^[\uFEFF\xA0\s&'"]+/, '')
			.replace(/['"\s]+$/, '')
			.replace(/\\/g, '/')
	}

	extractPackageJson(path.resolve(file), showAll)
}

main().catch(console.error)
