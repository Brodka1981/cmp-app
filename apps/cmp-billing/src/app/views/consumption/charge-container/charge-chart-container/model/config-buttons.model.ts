export const chartOptions = [
  {
    checked: true,
    type: 'checkbox',
    text: 'BILLING_FILE.BILLING.CHARGE.CHART.TITLE'
  }
];

export const intervalButtons = [
  {
    id: 0,
    type: 'button',
    text: 'BILLING_FILE.BILLING.CHARGE.CHART.FILTERS.LAST_HOUR',
    value: 'H',
    buttonSkin: 'secondary',
    buttonKind: 'outline',
    buttonSize: 'md',
    buttonBorderRadius: '2xs',
    buttonBorderSize: '1'
  },
  {
    id: 1,
    type: 'button',
    text: 'BILLING_FILE.BILLING.CHARGE.CHART.FILTERS.LAST_DAY',
    value: 'D',
    buttonSkin: 'secondary',
    buttonKind: 'outline',
    buttonSize: 'md',
    buttonBorderRadius: '2xs',
    buttonBorderSize: '1'
  },
  {
    id: 2,
    type: 'button',
    text: 'BILLING_FILE.BILLING.CHARGE.CHART.FILTERS.LAST_WEEK',
    value: 'W',
    buttonSkin: 'secondary',
    buttonKind: 'outline',
    buttonSize: 'md',
    buttonBorderRadius: '2xs',
    buttonBorderSize: '1'
  },
  {
    id: 3,
    type: 'button',
    text: 'BILLING_FILE.BILLING.CHARGE.CHART.FILTERS.LAST_MONTH',
    value: 'M',
    buttonSkin: 'secondary',
    buttonKind: 'outline',
    buttonSize: 'md',
    buttonBorderRadius: '2xs',
    buttonBorderSize: '1'
  }
];

export const updateButton = {
  text: 'BILLING.CHARGE.CHART.ACTIONS.UPDATE_DATA',
  skin: 'secondary',
  kind: 'ghost',
  hasBackground: true,
  contentStart: {symbol: 'update', color: 'neutral'}
};

export const handleChartMenu = [
  {
    contentStart: {
      symbol: 'more'
    },
    slot: 'test-slot',
    text: 'BILLING_FILE.BILLING.CHARGE.CHART.ACTIONS.HANDLE_CHARTS',
    skin: 'secondary',
    hasDropdown: true
  }
];
