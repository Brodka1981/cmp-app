import {AfterViewInit, Component, Renderer2, inject} from '@angular/core';
import {LoadScriptService} from 'shared-lib';

@Component({
    selector: 'aru-dashboard-section-script',
    templateUrl: './section-script.component.html',
    styleUrls: ['./section-script.component.scss']
})
export class SectionScriptComponent implements AfterViewInit {
  private renderer = inject(Renderer2);
  private loadScriptService = inject(LoadScriptService);

  ngAfterViewInit() {
    //this.loadScriptCarousel();
    let element = document.getElementById('cmp-carosello');
    const target = document.getElementById('cmp-new-carousel');
    if (element && target) this.renderer.appendChild(target, element);
  }

  loadScriptCarousel() {
    //Call BE per recuperare src!
    const scriptElement = this.loadScriptService.loadJsScript(
      this.renderer,
      'https://admin.services.cloud.it/news/javascript/carosello.js',
      'text/javascript',
      'carousel_script_test'
    );
    scriptElement.onload = (data: any) => {
      let element = document.getElementById('cmp-carosello');
      const target = document.getElementById('cmp-new-carousel');
      if (element && target) this.renderer.appendChild(target, element);
    };
    scriptElement.onerror = () => {
      console.log('Could not load the Carousel Script!');
    };
  }
}
