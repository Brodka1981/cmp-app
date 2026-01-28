import {TestBed} from '@angular/core/testing';

import {DeploymentTypologiesResolver} from './deployment-typologies.resolver';

describe('DeploymentTypologiesResolver', () => {
  let resolver: DeploymentTypologiesResolver;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    resolver = TestBed.inject(DeploymentTypologiesResolver);
  });

  it('should be created', () => {
    expect(resolver).toBeTruthy();
  });
});
