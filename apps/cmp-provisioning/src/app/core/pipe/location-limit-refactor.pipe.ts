import {Pipe, PipeTransform, inject} from '@angular/core';
import {TranslocoService} from '@ngneat/transloco';
import {TemplateController} from '../../controllers/template-controller/template.controller';

@Pipe({
    name: 'locationLimitRefactor',
    pure: true
})
export class LocationLimitRefactorPipe implements PipeTransform {
  private _translocoService = inject(TranslocoService);
  private _templateController = inject(TemplateController);

  transform(value: string, params: any) {
    if (
      params?.key == 'location-limits' &&
      Array.isArray(params?.limitsForRegion)
    ) {
      const i18nKeys = this._translocoService.getTranslation(
        this._translocoService.getActiveLang()
      );
      const regionsLength = params?.limitsForRegion.length;
      const targetKey = value.replace(/\s/g, '').toUpperCase();
      const translatedValue = i18nKeys[targetKey] ? i18nKeys[targetKey] : value;
      const [prefix, body, concant] = translatedValue.split('|');

      let newValue = prefix;

      params?.limitsForRegion?.forEach(
        ({limit, region}: any, index: number) => {
          const computedBody = this._templateController.interpolateOnTemplate(
            body,
            {
              limit: limit,
              region: region
            }
          );
          if (regionsLength === 1) {
            newValue += `${computedBody}`;
          } else if (regionsLength === 2) {
            newValue += `${
              index === regionsLength - 1
                ? concant + computedBody
                : computedBody
            }`;
          } else {
            newValue += `${
              index === regionsLength - 1
                ? concant + computedBody
                : computedBody.trimEnd() +
                  (index === regionsLength - 2 ? '' : ',')
            }`;
          }
        }
      );
      return `${newValue.trim()}.`;
    } else return value;
  }
}
