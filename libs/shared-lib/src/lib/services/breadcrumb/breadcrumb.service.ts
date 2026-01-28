import {Injectable} from '@angular/core';
import {BehaviorSubject} from 'rxjs';
import {BreadcrumbItem} from '../../models/breadcrumb.models';

@Injectable({
  providedIn: 'root'
})
export class BreadcrumbService {
  private breadcrumbSubject!: BehaviorSubject<any>;
  get BreadcrumbSubject() {
    return this.breadcrumbSubject;
  }

  constructor() {
    this.breadcrumbSubject = new BehaviorSubject([]);
  }

  setBreadcrumb(items: BreadcrumbItem[]) {
    this.breadcrumbSubject.next(items);
  }
}
