import {ComponentFixture, TestBed} from '@angular/core/testing';

import {DynamicMfeLoaderComponent} from './dynamic-mfe-loader.component';

describe('DynamicMfeLoaderComponent', () => {
  let component: DynamicMfeLoaderComponent;
  let fixture: ComponentFixture<DynamicMfeLoaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DynamicMfeLoaderComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(DynamicMfeLoaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
