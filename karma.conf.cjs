// Configuración de Karma + Jasmine para las pruebas unitarias de componentes React.
// Ejecutar con: npm test          (una pasada, Chrome headless, con cobertura)
//               npm run test:watch (modo observación)
const webpack = require('webpack');

module.exports = function (config) {
  config.set({
    frameworks: ['jasmine', 'webpack'],
    files: [{ pattern: 'tests/**/*.spec.js?(x)', watched: false }],
    preprocessors: { 'tests/**/*.spec.js?(x)': ['webpack'] },

    webpack: {
      mode: 'development',
      devtool: 'inline-source-map',
      resolve: { extensions: ['.js', '.jsx'] },
      // import.meta.env (Vite) se transforma a process.env; en el navegador lo definimos vacío
      plugins: [new webpack.DefinePlugin({ 'process.env': JSON.stringify({ MODE: 'test' }) })],
      module: {
        rules: [
          // package.json usa "type": "module": permitir imports sin extensión (como Vite)
          { test: /\.m?jsx?$/, resolve: { fullySpecified: false } },
          {
            test: /\.jsx?$/,
            exclude: /node_modules/,
            use: {
              loader: 'babel-loader',
              options: {
                babelrc: false,
                configFile: false,
                presets: [
                  ['@babel/preset-env', { targets: { chrome: '120' } }],
                  ['@babel/preset-react', { runtime: 'automatic' }]
                ],
                plugins: [
                  'babel-plugin-transform-vite-meta-env',
                  // Instrumenta solo el código de src/ para medir cobertura
                  ['babel-plugin-istanbul', { include: ['src/**'], exclude: ['tests/**'] }]
                ]
              }
            }
          },
          { test: /\.css$/, type: 'asset/source' },
          { test: /\.(png|jpe?g|gif|svg|webp)$/, type: 'asset/resource' }
        ]
      }
    },

    reporters: ['spec', 'coverage'],
    coverageReporter: {
      dir: 'coverage/',
      reporters: [
        { type: 'html', subdir: 'html' },
        { type: 'text-summary' },
        { type: 'text', subdir: '.', file: 'coverage.txt' },
        { type: 'json-summary', subdir: '.', file: 'coverage-summary.json' }
      ]
    },

    browsers: ['ChromeHeadlessNoSandbox'],
    customLaunchers: {
      ChromeHeadlessNoSandbox: { base: 'ChromeHeadless', flags: ['--no-sandbox'] }
    },
    singleRun: true,
    client: { jasmine: { random: false } }
  });
};
