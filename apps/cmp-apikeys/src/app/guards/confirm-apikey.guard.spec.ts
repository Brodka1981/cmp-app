import {TestBed} from '@angular/core/testing';
import {ConfirmApikeyGuard} from '@/apps/cmp-apikeys/src/app/guards/confirm-apikey.guard';

describe('ConfirmApikeysGuard', () => {
  let guard: ConfirmApikeyGuard;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    guard = TestBed.inject(ConfirmApikeyGuard);
  });

  it('should be created', () => {
    expect(guard).toBeTruthy();
  });
});
