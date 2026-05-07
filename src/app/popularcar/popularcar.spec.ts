import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Popularcar } from './popularcar';

describe('Popularcar', () => {
  let component: Popularcar;
  let fixture: ComponentFixture<Popularcar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Popularcar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Popularcar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
