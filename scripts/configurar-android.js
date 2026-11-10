// Ajusta o projeto Android gerado pelo Capacitor:
//  - grava o ID do app AdMob (lido de www/monetizacao.js) no AndroidManifest
//  - trava o jogo em modo retrato
//  - garante a permissão de cobrança do Google Play
// Pode ser rodado quantas vezes quiser.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const manifestPath = path.join(root, 'android', 'app', 'src', 'main', 'AndroidManifest.xml');
if (!fs.existsSync(manifestPath)) {
  console.error('Projeto Android não encontrado. Rode antes: npm run android:setup');
  process.exit(1);
}

const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'www', 'monetizacao.js'), 'utf8'), sandbox);
const appId = sandbox.window.MONETIZACAO.admob.appId;

let xml = fs.readFileSync(manifestPath, 'utf8');

// 1) ID do app AdMob
const metaRe = /<meta-data\s+android:name="com\.google\.android\.gms\.ads\.APPLICATION_ID"\s+android:value="[^"]*"\s*\/>/;
const meta = `<meta-data android:name="com.google.android.gms.ads.APPLICATION_ID" android:value="${appId}"/>`;
if (metaRe.test(xml)) xml = xml.replace(metaRe, meta);
else xml = xml.replace(/<\/application>/, `    ${meta}\n    </application>`);

// 2) Modo retrato na activity principal
xml = xml.replace(/<activity([^>]*?)android:name="\.MainActivity"([^>]*)>/, (m, a, b) => {
  if (/screenOrientation/.test(m)) return m.replace(/android:screenOrientation="[^"]*"/, 'android:screenOrientation="portrait"');
  return `<activity${a}android:name=".MainActivity"${b} android:screenOrientation="portrait">`;
});

// 3) Permissão de cobrança (compras no app)
if (!xml.includes('com.android.vending.BILLING')) {
  xml = xml.replace(/<application/, '<uses-permission android:name="com.android.vending.BILLING" />\n\n    <application');
}

fs.writeFileSync(manifestPath, xml);
console.log(`AndroidManifest configurado (AdMob app ID: ${appId}, retrato, cobrança).`);
