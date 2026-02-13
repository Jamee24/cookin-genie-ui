import { TestBed } from '@angular/core/testing';

import { RequestDishService } from './request-dish.service';

describe('RequestDishService', () => {
  let service: RequestDishService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RequestDishService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
