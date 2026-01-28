import {ComponentFixture, TestBed} from '@angular/core/testing';

import {UpgradeWindowComponent} from './upgrade-window.component';

describe('UpgradeWindowComponent', () => {
  let component: UpgradeWindowComponent;
  let fixture: ComponentFixture<UpgradeWindowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UpgradeWindowComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(UpgradeWindowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
