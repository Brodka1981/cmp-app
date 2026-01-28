// import {HttpClient, HttpHeaders} from '@angular/common/http';
// import {Injectable} from '@angular/core';
// import {Observable} from 'rxjs';
// import {ConfigServiceLib, loadingIt} from 'shared-lib';

// @Injectable({
//   providedIn: 'root'
// })
// export class HttpBaseService {
//   private header = {
//     'Content-Type': 'application/json'
//   };

//   constructor(private http: HttpClient, private configService: ConfigServiceLib) {}

//   getOptions(header: any = {}, loader: boolean, params: any) {
//     const headers = {...this.header, ...header};
//     return {
//       headers: new HttpHeaders(headers),
//       context: loader ? loadingIt() : undefined,
//       params: params ? params : undefined
//     };
//   }

//   getOptionsObserve(header: any = {}, loader: boolean, params: any) {
//     const headers = {...this.header, ...header};
//     return {
//       headers: new HttpHeaders(headers),
//       context: loader ? loadingIt() : undefined,
//       params: params ? params : undefined,
//       observe: headers.observe ? headers.observe : 'body'
//     };
//   }

//   get<T>(url: string, header: any = {}, loader = true): Observable<T> {
//     const u = `${this.configService.config.host}${url}`;
//     return this.http.get<T>(u, this.getOptions(header, loader, undefined));
//   }

//   getObserve(url: string, header: any = {}, loader = true): Observable<any> {
//     const u = `${this.configService.config.host}${url}`;
//     return this.http.get<any>(
//       u, this.getOptionsObserve(header, loader, undefined)
//     );
//   }

//   getLocalObserve(url: string, header: any = {}, loader = true): Observable<any> {
//     const u = `${url}`;
//     return this.http.get<any>(
//       u, this.getOptionsObserve(header, loader, undefined)
//     );
//   }

//   post<T>(
//     url: string,
//     body: any = {},
//     params: any = {},
//     header: any = {},
//     loader = true
//   ): Observable<T> {
//     const u = `${this.configService.config.host}${url}`;
//     return this.http.post<T>(
//       u,
//       body,
//       this.getOptions(header, loader, params)
//     );
//   }

//   put<T>(
//     url: string,
//     body: any = {},
//     params: any = {},
//     header: any = {},
//     loader = true
//   ): Observable<T> {
//     const u = `${this.configService.config.host}${url}`;
//     return this.http.put<T>(u, body, this.getOptions(header, loader, params));
//   }

//   patch<T>(
//     url: string,
//     body: any = {},
//     params: any = {},
//     header: any = {},
//     loader = true
//   ): Observable<T> {
//     const u = `${this.configService.config.host}${url}`;
//     return this.http.patch<T>(
//       u,
//       body,
//       this.getOptions(header, loader, params)
//     );
//   }

//   delete<T>(url: string, header: any = {}, loader = true): Observable<T> {
//     const u = `${this.configService.config.host}${url}`;
//     return this.http.delete<T>(u, this.getOptions(header, loader, undefined));
//   }

//   request(httpMethod: string, url: string, loader = true) {
//     const u = `${this.configService.config.host}${url}`;
//     if (loader) {
//       return this.http.request(httpMethod, u, {context: loadingIt()});
//     } else {
//       return this.http.request(httpMethod, u);
//     }
//   }
// }
