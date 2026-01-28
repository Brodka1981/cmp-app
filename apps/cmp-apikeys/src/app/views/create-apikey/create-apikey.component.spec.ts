import {ComponentFixture, TestBed} from '@angular/core/testing';

import {CreateApikeyComponent} from './create-apikey.component';

describe('CreateApikeyComponent', () => {
  let component: CreateApikeyComponent;
  let fixture: ComponentFixture<CreateApikeyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CreateApikeyComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(CreateApikeyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
