import {TestBed} from '@angular/core/testing';

import {ModalResetService} from './modal-reset.service';

describe('ModalResetService', () => {
  let service: ModalResetService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ModalResetService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
