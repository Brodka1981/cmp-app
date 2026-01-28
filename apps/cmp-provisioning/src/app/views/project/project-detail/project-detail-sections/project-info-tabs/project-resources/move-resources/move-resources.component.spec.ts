import {ComponentFixture, TestBed} from '@angular/core/testing';

import {MoveResourcesComponent} from './move-resources.component';

describe('MoveResourcesComponent', () => {
  let component: MoveResourcesComponent;
  let fixture: ComponentFixture<MoveResourcesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MoveResourcesComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MoveResourcesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
