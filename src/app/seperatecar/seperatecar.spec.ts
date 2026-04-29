import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Seperatecar } from './seperatecar';

describe('Seperatecar', () => {
  let component: Seperatecar;
  let fixture: ComponentFixture<Seperatecar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Seperatecar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Seperatecar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
