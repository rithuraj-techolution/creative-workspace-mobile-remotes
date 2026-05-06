const path = require('path');

const Repack = require('@callstack/repack');

module.exports = env => ({
  context: __dirname,
  mode: env.mode,
  output: {
    publicPath: 'http://localhost:9001/ios/',
    uniqueName: 'payments',
  },

  entry: './index.js',

  resolve: {
    ...Repack.getResolveOptions(),

    alias: {
      '@module-federation/error-codes/browser': path.resolve(
        __dirname,
        'node_modules/@module-federation/error-codes/dist/browser.cjs',
      ),

      '@module-federation/runtime/helpers': path.resolve(
        __dirname,
        'node_modules/@module-federation/runtime/dist/helpers.cjs',
      ),
    },
  },

  module: {
    rules: [
      {
        test: /\.[jt]sx?$/,
        include: [
          /node_modules[\/\\]react-native/,
          /node_modules[\/\\]@react-native/,
          __dirname,
        ],

        use: {
          loader: 'babel-loader',

          options: {
            presets: ['module:@react-native/babel-preset'],
          },
        },
      },

      ...Repack.getAssetTransformRules(),
    ],
  },

  plugins: [
    new Repack.RepackPlugin(),

    new Repack.plugins.ModuleFederationPluginV2({
      name: 'payments',
      
      filename: 'payments.container.bundle',

      exposes: {
        './App': './src/PaymentsRemote',
      },
      dts: false,
      shared: {
        react: {
          singleton: true,
          eager: true,
        },

        'react-native': {
          singleton: true,
          eager: true,
        },
      },
    }),
  ],
});