import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { RouterTestingModule } from '@angular/router/testing';
import { IgxBadgeComponent, IGX_INPUT_GROUP_DIRECTIVES, IgxIconComponent, IgxButtonDirective, IGX_CARD_DIRECTIVES, IgxAvatarComponent, IgxSwitchComponent, IGX_CHIPS_DIRECTIVES, IGX_DIALOG_DIRECTIVES, IgxIconButtonDirective, IgxSnackbarComponent } from 'igniteui-angular';
import { KeypadComponent } from './keypad.component';

describe('KeypadComponent', () => {
  let component: KeypadComponent;
  let fixture: ComponentFixture<KeypadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KeypadComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, RouterTestingModule, IgxBadgeComponent, IGX_INPUT_GROUP_DIRECTIVES, IgxIconComponent, IgxButtonDirective, IGX_CARD_DIRECTIVES, IgxAvatarComponent, IgxSwitchComponent, IGX_CHIPS_DIRECTIVES, IGX_DIALOG_DIRECTIVES, IgxIconButtonDirective, IgxSnackbarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(KeypadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
