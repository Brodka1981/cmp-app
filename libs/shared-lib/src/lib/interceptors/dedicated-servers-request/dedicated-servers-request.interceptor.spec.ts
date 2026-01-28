import {TestBed} from '@angular/core/testing';

import {DedicatedServersRequestInterceptor} from './dedicated-servers-request.interceptor';

describe('DedicatedServersRequestInterceptor', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({
      providers: [DedicatedServersRequestInterceptor]
    })
  );

  it('should be created', () => {
    const interceptor: DedicatedServersRequestInterceptor = TestBed.inject(
      DedicatedServersRequestInterceptor
    );
    expect(interceptor).toBeTruthy();
  });
});
