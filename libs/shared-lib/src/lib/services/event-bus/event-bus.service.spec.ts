import {TestBed} from '@angular/core/testing';

import {CookieCustomService} from './cookie-custom.service';

describe('CookieCustomService', () => {
  let service: CookieCustomService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CookieCustomService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
