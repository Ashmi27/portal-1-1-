import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cmdm } from './cmdm';

describe('Cmdm', () => {
  let component: Cmdm;
  let fixture: ComponentFixture<Cmdm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cmdm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Cmdm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
