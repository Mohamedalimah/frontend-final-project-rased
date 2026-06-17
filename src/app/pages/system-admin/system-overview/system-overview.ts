import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-system-overview',
  imports: [CommonModule],
  templateUrl: './system-overview.html',
  styleUrl: './system-overview.css'
})
export class SystemOverview {
  // Admin System Health Metrics
  healthMetrics = signal([
    { name: 'حالة الخوادم الرئيسية', status: 'ممتازة', value: '99.98% Uptime', color: 'success' },
    { name: 'استهلاك المعالج (CPU)', status: 'طبيعي', value: '28% Usage', color: 'primary' },
    { name: 'استهلاك الذاكرة (RAM)', status: 'مستقر', value: '8.4 GB / 16 GB', color: 'info' }
  ]);

  // System Tenants (Companies registered)
  tenants = signal([
    { name: 'مؤسسة رصد لتقنية المعلومات', owner: 'أحمد فهيم', plan: 'الباقة الاحترافية', status: 'نشط', date: '12 يونيو 2026' },
    { name: 'سعودي شيبنج للتوصيل', owner: 'محمد العتيبي', plan: 'الباقة الأساسية', status: 'نشط', date: '10 يونيو 2026' },
    { name: 'شركة المقاولات العربية', owner: 'خالد الحربي', plan: 'الباقة الاحترافية', status: 'معلق سداد', date: '08 يونيو 2026' }
  ]);

  // System Logs
  systemLogs = signal([
    { event: 'تسجيل شركة جديدة: مؤسسة رصد لتقنية المعلومات', time: 'منذ 5 دقائق', type: 'info' },
    { event: 'تحديث كلمة مرور المستخدم: فهد المطيري', time: 'منذ 22 دقيقة', type: 'warning' },
    { event: 'فشل مزامنة الفواتير مع هيئة الزكاة والدخل لـ شركة المقاولات العربية', time: 'منذ ساعة', type: 'error' }
  ]);
}
