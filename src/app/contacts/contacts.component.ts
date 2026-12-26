import { ChangeDetectorRef, Component, inject, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IGX_BUTTON_GROUP_DIRECTIVES, IGX_CARD_DIRECTIVES, IGX_CHIPS_DIRECTIVES, IGX_DIALOG_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IgxAvatarComponent, IgxBadgeComponent, IgxButtonDirective, IgxIconButtonDirective, IgxIconComponent, IgxSnackbarComponent, IgxSwitchComponent } from 'igniteui-angular';
import { Subject, takeUntil } from 'rxjs';
import { CallerDirectoryType } from '../models/caller-directory-contacts/caller-directory-type';
import { CallerDirectoryContactsService } from '../services/caller-directory-contacts.service';

@Component({
  selector: 'app-contacts',
  imports: [IGX_BUTTON_GROUP_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IGX_DIALOG_DIRECTIVES, IGX_CHIPS_DIRECTIVES, IGX_CARD_DIRECTIVES, IgxIconButtonDirective, IgxBadgeComponent, IgxButtonDirective, IgxIconComponent, IgxAvatarComponent, IgxSwitchComponent, IgxSnackbarComponent, FormsModule, RouterLink],
  templateUrl: './contacts.component.html',
  styleUrls: ['./contacts.component.scss']
})
export class ContactsComponent implements OnInit, OnDestroy {
  private destroy$: Subject<void> = new Subject<void>();
  private changeDetectorRef: ChangeDetectorRef = inject(ChangeDetectorRef);
  public value?: string;
  public value1?: string;
  public value2?: string;
  public value3?: string;
  public value4 = 0;
  public callerDirectoryContactsCallerDirectory: CallerDirectoryType[] = [];

  constructor(
    public callerDirectoryContactsService: CallerDirectoryContactsService,
  ) {}


  ngOnInit() {
    this.callerDirectoryContactsService.getCallerDirectory().pipe(takeUntil(this.destroy$)).subscribe(
      data => {
        this.callerDirectoryContactsCallerDirectory = data;
        this.changeDetectorRef.markForCheck();
      }
    );
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  public stringToNumber(value: string): number {
    return parseFloat(value);
  }
}
