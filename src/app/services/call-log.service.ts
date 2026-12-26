import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { CallLogType } from '../models/call-log/call-log-type';
import { CallLog } from '../static-data/call-log';

@Injectable({
  providedIn: 'root'
})
export class CallLogService {
  public getCallLog(): Observable<CallLogType[]> {
    return of(CallLog['CallLogType']);
  }
}
