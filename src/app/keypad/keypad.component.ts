import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IGX_CARD_DIRECTIVES, IGX_CHIPS_DIRECTIVES, IGX_DIALOG_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IgxAvatarComponent, IgxBadgeComponent, IgxButtonDirective, IgxIconButtonDirective, IgxIconComponent, IgxSnackbarComponent, IgxSwitchComponent } from 'igniteui-angular';

@Component({
  selector: 'app-keypad',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IGX_DIALOG_DIRECTIVES, IGX_CHIPS_DIRECTIVES, IGX_CARD_DIRECTIVES, IgxIconButtonDirective, IgxBadgeComponent, IgxIconComponent, IgxButtonDirective, IgxAvatarComponent, IgxSwitchComponent, IgxSnackbarComponent, FormsModule, RouterLink],
  templateUrl: './keypad.component.html',
  styleUrls: ['./keypad.component.scss']
})
export class KeypadComponent {
  public dialedPhoneNumber?: string;
  public isMicrophoneMuted = false;
  public isSpeakerphoneActive = false;
}
