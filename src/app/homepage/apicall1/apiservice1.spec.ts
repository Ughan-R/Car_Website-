import { TestBed } from '@angular/core/testing';

import { Apiservice1 } from './apiservice1';

describe('Apiservice1', () => {
  let service: Apiservice1;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Apiservice1);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
