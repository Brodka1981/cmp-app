import {TestBed} from '@angular/core/testing';

import {GetFeedbackService} from './get-feedback.service';

describe('GetFeedbackService', () => {
  let service: GetFeedbackService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GetFeedbackService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
