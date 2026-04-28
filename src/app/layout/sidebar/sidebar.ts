import { Component } from '@angular/core';
import { RouterLink, RouterModule } from '@angular/router';
import { ProgressBarModule } from 'primeng/progressbar';
export type MenuItem= {
  label: string;
  route?: string;
  icon: string;
  visible: boolean;
}
@Component({
  selector: 'app-sidebar',
  imports: [ProgressBarModule, RouterLink, RouterModule],
  templateUrl: './sidebar.html',
  styles: ``,
  standalone:true,
})
export class Sidebar {
  menuItems: MenuItem[] = [
    { label: 'All Files', route: 'files', icon: 'pi pi-folder', visible: true },
    { label: 'Recent', route: 'recent', icon: 'pi pi-history', visible: true },
    { label: 'Favorites', route: 'favorites', icon: 'pi pi-heart', visible: true},
    { label: 'Shared', route: 'shared', icon: 'pi pi-share-alt', visible: true},
    { label: 'Tags', route: 'tags', icon: 'pi pi-tags', visible: true}
  ];

  menuItemsDown: MenuItem[] = [   
    { label: 'Deleted Files', route: '/deleted', icon: 'pi pi-trash', visible: true },
    { label: 'Settings', route: '/settings', icon: 'pi pi-cog', visible: true }
  ];


  toggleItem(index: number) {
    this.menuItems[index].visible = !this.menuItems[index].visible;
  }
  storageUsed = 42;
  storageTotal = 256;

  get storagePercent(): number {
    return Math.round((this.storageUsed / this.storageTotal) * 100);
  }
}
