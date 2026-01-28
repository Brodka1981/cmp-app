import {Overlay, OverlayRef} from '@angular/cdk/overlay';
import {ComponentPortal} from '@angular/cdk/portal';
import {inject, Injectable} from '@angular/core';
import {defer, NEVER} from 'rxjs';
import {finalize, share} from 'rxjs/operators';
import {LoaderComponent} from '../../components/loader/loader.component';

@Injectable()
export class LoaderService {
  private overlay = inject(Overlay);
  private overlays = new Map<string, OverlayRef>();
  public readonly spinner$ = defer(() => {
    this.show();
    return NEVER.pipe(finalize(() => this.hide()));
  }).pipe(share());

  public show(
    id: string = 'loader',
    message?: string,
    description?: string
  ): void {
    const overlayRef = this.overlay.create();
    const loader = overlayRef.attach(new ComponentPortal(LoaderComponent));
    if (message) loader.instance.message = message;
    if (description) {
      loader.instance.description = description;

      loader.changeDetectorRef.markForCheck();
    }

    this.overlays.set(id, overlayRef);
  }

  public hide(id: string = 'loader'): void {
    const overlayRef = this.overlays.get(id);
    if (overlayRef) {
      overlayRef.dispose();
    }
    this.overlays.delete(id);
  }
}
