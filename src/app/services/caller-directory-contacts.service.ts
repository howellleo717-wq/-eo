import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { CallerDirectoryType } from '../models/caller-directory-contacts/caller-directory-type';
import { CallerDirectoryContacts } from '../static-data/caller-directory-contacts';

@Injectable({
  providedIn: 'root'
})
export class CallerDirectoryContactsService {
  public getCallerDirectory(): Observable<CallerDirectoryType[]> {
    return of(CallerDirectoryContacts['CallerDirectoryType']);
  }
}
