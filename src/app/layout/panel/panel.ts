import { Component } from '@angular/core';
import { Sidebar } from '../sidebar/sidebar';
import { Header } from '../header/header';
import { RouterOutlet } from '@angular/router';
import { Aside } from '../aside/aside';

@Component({
  selector: 'app-panel',
  imports: [Sidebar,Header,Aside,RouterOutlet],
  templateUrl: './panel.html',
  styles: ``,
})
export class Panel {}
