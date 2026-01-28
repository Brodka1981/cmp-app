import {TestBed} from '@angular/core/testing';

import {KmsRequestInterceptor} from './kms-request.interceptor';

describe('KmsRequestInterceptor', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({
      providers: [KmsRequestInterceptor]
    })
  );

  it('should be created', () => {
    const interceptor: KmsRequestInterceptor = TestBed.inject(
      KmsRequestInterceptor
    );
    expect(interceptor).toBeTruthy();
  });
});
