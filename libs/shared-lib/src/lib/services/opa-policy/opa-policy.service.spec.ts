import {TestBed} from '@angular/core/testing';

import {OpaPolicyService} from './opa-policy.service';

describe('OpaPolicyService', () => {
  let service: OpaPolicyService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(OpaPolicyService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
