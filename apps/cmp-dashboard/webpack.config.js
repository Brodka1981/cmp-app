const {
  shareAll,
  withModuleFederationPlugin
} = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({
  name: 'cmpDashboard',
  exposes: {
    './Module': './apps/cmp-dashboard/src/app/dashboard/dashboard.module.ts'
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
