import {TestBed} from '@angular/core/testing';

import {ProvisioningNavigationService} from './provisioning-navigation.service';

describe('ProvisioningNavigationService', () => {
  let service: ProvisioningNavigationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProvisioningNavigationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
