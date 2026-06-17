import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tenant-detail',
  imports: [CommonModule],
  templateUrl: './tenant-detail.html',
  styleUrl: './tenant-detail.css'
})
export class TenantDetail {
  tenant = signal({
    name: 'شركة رصد للحلول المتكاملة', owner: 'أحمد فهيم', email: 'ahmed@rasd.sa', phone: '+966 11 123 4567',
    plan: 'احترافي', status: 'active', users: 24, date: '10 يناير 2026', location: 'الرياض، المملكة العربية السعودية',
    modules: ['CRM', 'HR', 'المحاسبة', 'AI Assistant', 'التقارير'],
  });

  usageStats = signal([
    { label: 'المستخدمون النشطون', value: '22 / 30', percent: 73, color: 'primary' },
    { label: 'مساحة التخزين', value: '4.2 GB / 10 GB', percent: 42, color: 'info' },
    { label: 'طلبات API الشهرية', value: '8,400 / 15,000', percent: 56, color: 'warning' },
  ]);

  recentActivity = signal([
    { action: 'تسجيل دخول المالك', time: 'منذ 5 دقائق', type: 'info' },
    { action: 'إضافة مستخدم جديد (نورة السعيد)', time: 'منذ ساعتين', type: 'success' },
    { action: 'تحديث إعدادات الفوترة', time: 'أمس 03:45 م', type: 'warning' },
    { action: 'تصدير تقرير المبيعات الشهري', time: 'أمس 11:20 ص', type: 'info' },
  ]);
}
