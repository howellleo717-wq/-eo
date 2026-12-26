import { Routes } from '@angular/router';

import { NotFound } from './error-routing/not-found/not-found';
import { UncaughtError } from './error-routing/error/uncaught-error';
import { KeypadComponent } from './keypad/keypad.component';
import { RecentCallsComponent } from './recent-calls/recent-calls.component';
import { ContactsComponent } from './contacts/contacts.component';
import { VoicemailComponent } from './voicemail/voicemail.component';

export const routes: Routes = [
  { path: '', redirectTo: 'keypad', pathMatch: 'full' },
  { path: 'error', component: UncaughtError },
  { path: 'keypad', component: KeypadComponent, data: { text: 'Keypad' } },
  { path: 'recent-calls', component: RecentCallsComponent, data: { text: 'Recent-Calls' } },
  { path: 'contacts', component: ContactsComponent, data: { text: 'Contacts' } },
  { path: 'voicemail', component: VoicemailComponent, data: { text: 'Voicemail' } },
  { path: '**', component: NotFound } // must always be last
];
