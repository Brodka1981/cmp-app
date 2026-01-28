import {TestBed} from '@angular/core/testing';

import {NotAvailableInterceptor} from './not-available.interceptor';

describe('LoadingInterceptor', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({
      providers: [NotAvailableInterceptor]
    })
  );

  it('should be created', () => {
    const interceptor: NotAvailableInterceptor = TestBed.inject(
      NotAvailableInterceptor
    );
    expect(interceptor).toBeTruthy();
  });
});
