import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TimelineModule } from 'primeng/timeline';
import { AvatarModule } from 'primeng/avatar';
import { AvatarGroupModule } from 'primeng/avatargroup';
import { TagModule } from 'primeng/tag';
type ActivityEvent = {
  date: string;
  userAvatar: string;
  action: string;
  target?: string;
  type: 'share' | 'change' | 'tag';
  avatars?: string[]; 
  fileIcon?: string;   
  tags?: string[];     
}
@Component({
  selector: 'app-time-line',
  imports: [CommonModule, TimelineModule, AvatarModule, AvatarGroupModule,TagModule],
  templateUrl: './time-line.html',
  styles: ``,
})
export class TimeLine {
 events: ActivityEvent[] = [
    {
      date: 'Yesterday',
      userAvatar: 'https://i.pravatar.cc/40',
      action: 'You shared edit access to',
      target: 'Miko',
      type: 'share',
      avatars: ['https://i.pravatar.cc/40', 'https://i.pravatar.cc/35']
    },
    {
      date: 'Yesterday',
      userAvatar: 'https://i.pravatar.cc/32',
      action: 'You shared edit access to',
      target: 'Ashley',
      type: 'share',
      avatars: ['https://i.pravatar.cc/1', 'https://i.pravatar.cc/2']
    },
    {
      date: 'Apr 1, 2022',
      userAvatar: 'https://i.pravatar.cc/35',
      action: 'You changed',
      target: 'Maszeh.glyph',
      type: 'change',
      fileIcon: 'pi pi-file'
    },
    {
      date: 'Feb 21, 2022',
      userAvatar: 'https://i.pravatar.cc/28',
      action: 'You added tag',
      type: 'tag',
      tags: ['Work', '+2']
    },
    {
      date: 'Feb 16, 2022',
      userAvatar: 'https://i.pravatar.cc/21',
      action: 'You change edit to view access to',
      target: 'Nolan',
      type: 'share',
      avatars: ['https://i.pravatar.cc/9', 'https://i.pravatar.cc/14']
    }
  ];
}
