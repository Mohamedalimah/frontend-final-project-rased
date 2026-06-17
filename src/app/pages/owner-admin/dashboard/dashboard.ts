import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
  // Summary Stats
  stats = signal([
    { title: 'إجمالي المبيعات والصفقات', value: '$84,230', desc: 'مقارنة بالشهر الماضي', change: '+12.4%', isPositive: true, color: 'primary' },
    { title: 'الفواتير المعلقة', value: '$12,400', desc: 'بانتظار السداد الفوري', change: '-4.8%', isPositive: true, color: 'warning' },
    { title: 'نسبة الحضور اليومي', value: '96.2%', desc: 'متوسط حضور الموظفين', change: '+2.1%', isPositive: true, color: 'success' },
    { title: 'المهام قيد الإنجاز', value: '28 / 32', desc: 'معدل إتمام 88%', change: '+8.5%', isPositive: true, color: 'info' }
  ]);

  // Recent CRM Deals
  recentDeals = signal([
    { client: 'مجموعة الفوزان للتجارة', amount: '$24,500', stage: 'تفاوض نهائي', date: 'اليوم، 10:30 ص', status: 'pending' },
    { client: 'شركة الرياض للخدمات اللوجستية', amount: '$12,000', stage: 'تقديم العرض', date: 'أمس، 04:15 م', status: 'active' },
    { client: 'سعودي ماركت المتكامل', amount: '$8,500', stage: 'تم الإغلاق بنجاح', date: '11 يونيو 2026', status: 'completed' },
    { client: 'مؤسسة الحلول الرقمية', amount: '$15,000', stage: 'عقد تحت الدراسة', date: '09 يونيو 2026', status: 'active' }
  ]);

  // Top Performing Employees
  topEmployees = signal([
    { name: 'فهد المطيري', role: 'مبيعات الشركات', progress: 95, target: '$50,000', sales: '$47,500', avatar: 'FM' },
    { name: 'سارة القحطاني', role: 'إدارة وتنسيق المشاريع', progress: 88, target: '20 مهمة', sales: '18 مهمة', avatar: 'SQ' },
    { name: 'عبد الله العتيبي', role: 'دعم وخدمة العملاء', progress: 84, target: '$30,000', sales: '$25,200', avatar: 'AA' }
  ]);
}
