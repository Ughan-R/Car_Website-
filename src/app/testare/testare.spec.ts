import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Testare } from './testare';

describe('Testare', () => {
  let component: Testare;
  let fixture: ComponentFixture<Testare>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Testare]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Testare);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
