import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { CallerDirectoryContactsService } from './caller-directory-contacts.service';

describe('CallerDirectoryContactsService', () => {
  let service: CallerDirectoryContactsService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(CallerDirectoryContactsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
