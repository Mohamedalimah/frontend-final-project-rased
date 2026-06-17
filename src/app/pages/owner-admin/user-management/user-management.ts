import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-management',
  imports: [CommonModule],
  templateUrl: './user-management.html',
  styleUrl: './user-management.css'
})
export class UserManagement {
  users = signal([
    { name: 'فهد المطيري', email: 'fahad@company.sa', role: 'مندوب مبيعات', status: 'active', joined: '10 يناير 2026', avatar: 'FM' },
    { name: 'سارة القحطاني', email: 'sara@company.sa', role: 'مدير الموارد البشرية', status: 'active', joined: '5 مارس 2026', avatar: 'SQ' },
    { name: 'عبد الله العتيبي', email: 'abdullah@company.sa', role: 'محاسب', status: 'active', joined: '18 فبراير 2026', avatar: 'AA' },
    { name: 'منى الشهري', email: 'mona@company.sa', role: 'مدير مبيعات', status: 'inactive', joined: '22 أبريل 2026', avatar: 'MS' },
    { name: 'خالد الدوسري', email: 'khalid@company.sa', role: 'موظف تنفيذي', status: 'active', joined: '1 مايو 2026', avatar: 'KD' },
    { name: 'نورة السعيد', email: 'noura@company.sa', role: 'مندوب مبيعات', status: 'pending', joined: '12 يونيو 2026', avatar: 'NS' },
  ]);

  roles = signal(['مدير النظام', 'مالك', 'مدير مبيعات', 'مندوب مبيعات', 'محاسب', 'مدير الموظفين', 'موظف']);
}
