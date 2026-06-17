import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-customers',
  imports: [CommonModule],
  templateUrl: './customers.html',
  styleUrl: './customers.css'
})
export class Customers {
  activeFilter = signal('all');

  customers = signal([
    { company: 'مجموعة التكامل التقني', contact: 'عمر السديس', email: 'omar@integration.sa', lastDeal: '$12,500', rep: 'فهد المطيري', repAvatar: 'FM', status: 'active', lastContact: 'اليوم' },
    { company: 'سعودي كورب للخدمات', contact: 'محمد الزهراني', email: 'mz@saudicorp.sa', lastDeal: '$24,000', rep: 'خالد الدوسري', repAvatar: 'KD', status: 'active', lastContact: 'أمس' },
    { company: 'شركة الأمل للاستشارات', contact: 'هيا الشريف', email: 'haya@amal.sa', lastDeal: '$8,800', rep: 'نورة السعيد', repAvatar: 'NS', status: 'active', lastContact: '12 يونيو' },
    { company: 'مؤسسة الرياض الحديثة', contact: 'بندر العتيبي', email: 'bander@riyadh.sa', lastDeal: '$9,200', rep: 'فهد المطيري', repAvatar: 'FM', status: 'pending', lastContact: '10 يونيو' },
    { company: 'منظومة الأعمال الذكية', contact: 'ليلى الغامدي', email: 'layla@smart.sa', lastDeal: '$18,500', rep: 'منى العسيري', repAvatar: 'MA', status: 'active', lastContact: '9 يونيو' },
    { company: 'الشركة الوطنية للحلول', contact: 'سعد الحربي', email: 'saad@national.sa', lastDeal: '$15,000', rep: 'نورة السعيد', repAvatar: 'NS', status: 'pending', lastContact: '7 يونيو' },
    { company: 'مجموعة الخليج للتجارة', contact: 'ناصر المالكي', email: 'nasser@gulf.sa', lastDeal: '$22,000', rep: 'خالد الدوسري', repAvatar: 'KD', status: 'inactive', lastContact: '1 يونيو' },
  ]);

  filteredCustomers = computed(() => {
    const f = this.activeFilter();
    if (f === 'all') return this.customers();
    return this.customers().filter(c => c.status === f);
  });

  setFilter(f: string) { this.activeFilter.set(f); }
}
