import {InjectionToken} from '@angular/core';

export const PROFILESERVICEURLS_TOKEN: InjectionToken<ProfileServiceUrls> =
  new InjectionToken<ProfileServiceUrls>('PROFILESERVICEURLS_TOKEN');

export interface ProfileServiceUrls {
  logout: string;
  baseProfile: string;
  baseBff: string;
}
