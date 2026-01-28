import {TestBed} from '@angular/core/testing';

import {TableConfigurationService} from './table-configuration.service';

describe('TableConfigurationService', () => {
  let service: TableConfigurationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TableConfigurationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
