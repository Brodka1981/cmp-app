import {ChartCardConfig, ModalConfig} from 'shared-lib';

export interface ChartFilterResponse {
  graphValues: ChartDataResponse[];
  kind: string;
  metadata: {
    table: any;
    graph: {
      categories: Category[];
      currency: string;
    };
  };
  next: any;
  pageOf: string;
  self: string;
  total: number;
  values: any;
}

export type ChartPoint = {
  time: string | null;
  measure: string | null;
};

export interface Category {
  currency: string;
  name: string;
  typologies: Typology[];
}

export interface Typology {
  name: string;
  products: {
    id: string;
    name: string;
  }[];
}

export interface ChartDataResponse {
  name: string;
  data: ChartPoint[];
}

export interface ChartData {
  label: string;
  data: any[];
}

// TODO - Modificare classe
export interface ChartFiltersForm {
  interval: any;
  date: any;
  category: any;
  typology: any;
  products: any[];
  currency: any;
}

export const chartCard: ChartCardConfig = {
  title: 'BILLING_FILE.BILLING.CHARGE.CHART.TITLE',
  modalInfoHeader: 'BILLING_FILE.BILLING.CHARGE.CHART.MODAL.INFO.HEADER',
  modalInfoTitle: 'BILLING_FILE.BILLING.CHARGE.CHART.MODAL.INFO.TITLE',
  modalInfoText: 'BILLING_FILE.BILLING.CHARGE.CHART.MODAL.INFO.TEXT',
  buttons: [
    {
      text: '',
      skin: 'primary',
      hasBackground: true,
      kind: 'ghost',
      contentEnd: {symbol: 'info', color: 'neutral'}
    }
  ]
};
