import {TestBed} from '@angular/core/testing';

import {ExceptionsInterceptor} from './exceptions.interceptor';

describe('LoadingInterceptor', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({
      providers: [ExceptionsInterceptor]
    })
  );

  it('should be created', () => {
    const interceptor: ExceptionsInterceptor = TestBed.inject(
      ExceptionsInterceptor
    );
    expect(interceptor).toBeTruthy();
  });
});
