import {Injectable, OnInit, Renderer2, inject} from '@angular/core';
import {DOCUMENT} from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class LoadScriptService {
  private document = inject<Document>(DOCUMENT);

  public loadJsScript(
    renderer: Renderer2,
    src: string,
    type: string = 'text/javascript',
    id?: string
  ): HTMLScriptElement {
    const script = renderer.createElement('script');
    script.src = src;
    script.id = id || src;
    script.type = type;
    renderer.appendChild(this.document.body, script);
    return script;
  }

  public loadJsScriptText(
    renderer: Renderer2,
    text: any,
    id: string,
    type: string = 'text/javascript'
  ): void {
    const script = renderer.createElement('script');
    script.innerHTML = text;
    script.id = id;
    script.type = type;
    renderer.appendChild(this.document.body, script);
  }

  public removeScript(renderer: Renderer2, id: string) {
    const scripts = document.getElementsByTagName('script');
    if (scripts) {
      for (let i = 0; i < scripts.length; i++) {
        if (scripts[i].id === id) {
          // @ts-ignore
          scripts[i].parentNode.removeChild(scripts[i]);
        }
      }
    }
  }
}
