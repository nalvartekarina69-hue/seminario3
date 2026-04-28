import { Component } from '@angular/core';
import { RouterLink, RouterModule } from '@angular/router';
import { MenuItem } from '../sidebar/sidebar';
import { ButtonModule } from 'primeng/button';
@Component({
  selector: 'app-header',
  imports: [RouterLink, ButtonModule, RouterModule],
  templateUrl: './header.html',
  styles: ``,
})
export class Header {
    tabs: MenuItem[] = [
    { label: 'Files', route: 'files',icon: 'pi pi-folder', visible: true },
    { label: 'Activity', route: 'recent',icon: 'pi pi-chart-line', visible: false },
    { label: 'Calendar', route: 'calendar', icon: 'pi pi-calendar',visible: false },
    { label: 'Contact', route: 'contact',icon: 'pi pi-user', visible: false }
  ];
}
