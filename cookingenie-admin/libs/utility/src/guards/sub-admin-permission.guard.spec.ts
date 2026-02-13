import { TestBed } from '@angular/core/testing';

import { SubAdminPermissionGuard } from './sub-admin-permission.guard';

describe('SubAdminPermissionGuard', () => {
  let guard: SubAdminPermissionGuard;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    guard = TestBed.inject(SubAdminPermissionGuard);
  });

  it('should be created', () => {
    expect(guard).toBeTruthy();
  });
});
