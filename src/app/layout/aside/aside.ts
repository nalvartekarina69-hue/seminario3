import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { ChipModule } from 'primeng/chip';
import { TimeLine } from '../../featured/time-line/time-line';
@Component({
  selector: 'app-aside',
  imports: [ChipModule, ButtonModule, TimeLine],
  templateUrl: './aside.html',
  styles: ``,
})
export class Aside {
  Items=['Work', 'Source','Font']
}
