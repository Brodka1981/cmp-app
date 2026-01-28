import {TestBed} from '@angular/core/testing';

import {BreadcrumbProvisioningService} from './breadcrumb-provisioning.service';

describe('BreadcrumbProvisioningService', () => {
  let service: BreadcrumbProvisioningService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BreadcrumbProvisioningService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
