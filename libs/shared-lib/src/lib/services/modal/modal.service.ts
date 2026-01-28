import {Overlay} from '@angular/cdk/overlay';
import {ComponentPortal, ComponentType} from '@angular/cdk/portal';
import {Injectable, Injector, NgZone, inject} from '@angular/core';
import {
  MODAL_DATA,
  ModalInfoData,
  ModalOptions,
  ModalRef
} from '../../models/modal.models';
import {CmpModalInfoComponent} from '../../components/cmp/modal/modal-info.component';

//WARNING!!!!---->Inject in every microfrontend
@Injectable()
export class ModalService {
  private _overlay = inject(Overlay);
  private _injector = inject(Injector);
  private _zone = inject(NgZone);

  public open = (
    modalComponent: ComponentType<any>,
    config: ModalOptions = new ModalOptions()
  ): void => {
    const options = {...new ModalOptions(), ...config};
    const overlayRef = this._overlay.create({
      hasBackdrop: false,
      disposeOnNavigation: true
    });

    const modalRef = new ModalRef(overlayRef, options);

    const injector = Injector.create({
      parent: this._injector,
      providers: [
        {provide: ModalRef, useValue: modalRef},
        {provide: MODAL_DATA, useValue: config?.data}
      ]
    });

    // Attach component portal to the overlay
    const portal = new ComponentPortal(modalComponent, null, injector);
    overlayRef.attach(portal);

    const rightBarRefSubscription = modalRef
      .afterClosed()
      .subscribe((result) => {
        if (config.callback) {
          config.callback(result);
        }
        rightBarRefSubscription.unsubscribe();
      });
    if (config.changeDetectorRef) {
      this._zone.run(() => {
        config.changeDetectorRef?.detectChanges();
      });
    }
  };

  public openInfo = (
    data: ModalInfoData,
    callback?: (result: any) => void
  ): void => {
    return this.open(CmpModalInfoComponent, {
      data: data,
      callback: callback
    });
  };
}
