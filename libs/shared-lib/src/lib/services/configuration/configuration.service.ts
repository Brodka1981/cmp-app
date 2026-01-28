import {Injectable} from '@angular/core';
import {
  Configuration,
  ConfigurationType
} from '../../models/configuration.models';
import {Observable, of} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ConfigurationService {
  private _configuration?: ConfigurationType;

  constructor() {}

  public init(): void {
    this._configuration = Configuration;
  }

  public getData = (): Observable<ConfigurationType> => {
    return of(<ConfigurationType>this._configuration);
  };
}
