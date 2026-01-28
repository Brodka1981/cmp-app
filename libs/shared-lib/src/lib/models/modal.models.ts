import {OverlayRef} from '@angular/cdk/overlay';
import {ChangeDetectorRef, InjectionToken} from '@angular/core';
import {
  AruButtonInterface,
  kind,
  size,
  skin
} from '@morningstar/morningstar/elements';
import {Observable, Subject} from 'rxjs';

export class ModalOptions {
  public data?: any;
  public changeDetectorRef?: ChangeDetectorRef | null = null;
  public callback?: (data: any) => void;
}

export const MODAL_DATA = new InjectionToken<any>('MODAL_DATA');

export class ModalRef {
  private _afterClosedSubject = new Subject<any>();

  constructor(
    private _overlayRef: OverlayRef,
    public config: ModalOptions
  ) {}

  public close(result?: any) {
    this._overlayRef.dispose();
    this._afterClosedSubject.next(result);
    this._afterClosedSubject.complete();
  }

  public afterClosed(): Observable<any> {
    return this._afterClosedSubject.asObservable();
  }
}

export interface ModalButtonInterface extends AruButtonInterface {
  callback?: () => void;
}

export class ModalButtonGenerator extends Array<ModalButtonInterface> {
  public createButton = (
    text: string,
    id: string,
    skin: Exclude<skin, 'accent'>,
    kind?: kind,
    callback: () => void = () => {},
    disabled = false
  ): ModalButtonGenerator => {
    const button: ModalButtonInterface = {
      id: id,
      text: text,
      callback: callback,
      skin: skin,
      kind: kind,
      disabled: disabled
    };
    this.push(button);
    return this;
  };
  public createPrimaryButton = (
    text: string,
    id: string,
    callback: () => void,
    disabled = false
  ): ModalButtonGenerator => {
    return this.createButton(text, id, 'primary', 'solid', callback, disabled);
  };
  public createUndoButton = (
    text: string,
    id: string,
    callback: () => void = () => {}
  ): ModalButtonGenerator => {
    return this.createButton(text, id, 'primary', 'outline', callback);
  };
}

export interface ModalInfoData {
  header: string;
  title?: string;
  text: string;
  size?: size;
  buttons?: ModalButtonInterface[];
}
