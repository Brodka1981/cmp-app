const {
  shareAll,
  withModuleFederationPlugin
} = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({
  name: 'cmpBilling',
  exposes: {
    './Module': './apps/cmp-billing/src/app/billing/billing.module.ts',
    './Component': './apps/cmp-billing/src/app/billing/billing.component.ts',
    './ComponentChargeDetail': './apps/cmp-billing/src/app/views/consumption/charge-container/charge-detail-container/charge-detail-container.component.ts'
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
