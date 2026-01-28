import {ComponentFixture, TestBed} from '@angular/core/testing';

import {NetworkElasticIpComponent} from './network-elastic-ip.component';

describe('NetworkElasticIpComponent', () => {
  let component: NetworkElasticIpComponent;
  let fixture: ComponentFixture<NetworkElasticIpComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NetworkElasticIpComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(NetworkElasticIpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
