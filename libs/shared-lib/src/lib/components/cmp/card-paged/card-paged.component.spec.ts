import {ComponentFixture, TestBed} from '@angular/core/testing';
import {CmpCardPagedComponent} from './card-paged.component';
describe('CardComponent', () => {
  let component: CmpCardPagedComponent;
  let fixture: ComponentFixture<CmpCardPagedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CmpCardPagedComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CmpCardPagedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
