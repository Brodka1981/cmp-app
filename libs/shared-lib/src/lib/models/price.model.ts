export type ContentPrice = {
  prefix: string;
  price: {
    value: number;
    currency: string;
    isBold: boolean;
    isTitle: string;
    isLineThrough: boolean;
    lineColor: string;
  };
  suffix: string;
  color: string;
  size: string;
  isBold: boolean;
  slot: string;
};
