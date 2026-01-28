import {ComponentFixture, TestBed} from '@angular/core/testing';

import {NetworkVpcComponent} from './network-vpc.component';

describe('NetworkVpcComponent', () => {
  let component: NetworkVpcComponent;
  let fixture: ComponentFixture<NetworkVpcComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NetworkVpcComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(NetworkVpcComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
