import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Financialsheet } from './financialsheet';

describe('Financialsheet', () => {
  let component: Financialsheet;
  let fixture: ComponentFixture<Financialsheet>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Financialsheet]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Financialsheet);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
