import {Injectable} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CardService {
  totalPage(data: any, page: any) {
    return data.length % page.size === 0
      ? data.length / page.size
      : Math.floor(data.length / page.size + 1);
  }

  setPage(data: any, page: any) {
    let start = page.size * page.pageNumber;
    data = data.slice(start, start + page.size);
    return data;
  }
}
