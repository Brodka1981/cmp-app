import {CurrencyFormatUtils} from './utils/currencyFormat.utils';
import {DateHelper} from './utils/dateHelper';
import {DatetimeUtils} from './utils/datetime.utils';
import {ScrollHelper} from './utils/scrollHelper';
import {CustomTranspilerResolver} from './utils/translocoHelper';

export class Utils {
  static readonly DatetimeUtils = DatetimeUtils;
  static readonly DateHelper = DateHelper;
  static readonly CurrencyFormatUtils = CurrencyFormatUtils;
  static readonly ScrollHelper = ScrollHelper;
  static readonly TranslocoHelper = CustomTranspilerResolver;
}
