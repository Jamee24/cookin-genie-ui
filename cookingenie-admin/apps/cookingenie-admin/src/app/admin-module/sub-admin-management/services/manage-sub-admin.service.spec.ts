import { TestBed } from '@angular/core/testing';

import { ManageSubAdminService } from './manage-sub-admin.service';

describe('ManageSubAdminService', () => {
  let service: ManageSubAdminService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ManageSubAdminService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
