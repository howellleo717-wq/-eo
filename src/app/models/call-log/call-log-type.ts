export interface CallLogType {
  id?: number;
  callerName?: string;
  phoneNumber?: string;
  callType?: string;
  timestamp?: Date;
  durationSeconds?: number;
  isMissed?: boolean;
}
