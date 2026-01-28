import {TestBed} from '@angular/core/testing';

import {ExternalDetailResolver} from './external-detail.resolver';

describe('DeploymentDetailResolver', () => {
  let resolver: ExternalDetailResolver;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    resolver = TestBed.inject(ExternalDetailResolver);
  });

  it('should be created', () => {
    expect(resolver).toBeTruthy();
  });
});
