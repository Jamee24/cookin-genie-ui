import { TestBed } from '@angular/core/testing';

import { SteperService } from './steper.service';

describe('SteperService', () => {
  let service: SteperService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SteperService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
