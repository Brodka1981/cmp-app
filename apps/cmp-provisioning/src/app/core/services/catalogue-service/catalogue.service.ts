import {Injectable, inject} from '@angular/core';
import {Observable} from 'rxjs';
import {HttpBaseService} from 'shared-lib';
import {Typology} from '../../models/Typology.model';
import {Urls} from '../urls';
@Injectable({
  providedIn: 'root'
})
export class CatalogueService {
  private http = inject(HttpBaseService);

  categories: {[key: string]: Typology[]} = {};
  typologies: Typology[] = [];

  setCategories(groupedCategory: any, categoryId?: string) {
    if (categoryId) this.categories[categoryId] = groupedCategory[categoryId];
    else this.categories = groupedCategory;
  }

  setTypologies(typologies: any) {
    this.typologies = typologies;
  }

  getTypologyControllerName(categoryId: string, typologyId: string): string {
    let controllerName;
    const categories = this.categories;
    if (categories) {
      const categoryTarget = categories[categoryId];
      const typology = categoryTarget?.find(
        (c: Typology) => c.id === typologyId
      );
      controllerName = typology?.controllerNameBff || typology?.controllerName;
    }

    return controllerName ?? '';
  }

  getTypologyDetailData(typologyId: string) {
    return this.typologies.find((t: Typology) => t.id === typologyId);
  }

  getCategoryDetailData(categoryId: string) {
    return this.categories[categoryId];
  }

  getAllTemplate(): Observable<any> {
    return this.http.get(Urls().CATALOGUE_SERVICE.getAllTemplates);
  }

  getTemplateByCategoryId(categoryId: string): Observable<any> {
    return this.http.get(
      Urls().CATALOGUE_SERVICE.getTemplateByCategoryId(categoryId)
    );
  }

  getAllTypologies(): Observable<Typology[]> {
    return this.http.get(
      Urls().CATALOGUE_SERVICE.getTypologyDetail(''),
      {},
      true,
      true
    );
  }

  getTypologyDetail(typologyId: string): Observable<any> {
    return this.http.get(
      Urls().CATALOGUE_SERVICE.getTypologyDetail(typologyId),
      {},
      true,
      true
    );
  }

  getBlockStorageChildsId(): string[] {
    return this.typologies
      .filter((t) => t.availableParents.includes('blockStorage'))
      .map((t) => t.id);
  }
}
