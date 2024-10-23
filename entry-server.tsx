import ReactDOMServer from 'react-dom/server';
// import {
//   AntDThemeProvider,
//   AppRouterProvider,
//   AppThemeProvider,
// } from './providers';

export function render() {
  const html = ReactDOMServer.renderToString(<div className="">SERV</div>);
  return { html };
}
