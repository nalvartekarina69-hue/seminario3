import { Component } from '@angular/core';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-access',
  imports: [CardModule],
  templateUrl: './access.html',
  styles: ``,
})
export class Access {
  Item=[
    { icon:'pi pi-folder', title:'Studio Work', size:'2.3GB . 23 items'},
    { icon:'pi pi-folder', title:'Source', size:'1.23GB . 1 item'},
    { icon:'pi pi-folder', title:'Brand Assets', size:'241 MB . 8 items'},
    { icon:'pi pi-file', title:'Great Studios Pitch', size:'12.3MB . pptx'},
  ]
}
