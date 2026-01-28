import {TestBed} from '@angular/core/testing';

import {DeploymentResolver} from './deployment.resolver';

describe('DeploymentResolver', () => {
  let resolver: DeploymentResolver;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    resolver = TestBed.inject(DeploymentResolver);
  });

  it('should be created', () => {
    expect(resolver).toBeTruthy();
  });
});
