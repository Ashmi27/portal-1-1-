import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Gr } from './gr';

describe('Gr', () => {
  let component: Gr;
  let fixture: ComponentFixture<Gr>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Gr]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Gr);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
