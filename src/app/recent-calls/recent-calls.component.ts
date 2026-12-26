import { ChangeDetectorRef, Component, inject, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IGX_CARD_DIRECTIVES, IGX_CHIPS_DIRECTIVES, IGX_DIALOG_DIRECTIVES, IGX_GRID_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IGX_SELECT_DIRECTIVES, IgxAvatarComponent, IgxBadgeComponent, IgxButtonDirective, IgxIconComponent, IgxSnackbarComponent } from 'igniteui-angular';
import { Subject, takeUntil } from 'rxjs';
import { CallLogType } from '../models/call-log/call-log-type';
import { CallLogService } from '../services/call-log.service';

@Component({
  selector: 'app-recent-calls',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IGX_SELECT_DIRECTIVES, IGX_DIALOG_DIRECTIVES, IGX_CHIPS_DIRECTIVES, IGX_CARD_DIRECTIVES, IGX_GRID_DIRECTIVES, IgxButtonDirective, IgxIconComponent, IgxAvatarComponent, IgxBadgeComponent, IgxSnackbarComponent, FormsModule, RouterLink],
  templateUrl: './recent-calls.component.html',
  styleUrls: ['./recent-calls.component.scss']
})
export class RecentCallsComponent implements OnInit, OnDestroy {
  private destroy$: Subject<void> = new Subject<void>();
  private changeDetectorRef: ChangeDetectorRef = inject(ChangeDetectorRef);
  public value?: string;
  public value1 = '1';
  public value2 = '1';
  public callLogCallLog: CallLogType[] = [];

  constructor(
    public callLogService: CallLogService,
  ) {}


  ngOnInit() {
    this.callLogService.getCallLog().pipe(takeUntil(this.destroy$)).subscribe(
      data => {
        this.callLogCallLog = data;
        this.changeDetectorRef.markForCheck();
      }
    );
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
