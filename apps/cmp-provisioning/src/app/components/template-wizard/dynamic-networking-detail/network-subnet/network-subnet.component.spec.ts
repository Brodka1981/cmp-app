import {ComponentFixture, TestBed} from '@angular/core/testing';

import {NetworkSubnetComponent} from './network-subnet.component';

describe('NetworkSubnetComponent', () => {
  let component: NetworkSubnetComponent;
  let fixture: ComponentFixture<NetworkSubnetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NetworkSubnetComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(NetworkSubnetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
