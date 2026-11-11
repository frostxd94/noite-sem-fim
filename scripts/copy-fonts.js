// Copia as fontes pixeladas (licença OFL) do node_modules para www/fonts,
// para o jogo funcionar offline dentro do app.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const out = path.join(root, 'www', 'fonts');
fs.mkdirSync(out, { recursive: true });

const wanted = [
  { pkg: '@fontsource/pixelify-sans', match: /pixelify-sans-latin-400-normal\.woff2$/, as: 'pixelify-400.woff2' },
  { pkg: '@fontsource/pixelify-sans', match: /pixelify-sans-latin-700-normal\.woff2$/, as: 'pixelify-700.woff2' },
  // Números do jogo (o 3 e o 8 ficam bem diferentes): ver o script no topo do www/index.html
  { pkg: '@fontsource/jersey-10', match: /jersey-10-latin-400-normal\.woff2$/, as: 'jersey10.woff2' },
  // Fonte do COMBO (estilo fliperama 8-bit)
  { pkg: '@fontsource/press-start-2p', match: /press-start-2p-latin-400-normal\.woff2$/, as: 'pressstart2p.woff2' },
];

let ok = true;
for (const w of wanted) {
  const dir = path.join(root, 'node_modules', w.pkg, 'files');
  if (!fs.existsSync(dir)) { console.error(`Pacote ${w.pkg} não encontrado. Rode "npm install".`); ok = false; continue; }
  const file = fs.readdirSync(dir).find(f => w.match.test(f));
  if (!file) { console.error(`Arquivo de fonte não encontrado em ${dir}`); ok = false; continue; }
  fs.copyFileSync(path.join(dir, file), path.join(out, w.as));
  console.log(`Fonte copiada: ${w.as}`);
}
process.exit(ok ? 0 : 1);
