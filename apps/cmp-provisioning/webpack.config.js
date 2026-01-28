const {
  shareAll,
  withModuleFederationPlugin
} = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({
  name: 'cmpProvisioning',
  exposes: {
    './Module':'./apps/cmp-provisioning/src/app/provisioning/provisioning.module.ts'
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
