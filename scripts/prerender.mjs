import fs from 'node:fs';
import path from 'node:path';

const RAIZ = process.cwd();
const archivoHtml = path.join(RAIZ, 'dist', 'index.html');
const entradaSsr = path.join(RAIZ, 'dist-ssr', 'prerender-entry.js');

if (!fs.existsSync(entradaSsr)) {
  console.error('Falta el bundle de servidor. Ejecuta "vite build --ssr" primero.');
  process.exit(1);
}

const { render } = await import('file://' + entradaSsr.replace(/\\/g, '/'));
const marcado = render('/');

let doc = fs.readFileSync(archivoHtml, 'utf8');
if (!doc.includes('<div id="root"></div>')) {
  console.error('No se encontro el contenedor vacio en dist/index.html.');
  process.exit(1);
}
// Funcion como reemplazo para que los "$" del HTML no se interpreten
doc = doc.replace('<div id="root"></div>', () => '<div id="root">' + marcado + '</div>');

// Inlinea el CSS de la app: elimina un viaje de red que bloquea el primer pintado
const enlace = doc.match(/<link[^>]+rel="stylesheet"[^>]+href="(\/assets\/[^"]+\.css)"[^>]*>/);
if (enlace) {
  const rutaCss = path.join(RAIZ, 'dist', enlace[1]);
  if (fs.existsSync(rutaCss)) {
    const css = fs.readFileSync(rutaCss, 'utf8');
    doc = doc.replace(enlace[0], () => '<style>' + css + '</style>');
    console.log('CSS inlineado: ' + Math.round(css.length / 1024) + ' KB.');
  }
}

fs.writeFileSync(archivoHtml, doc);

console.log('Prerender OK: ' + Math.round(marcado.length / 1024) + ' KB de HTML generados.');
