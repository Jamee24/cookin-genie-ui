import { TestBed } from '@angular/core/testing';

import { TipForGenieService } from './tip-for-genie.service';

describe('TipForGenieService', () => {
  let service: TipForGenieService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TipForGenieService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
