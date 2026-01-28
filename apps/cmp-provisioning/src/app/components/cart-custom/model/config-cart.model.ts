export const tableCartCreate = {
  idTemplate: 'cartTable',
  api: {
    endpoint: '',
    parameters: {
      page: 0,
      limit: 8,
      filters: [],
      orders: [],
      search: ''
    }
  },
  filters: {
    data: [],
    search: {
      keys: []
    }
  },
  multipleActions: [],
  excelOptions: {
    rows: [],
    columns: []
  },
  actions: [],
  columns: [
    {
      label: 'PROVISIONING.CART.COLUMN_NAME',
      flexGrow: 2,
      width: 120,
      frozenLeft: true,
      frozenRight: false,
      key: 'name',
      sort: false,
      type: 'default',
      show: {
        value: true,
        disabled: true
      },
      tags: [],
      more: []
    },
    {
      label: 'PROVISIONING.CART.COLUMN_QUANTITY',
      flexGrow: 2,
      width: 100,
      frozenLeft: false,
      frozenRight: false,
      key: 'quantity',
      sort: false,
      type: 'cartQuantity',
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: []
    },
    {
      label: 'PROVISIONING.CART.COLUMN_PRICING',
      flexGrow: 2,
      width: 120,
      frozenLeft: false,
      frozenRight: false,
      key: 'pricing',
      sort: false,
      type: 'default',
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: [],
      optionsType: {
        crowdinBase: 'PROVISIONING_FILE.PROVISIONING.CART.PRICING_VALUE'
      }
    },
    {
      label: 'PROVISIONING.CART.COLUMN_UNITPRICE',
      flexGrow: 2,
      width: 120,
      frozenLeft: false,
      frozenRight: false,
      key: 'unitPrice',
      sort: false,
      type: 'currency',
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: [],
      optionsType: {currency: 'currency'}
    },
    {
      label: 'PROVISIONING.CART.COLUMN_TOTALPRICE',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'totalPrice',
      sort: false,
      type: 'currency',
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: [],
      optionsType: {currency: 'currency'}
    }
  ]
};

export const tableCartEdit = {
  idTemplate: 'cartTable',
  api: {
    endpoint: '',
    parameters: {
      page: 0,
      limit: 8,
      filters: [],
      orders: [],
      search: ''
    }
  },
  filters: {
    data: [],
    search: {
      keys: []
    }
  },
  multipleActions: [],
  excelOptions: {
    rows: [],
    columns: []
  },
  actions: [],
  columns: [
    {
      label: 'PROVISIONING.CART.COLUMN_NAME',
      flexGrow: 2,
      width: 120,
      frozenLeft: true,
      frozenRight: false,
      key: 'name',
      sort: false,
      type: 'default',
      show: {
        value: true,
        disabled: true
      },
      tags: [],
      more: []
    },
    {
      label: 'PROVISIONING.CART.COLUMN_QUANTITY',
      flexGrow: 2,
      width: 100,
      frozenLeft: false,
      frozenRight: false,
      key: 'quantity',
      sort: false,
      type: 'cartQuantity',
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: []
    },
    {
      label: 'PROVISIONING.CART.COLUMN_PRICING',
      flexGrow: 2,
      width: 150,
      frozenLeft: false,
      frozenRight: false,
      key: 'pricing',
      sort: false,
      type: 'default',
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: [],
      optionsType: {
        crowdinBase: 'PROVISIONING_FILE.PROVISIONING.CART.PRICING_VALUE'
      }
    },
    {
      label: 'PROVISIONING.CART.COLUMN_UNITPRICE',
      flexGrow: 2,
      width: 120,
      frozenLeft: false,
      frozenRight: false,
      key: 'unitPrice',
      sort: false,
      type: 'currency',
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: [],
      optionsType: {currency: 'currency'}
    },
    {
      label: 'PROVISIONING.CART.COLUMN_TOTALPRICE',
      description: 'PROVISIONING.CART.COLUMN_PRE_EDIT',
      flexGrow: 2,
      width: 140,
      frozenLeft: false,
      frozenRight: false,
      key: 'totalPrice',
      sort: false,
      type: 'currency',
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: [],
      optionsType: {currency: 'currency'}
    },
    {
      label: 'PROVISIONING.CART.COLUMN_TOTALPRICE',
      description: 'PROVISIONING.CART.COLUMN_POST_EDIT',
      flexGrow: 2,
      width: 140,
      frozenLeft: false,
      frozenRight: false,
      key: 'editPrice', //Dopo mod BE inserire editPrice
      sort: false,
      type: 'currency',
      show: {
        value: true,
        disabled: false
      },
      tags: [],
      more: [],
      optionsType: {currency: 'currency'}
    }
  ]
};
