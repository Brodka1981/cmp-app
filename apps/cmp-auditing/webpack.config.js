const {
  shareAll,
  withModuleFederationPlugin
} = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({
  name: 'cmpAuditing',
  exposes: {
    './Module': './apps/cmp-auditing/src/app/auditing/auditing.module.ts',
    './Component': './apps/cmp-auditing/src/app/auditing/auditing.component.ts',
    './ComponentChargeDetail': './apps/cmp-auditing/src/app/views/resource-container/resource-container/resource-detail-container/resource-detail-container.component.ts'
  },

  shared: {
    ...shareAll({
      singleton: true,
      strictVersion: true,
      requiredVersion: 'auto',

      // eager: true
    })
  }
});
