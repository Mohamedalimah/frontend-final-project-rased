import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-tenants',
  imports: [CommonModule, RouterModule],
  templateUrl: './tenants.html',
  styleUrl: './tenants.css'
})
export class Tenants {
  tenants = signal([
    { id: 1, name: 'شركة رصد للحلول المتكاملة', owner: 'أحمد فهيم', plan: 'احترافي', users: 24, status: 'active', date: '10 يناير 2026', revenue: '$299/شهر' },
    { id: 2, name: 'مجموعة الفوزان للتجارة', owner: 'فهد الفوزان', plan: 'مؤسسات', users: 52, status: 'active', date: '15 فبراير 2026', revenue: '$599/شهر' },
    { id: 3, name: 'شركة الأمل للاستشارات', owner: 'منى الشهري', plan: 'أساسي', users: 8, status: 'active', date: '22 مارس 2026', revenue: '$99/شهر' },
    { id: 4, name: 'سعودي ماركت المتكامل', owner: 'خالد العمري', plan: 'احترافي', users: 18, status: 'suspended', date: '5 أبريل 2026', revenue: '$299/شهر' },
    { id: 5, name: 'مؤسسة النجاح التقني', owner: 'عبد الرحمن السيد', plan: 'مؤسسات', users: 65, status: 'active', date: '11 مايو 2026', revenue: '$599/شهر' },
    { id: 6, name: 'الشركة الوطنية للحلول', owner: 'سارة المطيري', plan: 'أساسي', users: 5, status: 'trial', date: '1 يونيو 2026', revenue: 'تجريبي' },
  ]);

  stats = signal([
    { label: 'إجمالي الشركات', value: '42', color: 'primary' },
    { label: 'شركات نشطة', value: '36', color: 'success' },
    { label: 'فترة تجريبية', value: '4', color: 'info' },
    { label: 'معلقة', value: '2', color: 'warning' },
  ]);
}
