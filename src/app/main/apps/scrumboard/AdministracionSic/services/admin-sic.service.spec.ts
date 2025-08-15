import { TestBed } from '@angular/core/testing';

import { AdminSicService } from './admin-sic.service';

describe('AdminSicService', () => {
  let service: AdminSicService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AdminSicService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});


