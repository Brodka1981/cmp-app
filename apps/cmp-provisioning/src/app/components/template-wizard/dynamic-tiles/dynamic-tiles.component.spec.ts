import {ComponentFixture, TestBed} from '@angular/core/testing';

import {DynamicTilesComponent} from './dynamic-tiles.component';

describe('DynamicTilesComponent', () => {
  let component: DynamicTilesComponent;
  let fixture: ComponentFixture<DynamicTilesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DynamicTilesComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DynamicTilesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
