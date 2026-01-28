import {HttpClient, HttpContext, HttpHeaders} from '@angular/common/http';
import {Injectable, inject} from '@angular/core';
import {Observable} from 'rxjs';
import {
  loadingIt,
  loadingItValue
} from '../interceptors/loading/loading.interceptor';
import {loadingNotAvailableValue} from '../interceptors/not-available/not-available.interceptor';
import {Filter} from '../models/chart/chart.models';
import {Configuration} from '../models/configuration.models';

@Injectable({
  providedIn: 'root'
})
export class HttpBaseService {
  private http = inject(HttpClient);

  private header = {
    'Content-Type': 'application/json'
  };

  getOptions(
    header: any = {},
    loader: boolean,
    notAvailable: boolean,
    params: any
  ) {
    const headers = {...this.header, ...header};
    const context = this.getContext(loader, notAvailable);
    return {
      headers: new HttpHeaders(headers),
      context,
      params: params ? params : undefined
    };
  }

  getOptionsObserve(
    header: any = {},
    loader: boolean,
    notAvailable: boolean,
    params: any,
    body: any = {}
  ) {
    const headers = {...this.header, ...header};
    const context = this.getContext(loader, notAvailable);
    return {
      headers: new HttpHeaders(headers),
      context,
      params: params ? params : undefined,
      observe: headers.observe ? headers.observe : 'body',
      body
    };
  }

  getContext(loader: boolean, notAvailable: boolean) {
    const context = new HttpContext();
    if (loader) {
      const d = loadingItValue();
      context.set(d.key, d.value);
    }
    if (notAvailable) {
      const d = loadingNotAvailableValue();
      context.set(d.key, d.value);
    }
    return context;
  }

  get<T>(
    url: string,
    header: any = {},
    loader = true,
    notAvailable = false,
    responseType?: string
  ): Observable<any> {
    const u = `${Configuration.host}${url}`;
    let options = this.getOptions(
      header,
      loader,
      notAvailable,
      undefined
    ) as any;
    if (responseType) options.responseType = responseType;

    return this.http.get<T>(u, options);
  }

  getwithParams<T>(
    url: string,
    queryParams?: Filter[] | URLSearchParams,
    header: any = {},
    loader = true,
    notAvailable = false
  ): Observable<T> {
    const u = `${Configuration.host}${url}`;
    return this.http.get<T>(
      u,
      this.getOptions(header, loader, notAvailable, queryParams)
    );
  }

  getObserve(
    url: string,
    header: any = {},
    loader = true,
    notAvailable = false
  ): Observable<any> {
    const u = `${Configuration.host}${url}`;
    return this.http.get<any>(
      u,
      this.getOptionsObserve(header, loader, notAvailable, undefined)
    );
  }

  post<T>(
    url: string,
    body: any = {},
    params: any = {},
    header: any = {},
    loader = true,
    notAvailable = false
  ): Observable<T> {
    const u = `${Configuration.host}${url}`;
    return this.http.post<T>(
      u,
      body,
      this.getOptions(header, loader, notAvailable, params)
    );
  }

  put<T>(
    url: string,
    body: any = {},
    params: any = {},
    header: any = {},
    loader = true,
    notAvailable = false
  ): Observable<T> {
    const u = `${Configuration.host}${url}`;
    return this.http.put<T>(
      u,
      body,
      this.getOptions(header, loader, notAvailable, params)
    );
  }

  patch<T>(
    url: string,
    body: any = {},
    params: any = {},
    header: any = {},
    loader = true,
    notAvailable = false
  ): Observable<T> {
    const u = `${Configuration.host}${url}`;
    return this.http.patch<T>(
      u,
      body,
      this.getOptions(header, loader, notAvailable, params)
    );
  }

  delete<T>(
    url: string,
    header: any = {},
    loader = true,
    notAvailable = false
  ): Observable<T> {
    const u = `${Configuration.host}${url}`;
    return this.http.delete<T>(
      u,
      this.getOptions(header, loader, notAvailable, undefined)
    );
  }

  request(
    httpMethod: string,
    url: string,
    loader = true,
    notAvailable = false,
    data = {},
    params: any = {},
    header: any = {}
  ) {
    const u = `${Configuration.host}${url}`;
    if (header || params) {
      return this.http.request(
        httpMethod,
        u,
        this.getOptionsObserve(header, loader, notAvailable, params, data)
      );
    } else if (loader) {
      return this.http.request(httpMethod, u, {
        context: loadingIt(),
        body: data
      });
    } else {
      return this.http.request(httpMethod, u, {body: data});
    }
  }
}
