import {ComponentFixture, TestBed} from '@angular/core/testing';

import {WalletSwitchCardComponent} from './wallet-switch-card.component';

describe('WalletSwitchCardComponent', () => {
  let component: WalletSwitchCardComponent;
  let fixture: ComponentFixture<WalletSwitchCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [WalletSwitchCardComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(WalletSwitchCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
