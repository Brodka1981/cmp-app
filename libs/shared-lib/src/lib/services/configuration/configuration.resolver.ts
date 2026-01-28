import {inject} from '@angular/core';
import {
  Configuration,
  ConfigurationType
} from '../../models/configuration.models';
import {Observable, of, tap} from 'rxjs';
import {
  ActivatedRouteSnapshot,
  ResolveFn,
  RouterStateSnapshot
} from '@angular/router';
import {ConfigurationService} from './configuration.service';

export const ConfigurationResolver: ResolveFn<ConfigurationType> = (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot
): Observable<ConfigurationType> => {
  const configurationService: ConfigurationService =
    inject(ConfigurationService);
  return configurationService.getData().pipe(
    tap((value) => {
      Object.assign(Configuration, value);
    })
  );
};
