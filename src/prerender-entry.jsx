import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppShell, Providers } from './App';

/** Genera el HTML de una ruta para inyectarlo en dist/index.html. */
export function render(url) {
  return renderToString(
    <Providers>
      <StaticRouter location={url}>
        <AppShell />
      </StaticRouter>
    </Providers>
  );
}
