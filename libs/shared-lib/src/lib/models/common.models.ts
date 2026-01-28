import {
  GtmEnvironment,
  GtmEvent,
  GtmPlatform,
  GtmType
} from '../core/enums/google-tag-manager.enum';

export type TObjectParam = {[name: string]: any};

export type TObjectParams = {[name: string]: TObjectParam[]};

export interface GoogleTagManagerEvent {
  event: GtmEvent;
  ecommerce?: GtmEcommerce;
  link_text?: string;
  link_url?: string;
  type: GtmType;
  name?: string;
  description?: string;
  index?: string;
  value?: any;
  action?: string;
}

export interface GtmEcommerce {
  currency?: any;
  value?: number;
  transaction_id?: string;
  items?: GtmEcommerceItems[];
}

export interface GtmEcommerceItems {
  item_name?: string;
  item_id?: string;
  price?: number;
  quantity?: number;
}
