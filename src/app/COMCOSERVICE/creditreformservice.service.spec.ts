import { TestBed } from '@angular/core/testing';

import { CreditreformserviceService } from './creditreformservice.service';

describe('CreditreformserviceService', () => {
  let service: CreditreformserviceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CreditreformserviceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
