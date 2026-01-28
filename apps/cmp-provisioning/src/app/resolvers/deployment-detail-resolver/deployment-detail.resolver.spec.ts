import {TestBed} from '@angular/core/testing';

import {DeploymentDetailResolver} from './deployment-detail.resolver';

describe('DeploymentDetailResolver', () => {
  let resolver: DeploymentDetailResolver;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    resolver = TestBed.inject(DeploymentDetailResolver);
  });

  it('should be created', () => {
    expect(resolver).toBeTruthy();
  });
});
