import {loadRemoteModule} from '@angular-architects/module-federation';
import {
  Component,
  ComponentRef,
  Input,
  OnInit,
  ViewChild,
  ViewContainerRef,
  inject
} from '@angular/core';
import {ManifestService} from 'shared-lib';

@Component({
  selector: 'aru-dynamic-mfe-loader',
  templateUrl: './dynamic-mfe-loader.component.html',
  styleUrls: ['./dynamic-mfe-loader.component.scss'],
  standalone: false
})
export class DynamicMfeLoaderComponent implements OnInit {
  private manifestService = inject(ManifestService);

  @Input() index!: number;
  @Input() fieldset: any;

  @ViewChild('mfeHost', {read: ViewContainerRef})
  viewContainer!: ViewContainerRef;

  loadError = false;

  loader = true;
  ngOnInit() {
    if (this.fieldset?.app && this.fieldset?.component) this.loadMicroFe();
  }

  async loadMicroFe(): Promise<void> {
    const manifest = this.manifestService.getManifest();
    const mfeConfig = manifest[this.fieldset?.app];
    await loadRemoteModule({
      type: 'module',
      remoteEntry: mfeConfig.remoteEntry,
      exposedModule: `./${this.fieldset?.module ?? 'Component'}`
    })
      .then((m) => {
        this.viewContainer.clear();
        const compRef: ComponentRef<any> = this.viewContainer.createComponent(
          m[`${this.fieldset?.component}Component`]
        );
        // se necessario passare qui eventuali dati.
        // NON utilizzare dei parametri specifici del componente
        // perchè variano da componente a componente
        compRef.instance.data = this.fieldset.data;

        this.loader = false;
        this.loadError = false;
      })
      .catch((m) => {
        this.loader = false;
        this.loadError = true;
      });
  }
}
