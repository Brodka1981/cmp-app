import {TestBed} from '@angular/core/testing';

import {ProjectDetailResolver} from './project-detail.resolver';

describe('ProjecttDetailResolver', () => {
  let resolver: ProjectDetailResolver;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    resolver = TestBed.inject(ProjectDetailResolver);
  });

  it('should be created', () => {
    expect(resolver).toBeTruthy();
  });
});
