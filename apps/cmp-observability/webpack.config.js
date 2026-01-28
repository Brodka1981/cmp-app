const {
    shareAll,
    withModuleFederationPlugin
  } = require('@angular-architects/module-federation/webpack');

  module.exports = withModuleFederationPlugin({
    name: 'cmpObservability',
    exposes: {
      './Module': './apps/cmp-observability/src/app/observability/observability.module.ts',
      './Component': './apps/cmp-observability/src/app/observability/observability.component.ts'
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
