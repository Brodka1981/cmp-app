import {
  ChangeDetectorRef,
  OnDestroy,
  Pipe,
  PipeTransform,
  inject
} from '@angular/core';
import {TranslocoService} from '@ngneat/transloco';
import {Subscription} from 'rxjs';

@Pipe({
    name: 'translocoError',
    pure: false
})
export class TranslocoErrorPipe implements PipeTransform, OnDestroy {
  private _translocoService = inject(TranslocoService);
  private _cdr = inject(ChangeDetectorRef);

  private _subscription?: Subscription;
  private _lastId?: Date;
  private _lastMessage: string = '';

  ngOnDestroy(): void {
    if (this._subscription) {
      this._subscription.unsubscribe();
    }
  }

  transform(value: any): any {
    if (value && Array.isArray(value)) {
      let concatMessage = '';
      if (!value.length) {
        return concatMessage;
      }
      for (const el of value) {
        this.updateValue(el);
        concatMessage += this._lastMessage + '\n';
      }
      return concatMessage;
    }

    if (!this._subscription) {
      this._subscription = this._translocoService.langChanges$.subscribe(() => {
        this.updateValue(value);
      });
    }
    if (value?.id != this._lastId) {
      this.updateValue(value);
    }
    return this._lastMessage;
  }

  private updateValue(value?: any) {
    if (value != null) {
      if (value.length === 0) {
        this._lastMessage = '';
        return;
      }
      if (value?.fieldName) {
        value.params['fieldName'] = value.translateField
          ? this._translocoService.translate(value.fieldName)
          : value.fieldName;
      } else {
        value.params['fieldName'] = '';
      }
      this._lastMessage = this._translocoService.translate(
        value.error,
        value.params
      );
    } else {
      this._lastMessage = '';
    }
    this._lastId = value?.id;
    this._cdr.markForCheck();
  }
}
