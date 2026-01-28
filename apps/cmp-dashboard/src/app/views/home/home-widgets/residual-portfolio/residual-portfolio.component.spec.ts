import {ComponentFixture, TestBed} from '@angular/core/testing';

import {ResidualPortfolioComponent} from './residual-portfolio.component';

describe('ResidualPortfolioComponent', () => {
  let component: ResidualPortfolioComponent;
  let fixture: ComponentFixture<ResidualPortfolioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ResidualPortfolioComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ResidualPortfolioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
