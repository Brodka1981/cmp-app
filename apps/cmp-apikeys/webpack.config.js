const {
  shareAll,
  withModuleFederationPlugin
} = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({
  name: 'cmpApikeys',
  exposes: {
    './Module': './apps/cmp-apikeys/src/app/apikeys/apikeys.module.ts'
  },

  shared: {
    ...shareAll({
      singleton: true,
      strictVersion: true,
      requiredVersion: 'auto'
      // eager: true
    })
  }
});
