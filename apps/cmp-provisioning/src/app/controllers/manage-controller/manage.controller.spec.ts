import {TestBed} from '@angular/core/testing';

import {ManageController} from './manage.controller';

describe('ManageController', () => {
  let controller: ManageController;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    controller = TestBed.inject(ManageController);
  });

  it('should be created', () => {
    expect(controller).toBeTruthy();
  });
});
