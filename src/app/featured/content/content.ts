import { Component } from '@angular/core';
import { Access } from '../access/access';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
import { AvatarModule } from 'primeng/avatar';
import { AvatarGroupModule } from 'primeng/avatargroup';
type FileElement = {
  name: string;
  type: 'folder' | 'file';
  icon: string;
  sharing: string;
  size: string;
  modified: string;
  collaborators?: string[];
}
@Component({
  selector: 'app-content',
  imports: [Access, TableModule, ButtonModule , FormsModule,AvatarModule, AvatarGroupModule],
  templateUrl: './content.html',
  styles: ``,
  standalone:true
})
export class Content {
  files: FileElement[] = [
    { name: 'Docs', type: 'folder', icon: 'pi pi-folder-fill text-blue-600', sharing: 'Public', size: '4.5 MB', modified: 'Apr 10, 2022' },
    { name: 'Fonts', type: 'folder', icon: 'pi pi-folder-fill text-blue-600', sharing: 'Public', size: '2.5 MB', modified: 'Apr 2, 2022' },
    { name: 'Source', type: 'folder', icon: 'pi pi-folder-fill text-blue-600', sharing: '', size: '1.2 MB', modified: 'Yesterday', collaborators: ['https://i.pravatar.cc/10', 'https://i.pravatar.cc/5', 'https://i.pravatar.cc/40'] },
    { name: 'Example', type: 'folder', icon: 'pi pi-folder-fill text-blue-600', sharing: '', size: '12.2 MB', modified: 'Yesterday', collaborators: ['https://i.pravatar.cc/20', 'https://i.pravatar.cc/26'] },
    { name: 'OFL.txt', type: 'file', icon: 'pi pi-file text-blue-400', sharing: 'Public', size: '4 KB', modified: 'Oct 12, 2021' },
    { name: 'Readme.md', type: 'file', icon: 'pi pi-file text-gray-400', sharing: 'Public', size: '2 KB', modified: 'Oct 12, 2021' },
    { name: 'index.html', type: 'file', icon: 'pi pi-code text-purple-400', sharing: 'Public', size: '14 KB', modified: 'Oct 12, 2021' }
  ];
}
