import {TestBed} from '@angular/core/testing';

import {FolderResolver} from './folder.resolver';

describe('FolderResolver', () => {
  let resolver: FolderResolver;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    resolver = TestBed.inject(FolderResolver);
  });

  it('should be created', () => {
    expect(resolver).toBeTruthy();
  });
});
