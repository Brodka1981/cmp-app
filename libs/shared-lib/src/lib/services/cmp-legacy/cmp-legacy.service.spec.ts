import {TestBed} from '@angular/core/testing';

import {CmpLegacyService} from './cmp-legacy.service';

describe('CmpLegacyService', () => {
  let service: CmpLegacyService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CmpLegacyService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
