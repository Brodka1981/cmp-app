import {Injectable, inject} from '@angular/core';
import {ActivatedRouteSnapshot, Resolve, Router} from '@angular/router';
import {EMPTY, Observable, catchError, map} from 'rxjs';

import {Typology} from '../../core/models/Typology.model';
import {CatalogueService} from '../../core/services/catalogue-service/catalogue.service';
import * as _ from 'lodash';

@Injectable({
  providedIn: 'root'
})
export class DeploymentTypologiesResolver implements Resolve<any> {
  private catalogueService = inject(CatalogueService);
  private router = inject(Router);

  resolve(route: ActivatedRouteSnapshot): Observable<any> | Typology[] {
    const categoryId = route.paramMap.get('categoryId') ?? '';
    const categories = this.catalogueService.categories;
    if (categories && categories[categoryId]) {
      return this.checkTypologies(categories[categoryId], categoryId);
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
          } else {
            this.catalogueService.setCategories(groupedCategory);
            this.checkTypologies(typologies, categoryId);
          }
        }),
        catchError(() => {
          this.router.navigate(['/not-available']);
          return EMPTY;
        })
      );
    }
  }

  checkTypologies(typologies: Typology[], categoryId: string) {
    return this.checkEnableGuard(typologies);
    /*if (typologies && typologies.length < 2) {
      this.router.navigate([
        this.navigationService.getDeploymentPagePath(
          ManagePageEnum.Typology,
          categoryId,
          typologies[0].id
        )
      ]);
    } else {
      return typologies;
    }*/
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

  checkEnableGuard(typologies: Typology[]) {
    const enableGuard = typologies.some(
      (typology: Typology) => !typology.enableGuard
    );
    if (enableGuard) return typologies;
    else {
      this.router.navigate(['/not-available']);
      return EMPTY;
    }
  }
}
