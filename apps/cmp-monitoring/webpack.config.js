const {
    shareAll,
    withModuleFederationPlugin
  } = require('@angular-architects/module-federation/webpack');

  module.exports = withModuleFederationPlugin({
    name: 'cmpMonitoring',
    exposes: {
      './Module': './apps/cmp-monitoring/src/app/monitoring/monitoring.module.ts',
      './Component': './apps/cmp-monitoring/src/app/monitoring/monitoring.component.ts'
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
