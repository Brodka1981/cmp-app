import {Option} from './chart.models';

export const sizeRadioOptionsLDefault: Option[] = [
  {
    id: 0,
    text: 'SHELL_FILE.COMPONENTS.CHART.ACTIONS.SIZE.SMALL',
    checked: false,
    value: '4'
  },
  {
    id: 1,
    text: 'SHELL_FILE.COMPONENTS.CHART.ACTIONS.SIZE.MEDIUM',
    checked: false,
    value: '6'
  },
  {
    id: 2,
    text: 'SHELL_FILE.COMPONENTS.CHART.ACTIONS.SIZE.LARGE',
    checked: true,
    value: '12'
  }
];
export const sizeRadioOptionsSDefault: Option[] = [
  {
    id: 0,
    text: 'SHELL_FILE.COMPONENTS.CHART.ACTIONS.SIZE.SMALL',
    checked: true,
    value: '4'
  },
  {
    id: 1,
    text: 'SHELL_FILE.COMPONENTS.CHART.ACTIONS.SIZE.MEDIUM',
    checked: false,
    value: '6'
  },
  {
    id: 2,
    text: 'SHELL_FILE.COMPONENTS.CHART.ACTIONS.SIZE.LARGE',
    checked: false,
    value: '12'
  }
];

export const actionsChartMenu = [
  {
    contentStart: {
      symbol: 'more'
    },
    slot: 'test-slot',
    text: '',
    skin: 'secondary',
    hasDropdown: true
  }
];
