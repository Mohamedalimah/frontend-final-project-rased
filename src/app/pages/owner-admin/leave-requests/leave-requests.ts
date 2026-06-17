import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-leave-requests',
  imports: [CommonModule],
  templateUrl: './leave-requests.html',
  styleUrl: './leave-requests.css'
})
export class LeaveRequests {
  requests = signal([
    { employee: 'فهد المطيري', avatar: 'FM', role: 'مندوب مبيعات', type: 'إجازة سنوية', from: '20 يونيو 2026', to: '25 يونيو 2026', days: 6, status: 'pending', submitted: 'اليوم' },
    { employee: 'سارة القحطاني', avatar: 'SQ', role: 'مدير الموارد البشرية', type: 'إجازة مرضية', from: '18 يونيو 2026', to: '20 يونيو 2026', days: 3, status: 'approved', submitted: 'أمس' },
    { employee: 'خالد الدوسري', avatar: 'KD', role: 'موظف تنفيذي', type: 'إجازة طارئة', from: '16 يونيو 2026', to: '17 يونيو 2026', days: 2, status: 'approved', submitted: '14 يونيو' },
    { employee: 'نورة السعيد', avatar: 'NS', role: 'مندوب مبيعات', type: 'إجازة سنوية', from: '1 يوليو 2026', to: '10 يوليو 2026', days: 10, status: 'pending', submitted: '13 يونيو' },
    { employee: 'عبد الله العتيبي', avatar: 'AA', role: 'محاسب', type: 'إجازة شخصية', from: '22 يونيو 2026', to: '22 يونيو 2026', days: 1, status: 'rejected', submitted: '12 يونيو' },
  ]);

  stats = signal([
    { label: 'إجمالي الطلبات', value: '18', color: 'primary' },
    { label: 'قيد الانتظار', value: '5', color: 'warning' },
    { label: 'معتمدة', value: '11', color: 'success' },
    { label: 'مرفوضة', value: '2', color: 'danger' },
  ]);
}
