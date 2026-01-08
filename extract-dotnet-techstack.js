import fs from 'fs'
import inquirer from 'inquirer'
import path from 'path'
import { parseStringPromise } from 'xml2js'

// Utility: create badge URL with proper URL encoding
function makeBadge(label, version = '', logo = '', logoColor = '') {
	const decodedLabel = label.replace(/-/g, '--')
	const labelWithVersion = encodeURIComponent(version ? `${decodedLabel}_${version}` : decodedLabel)
	const logoParam = logo ? `?logo=${logo}` : ''
	let logoColorParam = ''
	if (logoParam !== '') {
		logoColorParam = logoColor && logoColor !== '' ? `&logoColor=${logoColor}` : ''
	}
	return `![${label}](https://img.shields.io/badge/${labelWithVersion}-424242${logoParam}${logoColorParam})`
}

// Detect logos for known technologies
function getLogoInfo(name) {
	const lower = name.toLowerCase()
	if (lower.includes('windows forms')) return { logo: 'windows', logoColor: 'white' }
	if (lower.includes('wpf')) return { logo: 'windows', logoColor: 'white' }
	if (lower.includes('.net')) return { logo: 'dotnet', logoColor: '512BD4' }
	if (lower.includes('c#' || 'C%23')) return { logo: 'csharp', logoColor: 'white' }
	return { logo: 'dotnet', logoColor: 'white' }
}

// Helper to check if a reference exists
function hasReference(data, refName) {
	const refs = data.Project.ItemGroup?.flatMap(g => g.Reference || []) || []
	return refs.some(r => r.$.Include === refName)
}

// Main parser
async function extractCsproj(filePath) {
	const xml = fs.readFileSync(filePath, 'utf-8')
	const data = await parseStringPromise(xml)

	const props = data.Project.PropertyGroup?.[0] || {}
	const target = props.TargetFramework?.[0] || props.TargetFrameworks?.[0] || props.TargetFrameworkVersion?.[0] || 'unknown'

	const badges = []

	badges.push(makeBadge('C#', '', 'csharp', 'white'))
	badges.push(makeBadge('.NET Framework', target, '', ''))

	if (props.UseWindowsForms?.[0] === 'true' || hasReference(data, 'System.Windows.Forms')) {
		badges.push(makeBadge('Windows Forms', '', 'windows', 'white'))
	}
	if (props.UseWPF?.[0] === 'true' || hasReference(data, 'PresentationCore')) {
		badges.push(makeBadge('WPF', '', 'windows', 'white'))
	}

	console.log('\n### 🧩 Tech Stack\n')
	console.log(badges.join('\n'))
}

// Run
async function main() {
	let file = process.argv[2]

	if (!file) {
		const { chosen } = await inquirer.prompt([
			{
				type: 'input',
				name: 'chosen',
				message: 'Drag & drop your .csproj file here, or enter its path manually:',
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
			.replace(/^[\uFEFF\xA0\s&'"]+/, '') // remove BOM, non-breaking spaces, &, quotes, leading spaces
			.replace(/['"\s]+$/, '') // remove quotes and trailing spaces
			.replace(/\\/g, '/') // normalize slashes
	}

	await extractCsproj(path.resolve(file))
}

main().catch(console.error)
