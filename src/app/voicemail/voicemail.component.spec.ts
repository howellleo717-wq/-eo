import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { RouterTestingModule } from '@angular/router/testing';
import { IgxBadgeComponent, IgxButtonDirective, IgxIconComponent, IGX_CHIPS_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IGX_LIST_DIRECTIVES, IgxAvatarComponent, IGX_CARD_DIRECTIVES, IGX_LINEAR_PROGRESS_BAR_DIRECTIVES, IgxIconButtonDirective, IgxSwitchComponent, IGX_DIALOG_DIRECTIVES, IgxSnackbarComponent } from 'igniteui-angular';
import { VoicemailComponent } from './voicemail.component';

describe('VoicemailComponent', () => {
  let component: VoicemailComponent;
  let fixture: ComponentFixture<VoicemailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VoicemailComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, RouterTestingModule, IgxBadgeComponent, IgxButtonDirective, IgxIconComponent, IGX_CHIPS_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IGX_LIST_DIRECTIVES, IgxAvatarComponent, IGX_CARD_DIRECTIVES, IGX_LINEAR_PROGRESS_BAR_DIRECTIVES, IgxIconButtonDirective, IgxSwitchComponent, IGX_DIALOG_DIRECTIVES, IgxSnackbarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VoicemailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
