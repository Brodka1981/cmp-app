import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  inject
} from '@angular/core';
import {UntypedFormArray} from '@angular/forms';
import {WidgetController} from '@/apps/cmp-provisioning/src/app/controllers/widget-controller/widget.controller';
import {DynamicService} from '@/apps/cmp-provisioning/src/app/core/services/dynamic-service/dynamic.service';
import { TemplateController } from '../../../controllers/template-controller/template.controller';
import { TranslocoService } from '@ngneat/transloco';
import * as _ from 'lodash';

@Component({
  selector: 'aru-dynamic-container-card',
  templateUrl: './dynamic-container-card.component.html',
  styleUrls: ['./dynamic-container-card.component.scss'],
  standalone: false
})
export class DynamicContainerCardComponent implements OnInit {
  private widgetController = inject(WidgetController);
  private dynamicService = inject(DynamicService);
  private templateController = inject(TemplateController);
  private translocoService = inject(TranslocoService);

  @Input() index!: number;
  @Input() fieldset: any;
  @Input() formArray: UntypedFormArray | null = null;
  @Output() outputEvent = new EventEmitter();
  loader = false;
  switchComponent:boolean = false
  widgetToShow: any[] = [];
  tempCards: string;

  ngOnInit() {
    this.initCards();
  }

  initCards() {
    if (this.fieldset.api) {
      this.getCardsFromService();
    }
  }

  async getCardsFromService() {
    this.loader = true;
    const {service, verb, url, model} = this.fieldset.api;
    const urlUpdated = await this.widgetController.setUrlGetDataRequest(
      url,
      this.fieldset.observe
      //observedValue
    );
    this.dynamicService
      .dynamicAction(service, verb, urlUpdated, false)
      .subscribe({
        next: (data) => {
          if (data) {
            if (this.fieldset.datasourceCard) {
              //set datasource on cards
              this.fieldset.data.forEach((obj: any, index: number) => {
                obj = {...obj, datasource: data};
                if (obj.bodyCustom?.widget) {
                  obj.bodyCustom?.widget.forEach((layout: any) => {
                    if (layout.model) {
                      const params =
                        this.templateController.interpolateOnTemplate(
                          layout.model,
                          obj.datasource
                        );
                      Object.entries(params).forEach(([key, value]) => {
                        if (value === 'null') value = null;
                        layout[key] = value;
                      });
                    }
                  });
                }
              });
            } else this.fieldset.data = data;

            this.initSwitchButtons(this.fieldset.data);
            this.loader = false;
          }
        },
        error: (e) => {
          this.loader = false;
        }
      });
  }
  private initSwitchButtons(arrayCards: any[]) {
    let switchFunction = false;
    arrayCards.forEach((card: any, index: number) => {
      if (card.footerButtons) {
        card?.footerButtons.map((btn: any, i: number) => {
          const language = this.translocoService.getActiveLang();
          btn.text = this.translocoService.translate(btn.text, {}, language);
          if (btn.type === 'switchFunction') {
            if (btn?.switchFunction?.text)
              btn.switchFunction.text = this.translocoService.translate(
                btn.switchFunction.text,
                {},
                language
              );
            btn.id = `switchFunction_${btn.id}-${index}`;
            switchFunction = true;
            this.widgetToShow = btn?.widget?.length
              ? this.widgetToShow.concat(btn.widget)
              : this.widgetToShow;
          }
        });
      }
    });
    if (switchFunction) this.tempCards = JSON.stringify(arrayCards);
  }

  handleSubmitButton(action: any, obj: any) {
    if (action.id.includes('switchFunction'))
      [this.fieldset.data, this.widgetToShow] = this.getButtons(
        action,
        this.fieldset.data
      );
    if (!action.id.includes('dynamic-btn-'))
      this.outputEvent.emit({action, obj});
  }

  handleInfoClick(action: any, obj: any) {
    if (obj?.infoClick) {
      const external = obj.infoClick?.external;
      const href = obj.infoClick?.href;
      const openTarget = obj.infoClick?.openTarget;
      if (external) window.open(href, openTarget);
      else this.widgetController.emitAction$.next(obj?.infoClick);
    }
  }

  emitAction(btn: any) {
    if (btn.href) window.open(btn.href, '_blank');
    if (btn.action) this.outputEvent.emit(btn.actions);
    else this.outputEvent.emit({action: btn});
  }

  getButtons(button: any, cards: any) {
    const idArray = button.id.split('-');
    this.widgetToShow = [];

    let widgetToShow: any[] = [];
    cards = JSON.parse(this.tempCards);
    cards.forEach((card: any, index: number) => {
      if (card?.footerButtons) {
        card?.footerButtons.forEach((btn: any) => {
          if (idArray[1] == index && btn.id === button.id) {
            btn.switchFunction.id = `switchFunction_${btn.switchFunction.id}-${index}`;
            btn = this.setSwitchFunctionButton(btn, btn.switchFunction);
          }
          widgetToShow = widgetToShow.concat(btn.widget);
        });
      }
    });
    return [cards, widgetToShow];
  }

  private setSwitchFunctionButton(
    originalButton: any,
    switchFunctionButton: any
  ) {
    Object.keys(switchFunctionButton).forEach((key: string) => {
      originalButton[key] = switchFunctionButton[key];
    });
    originalButton.widget = switchFunctionButton.widget || [];
    return originalButton;
  }
}
