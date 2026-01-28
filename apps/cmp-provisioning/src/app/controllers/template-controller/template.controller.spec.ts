import {TestBed} from '@angular/core/testing';

import {TemplateController} from './template.controller';

describe('TemplateController', () => {
  let controller: TemplateController;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    controller = TestBed.inject(TemplateController);
  });

  it('should be created', () => {
    expect(controller).toBeTruthy();
  });
});
