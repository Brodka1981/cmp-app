import {Injectable, inject} from '@angular/core';
import {ActivatedRouteSnapshot, Resolve, Router} from '@angular/router';
import {EMPTY, catchError, map} from 'rxjs';
import {Typology} from '../../core/models/Typology.model';
import {CatalogueService} from '../../core/services/catalogue-service/catalogue.service';
import * as _ from 'lodash';

@Injectable({
  providedIn: 'root'
})
export class DeploymentResolver implements Resolve<any> {
  private catalogueService = inject(CatalogueService);
  private router = inject(Router);

  resolve(route: ActivatedRouteSnapshot) {
    const typologyId = route.paramMap.get('typologyId') ?? '';
    const categoryId = route.paramMap.get('categoryId') ?? '';
    const categories = this.catalogueService.categories;
    if (
      categoryId === 'soon' &&
      (typologyId === 'cloud-server' || typologyId === '')
    )
      return true;
    if (categories && categories[categoryId]) {
      return this.checkDeployment(
        categories[categoryId],
        categoryId,
        typologyId
      );
    } else {
      return this.catalogueService.getAllTypologies().pipe(
        map((typologies: Typology[]) => {
          this.catalogueService.setTypologies(typologies);
          let groupedCategory = _.groupBy(typologies, 'categoryId');
          typologies = typologies
            .filter(
              (t: Typology) =>
                this.checkOtherCategories(t, categoryId, groupedCategory) ||
                t.categoryId === categoryId
            )
            .filter(Boolean);
          if (!typologies.length) {
            this.router.navigate(['/not-available']);
            return EMPTY;
          } else {
            this.catalogueService.setCategories(groupedCategory);
            return this.checkDeployment(typologies, categoryId, typologyId);
          }
        }),
        catchError(() => {
          this.router.navigate(['/not-available']);
          return EMPTY;
        })
      );
    }
  }

  checkOtherCategories(t: Typology, categoryId: string, groupedCategory: any) {
    if (!_.isEmpty(t?.otherCategories)) {
      if (t.otherCategories) {
        t.otherCategories.forEach((catId: string) => {
          groupedCategory[catId].push(t);
        });
        return t.otherCategories.find((catId: string) => catId === categoryId);
      } else return false;
    } else return false;
  }

  checkDeployment(
    typologies: Typology[],
    categoryId: string,
    typologyId: string
  ) {
    if (typologyId) {
      if (
        typologies.find(
          (typology: Typology) =>
            typology.id === typologyId && !typology.enableGuard
        )
      )
        return true;
      else this.router.navigate(['/not-available']);
      return true;
    } else {
      return true;
    }
  }
}
