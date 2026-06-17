import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reports',
  imports: [CommonModule],
  templateUrl: './reports.html',
  styleUrl: './reports.css'
})
export class Reports {
  reportCategories = signal([
    { title: 'تقارير المبيعات', icon: 'chart', color: 'primary', reports: [
      { name: 'ملخص المبيعات الشهري', date: '1 يونيو 2026', size: '1.4 MB' },
      { name: 'تقرير الصفقات المغلقة', date: '5 يونيو 2026', size: '0.8 MB' },
      { name: 'أداء فريق المبيعات', date: '10 يونيو 2026', size: '1.1 MB' },
    ]},
    { title: 'التقارير المالية', icon: 'finance', color: 'success', reports: [
      { name: 'بيان الدخل والمصروفات', date: '1 يونيو 2026', size: '2.1 MB' },
      { name: 'تقرير الفواتير المستحقة', date: '7 يونيو 2026', size: '0.6 MB' },
      { name: 'تحليل التدفق النقدي', date: '12 يونيو 2026', size: '1.8 MB' },
    ]},
    { title: 'تقارير الموارد البشرية', icon: 'team', color: 'info', reports: [
      { name: 'تقرير الحضور والانصراف', date: '3 يونيو 2026', size: '0.9 MB' },
      { name: 'طلبات الإجازات المعتمدة', date: '8 يونيو 2026', size: '0.4 MB' },
      { name: 'تقييم أداء الموظفين', date: '11 يونيو 2026', size: '1.3 MB' },
    ]},
  ]);
}
