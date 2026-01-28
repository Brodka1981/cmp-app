import {ComponentFixture, TestBed} from '@angular/core/testing';

import {OnBoardingDetailComponent} from './on-boarding-detail.component';

describe('OnBoardingDetailComponent', () => {
  let component: OnBoardingDetailComponent;
  let fixture: ComponentFixture<OnBoardingDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [OnBoardingDetailComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(OnBoardingDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
