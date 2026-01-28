import {TestBed} from '@angular/core/testing';

import {WidgetController} from './widget.controller';

describe('WidgetController', () => {
  let controller: WidgetController;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    controller = TestBed.inject(WidgetController);
  });

  it('should be created', () => {
    expect(controller).toBeTruthy();
  });
});
