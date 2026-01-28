import {TestBed} from '@angular/core/testing';

import {FunctionTemplateService} from './function-template.service';

describe('FunctionTemplateService', () => {
  let service: FunctionTemplateService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FunctionTemplateService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
