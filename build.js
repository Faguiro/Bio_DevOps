import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { minify } from 'terser';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DIST_DIR = path.join(__dirname, 'dist');
const SRC_DIR = __dirname;

console.log('🔨 Iniciando build...\n');

// Criar diretório dist
if (fs.existsSync(DIST_DIR)) {
    fs.rmSync(DIST_DIR, { recursive: true });
}
fs.mkdirSync(DIST_DIR);

// Função para copiar arquivos
function copyFile(src, dest) {
    const destDir = path.dirname(dest);
    if (!fs.existsSync(destDir)) {
        fs.mkdirSync(destDir, { recursive: true });
    }
    fs.copyFileSync(src, dest);
}

// Função para minificar JS
async function minifyJS(src, dest) {
    try {
        const code = fs.readFileSync(src, 'utf-8');
        const result = await minify(code, { compress: true, mangle: true });
        fs.writeFileSync(dest, result.code);
        const originalSize = code.length;
        const minifiedSize = result.code.length;
        const reduction = Math.round((1 - minifiedSize / originalSize) * 100);
        console.log(`✅ Minificado: ${path.basename(src)} (${reduction}% reduzido)`);
    } catch (err) {
        console.error(`❌ Erro ao minificar ${src}:`, err.message);
        copyFile(src, dest);
    }
}

// Função para minificar CSS
function minifyCSS(content) {
    return content
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/\s+/g, ' ')
        .replace(/\s?([{}:;,])\s?/g, '$1')
        .trim();
}

// Copiar e processar arquivos estáticos
const filesToCopy = [
    'app.js',
    'server.js',
    'package.json'
];

filesToCopy.forEach(file => {
    const src = path.join(SRC_DIR, file);
    const dest = path.join(DIST_DIR, file);
    if (fs.existsSync(src)) {
        // Apenas minificar server.js (não é JSX)
        if (file === 'server.js') {
            minifyJS(src, dest);
        } else {
            copyFile(src, dest);
            console.log(`✅ Copiado: ${file}`);
        }
    }
});

// Processar HTML com CSS inline minificado
const indexPath = path.join(SRC_DIR, 'index.html');
if (fs.existsSync(indexPath)) {
    let html = fs.readFileSync(indexPath, 'utf-8');
    
    // Minificar CSS inline
    html = html.replace(/<style[^>]*>([\s\S]*?)<\/style>/g, (match, content) => {
        const minified = minifyCSS(content);
        return `<style>${minified}</style>`;
    });
    
    fs.writeFileSync(path.join(DIST_DIR, 'index.html'), html);
    console.log(`✅ Processado: index.html`);
}

// Copiar componentes com minificação
const componentsDir = path.join(SRC_DIR, 'components');
if (fs.existsSync(componentsDir)) {
    const files = fs.readdirSync(componentsDir);
    for (const file of files) {
        const src = path.join(componentsDir, file);
        const dest = path.join(DIST_DIR, 'components', file);
        // Componentes são JSX, apenas copiar
        copyFile(src, dest);
        console.log(`✅ Copiado: components/${file}`);
    }
}

// Criar .env.example
const envExample = `PORT=3000
NODE_ENV=production
`;

fs.writeFileSync(path.join(DIST_DIR, '.env.example'), envExample);
console.log(`✅ Criado: .env.example`);

console.log('\n✨ Build completo!');
console.log(`📁 Arquivos em: ${DIST_DIR}`);
console.log(`📦 Pronto para deploy!\n`);
