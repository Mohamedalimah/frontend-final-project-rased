import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-settings',
  imports: [CommonModule],
  templateUrl: './settings.html',
  styleUrl: './settings.css'
})
export class Settings {
  activeTab = signal('company');

  setTab(tab: string) {
    this.activeTab.set(tab);
  }

  tabs = signal([
    { id: 'company', label: 'إعدادات الشركة', icon: 'building' },
    { id: 'notifications', label: 'الإشعارات', icon: 'bell' },
    { id: 'security', label: 'الأمان والخصوصية', icon: 'lock' },
    { id: 'billing', label: 'الاشتراك والفوترة', icon: 'card' },
  ]);
}
