import {NgModule} from '@angular/core';
import {
  DefaultTranspiler,
  TRANSLOCO_CONFIG,
  TRANSLOCO_LOADER,
  TRANSLOCO_TRANSPILER,
  TranslocoModule,
  translocoConfig
} from '@ngneat/transloco';
import {Utils} from 'shared-lib';
import {CmpTranslocoHttpLoader} from './core/services/cmp-http-transloco-http-loader';

@NgModule({
  exports: [TranslocoModule],
  providers: [
    DefaultTranspiler,
    {
      provide: TRANSLOCO_CONFIG,
      useValue: translocoConfig({
        availableLangs: ['en', 'it', 'zu_it'],
        defaultLang: 'it',
        reRenderOnLangChange: true,
        prodMode: true
      })
    },
    {
      provide: TRANSLOCO_LOADER,
      useClass: CmpTranslocoHttpLoader
    },
    {
      provide: TRANSLOCO_TRANSPILER,
      useClass: Utils.TranslocoHelper
    },
    {
      provide: 'MismatchCharacterResolver', // ====> The function name used in the translation
      useClass: Utils.TranslocoHelper
    }
  ]
})
export class TranslocoRootModule {}
