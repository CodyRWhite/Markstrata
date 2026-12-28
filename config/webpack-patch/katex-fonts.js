'use strict';

const path = require('path');

/*
 * SPFx resolves url() in a stylesheet as a module request, so KaTeX's own
 * `url(fonts/KaTeX_*.woff2)` lines do not resolve and the build fails. The
 * fonts ship inside the solution rather than coming from a CDN, so the alias
 * points those requests back at the package they belong to.
 */
module.exports = (webpackConfig) => {
  webpackConfig.resolve = webpackConfig.resolve || {};
  webpackConfig.resolve.alias = Object.assign({}, webpackConfig.resolve.alias, {
    fonts: path.resolve(__dirname, '..', '..', 'node_modules', 'katex', 'dist', 'fonts')
  });
  return webpackConfig;
};
