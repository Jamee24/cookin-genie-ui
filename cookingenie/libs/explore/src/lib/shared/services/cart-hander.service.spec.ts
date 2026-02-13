import { TestBed } from '@angular/core/testing';

import { CartHanderService } from './cart-hander.service';

describe('CartHanderService', () => {
  let service: CartHanderService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CartHanderService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
