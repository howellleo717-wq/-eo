import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { CallLogService } from './call-log.service';

describe('CallLogService', () => {
  let service: CallLogService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(CallLogService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
