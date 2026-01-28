import {
  ChangeDetectorRef,
  OnDestroy,
  Pipe,
  PipeTransform,
  inject
} from '@angular/core';
import {TranslocoService} from '@ngneat/transloco';
import * as _ from 'lodash';
import {Subscription} from 'rxjs';

@Pipe({
  name: 'translocoTrimUppercase',
  pure: false
})
export class TranslocoTrimUppercasePipe implements PipeTransform, OnDestroy {
  private _translocoService = inject(TranslocoService);
  private _cdr = inject(ChangeDetectorRef);

  private _subscription?: Subscription;

  private _originValue: any;

  private _lastValue: any;
  ngOnDestroy(): void {
    if (this._subscription) {
      this._subscription.unsubscribe();
    }
  }
  /** Pipe che consente la ricerca, ed eventualmente la restituzione del rispettivo valore,
   * di una chiave all'interno del JSON delle lingue eseguendo prima la rimozione degli spazi e poi un UpperCase della stessa.
   *
   * E' utile nel caso in cui la label sia costruita dinamicamente tramite una concatenazione di piu variabili scritte in lowerCase.
   * @example
   * FROM: PROVISIONING_FILE.PROVISIONING.LOCATIONS.ITBG-Bergamo.SUMMARY_LABEL
   * TO: PROVISIONING_FILE.PROVISIONING.LOCATIONS.ITBG-BERGAMO.SUMMARY_LABEL
   *
   * @example // con trim
   * FROM: PROVISIONING_FILE.PROVISIONING.LOCATIONS.FRPA-Paris Saint-Denis.SUMMARY_LABEL
   * TO: PROVISIONING_FILE.PROVISIONING.LOCATIONS.FRPA-PARISSAINT-DENIS.SUMMARY_LABEL
   */
  transform(value: any, ...args: any[]): any {
    if (!this._subscription) {
      this.checkValueToUpdate(value, args);
    } else {
      // necessary when the componenet injects a new array
      if (!_.isEqual(value, this._originValue)) {
        this._subscription.unsubscribe();
        this.checkValueToUpdate(value, args);
      }
    }
    return this._lastValue;
  }

  private checkValueToUpdate(value: any, newArgs: any) {
    this._originValue = value;
    this._subscription = this._translocoService.langChanges$.subscribe(() => {
      this.updateValue(value, newArgs);
    });
  }

  private updateValue(value: any, properties: any[]) {
    let ret: any = '';
    if (value != null) {
      const translationKeys = this._translocoService.getTranslation(
        this._translocoService.getActiveLang()
      );
      const cleanedValue = value.toString().replace(/\s/g, '').toUpperCase();
      const newValue = translationKeys[cleanedValue] ? cleanedValue : value;
      ret = this._translocoService.translate(newValue, properties[0]);
    }
    this._lastValue = ret;
    this._cdr.markForCheck();
  }
}
