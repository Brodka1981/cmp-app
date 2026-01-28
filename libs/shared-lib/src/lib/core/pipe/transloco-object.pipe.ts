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
import {TObjectParam, TObjectParams} from '../../models/common.models';

@Pipe({
    name: 'translocoObject',
    pure: false
})
export class TranslocoObjectPipe implements PipeTransform, OnDestroy {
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

  transform(value: any, ...args: TObjectParams[] | string[]): any {
    const newArgs = this.normalizeArgs(args);

    if (!this._subscription) {
      this.checkValueToUpdate(value, newArgs);
    } else {
      // necessary when the componenet injects a new array
      if (!_.isEqual(value, this._originValue)) {
        this._subscription.unsubscribe();
        this.checkValueToUpdate(value, newArgs);
      }
    }
    return this._lastValue;
  }

  private checkValueToUpdate(value: any, newArgs: TObjectParams[]) {
    this._originValue = value;
    this._subscription = this._translocoService.langChanges$.subscribe(() => {
      this.updateValue(value, newArgs);
    });
  }

  private normalizeArgs(args: TObjectParams[] | string[]): TObjectParams[] {
    const ret: TObjectParams[] = [];
    for (let i = 0; i < args.length; i++) {
      if (typeof args[i] !== 'object') {
        let newValue = <any>{};
        const propName = <string>args[i];
        newValue[propName] = [];
        ret.push(<TObjectParams>newValue);
      } else {
        ret.push(<TObjectParams>args[i]);
      }
    }

    return ret;
  }

  private updateValue(value: any, properties: TObjectParams[]) {
    let ret: any;
    if (Array.isArray(value)) {
      ret = [];
      for (let i = 0; i < value.length; i++) {
        const item = value[i];
        ret.push(this.transformSingleObject(item, properties));
      }
    } else {
      ret = this.transformSingleObject(value, properties);
    }
    this._lastValue = ret;
    this._cdr.markForCheck();
  }

  private transformSingleObject(value: any, properties: TObjectParam[]): any {
    for (let i = 0; i < properties.length; i++) {
      const property = properties[i];
      Object.keys(property).forEach((prop) => {
        const propParts = prop.split('.');
        let newValue = value;
        for (let x = 0; x < propParts.length; x++) {
          const propPart = propParts[x];
          newValue = newValue[propPart];
        }
        if (newValue != null) {
          // checks if the value is a possible concatenation of two values ​​and if it exists in the language file
          // es.
          // prefix -> PROVISIONING_FILE.PROVISIONING.MANAGE.NETWORKING.SECURITY_GROUP.RULES.SPEC.COMMONS.FORM_FIELDS.PORT.OPTIONS
          // suffix -> Custom
          // PROVISIONING_FILE.PROVISIONING.MANAGE.NETWORKING.SECURITY_GROUP.RULES.SPEC.COMMONS.FORM_FIELDS.PORT.OPTIONS.Custom

          const translationKeys = this._translocoService.getTranslation(
            this._translocoService.getActiveLang()
          );
          const cleanedValue = newValue.replace(/\s/g, '').toUpperCase();
          const newRowValue = translationKeys[cleanedValue]
            ? cleanedValue
            : newValue;
          newValue = this._translocoService.translate(
            newRowValue,
            property[prop]
          );
        }
        value = this.setProperty(value, prop, newValue);
      });
    }

    return value;
  }

  private setProperty = (obj: any, path: string, value: any): any => {
    const [head, ...rest] = path.split('.');

    return {
      ...obj,
      [head]: rest.length
        ? this.setProperty(obj[head], rest.join('.'), value)
        : value
    };
  };
}
