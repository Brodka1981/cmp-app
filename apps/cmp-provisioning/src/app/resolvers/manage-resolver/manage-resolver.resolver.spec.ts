import {TestBed} from '@angular/core/testing';

import {ManageResolver} from './manage-resolver.resolver';

describe('ManageEditResolver', () => {
  let resolver: ManageResolver;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    resolver = TestBed.inject(ManageResolver);
  });

  it('should be created', () => {
    expect(resolver).toBeTruthy();
  });
});
