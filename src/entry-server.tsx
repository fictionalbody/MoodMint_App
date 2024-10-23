import React from 'react';
import ReactDOMServer from 'react-dom/server';

export function render() {
  const html = ReactDOMServer.renderToString(
    <React.StrictMode>
      <div>Server</div>
    </React.StrictMode>
  );
  return { html };
}
