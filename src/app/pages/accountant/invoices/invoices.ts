import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({ selector: 'app-invoices', imports: [CommonModule, RouterModule], templateUrl: './invoices.html', styleUrl: './invoices.css' })
export class Invoices {
  invoices = signal([
    { id: 'INV-001', client: 'مجموعة الفوزان للتجارة', amount: '$24,500', date: '15 يونيو 2026', due: '30 يونيو 2026', status: 'paid' },
    { id: 'INV-002', client: 'شركة الأمل للاستشارات', amount: '$8,800', date: '12 يونيو 2026', due: '27 يونيو 2026', status: 'pending' },
    { id: 'INV-003', client: 'سعودي كورب للخدمات', amount: '$15,200', date: '10 يونيو 2026', due: '25 يونيو 2026', status: 'overdue' },
    { id: 'INV-004', client: 'مؤسسة النجاح التقني', amount: '$31,000', date: '5 يونيو 2026', due: '20 يونيو 2026', status: 'paid' },
    { id: 'INV-005', client: 'الشركة الوطنية للحلول', amount: '$6,400', date: '1 يونيو 2026', due: '16 يونيو 2026', status: 'pending' },
  ]);
  stats = signal([
    { label: 'إجمالي الفواتير', value: '$85,900', color: 'primary' },
    { label: 'مدفوعة', value: '$55,500', color: 'success' },
    { label: 'قيد الانتظار', value: '$15,200', color: 'warning' },
    { label: 'متأخرة', value: '$15,200', color: 'danger' },
  ]);
}
