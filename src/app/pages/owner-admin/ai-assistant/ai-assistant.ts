import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface ChatMessage {
  role: 'assistant' | 'user';
  text: string;
  time?: string;
}

@Component({
  selector: 'app-ai-assistant',
  imports: [CommonModule, FormsModule],
  templateUrl: './ai-assistant.html',
  styleUrl: './ai-assistant.css'
})
export class AiAssistant {
  messages = signal<ChatMessage[]>([
    { role: 'assistant', text: 'مرحباً! أنا مساعدك الذكي المتكامل. يمكنني مساعدتك في تحليل بيانات المبيعات، توليد التقارير، وتقديم توصيات استراتيجية لتحسين أداء الشركة. كيف يمكنني مساعدتك اليوم؟', time: '10:00 ص' },
    { role: 'user', text: 'ما هي أفضل فرص المبيعات لدينا هذا الشهر؟', time: '10:01 ص' },
    { role: 'assistant', text: 'بناءً على تحليل بيانات العملاء والصفقات الحالية، إليك أهم الفرص:\n\n🔹 شركة سعودي كورب - صفقة بقيمة $24,000 في مرحلة التفاوض النهائي، احتمال الإغلاق 85%\n🔹 مجموعة التكامل التقني - $12,500 في مرحلة التقديم، يحتاج متابعة فورية\n🔹 مؤسسة الرياض الحديثة - $9,200 لم يتم التواصل منذ 5 أيام\n\nأوصي بتركيز جهود الفريق على سعودي كورب وتحديد موعد اجتماع خلال الـ 48 ساعة القادمة.', time: '10:01 ص' },
  ]);

  suggestions = signal([
    'حلل أداء فريق المبيعات هذا الشهر',
    'ما هي الفواتير المعلقة التي تحتاج متابعة؟',
    'أنشئ ملخصاً لأداء الشركة هذا الربع',
    'توقع الإيرادات للشهر القادم',
  ]);

  inputText = '';
  isTyping = signal(false);

  sendMessage(text?: string) {
    const messageText = text || this.inputText.trim();
    if (!messageText) return;

    const now = new Date();
    const timeStr = now.toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });

    this.messages.update(prev => [...prev, { role: 'user', text: messageText, time: timeStr }]);
    
    if (!text) {
      this.inputText = '';
    }

    this.isTyping.set(true);
    setTimeout(() => {
      this.isTyping.set(false);
      this.generateAIResponse(messageText);
    }, 1200);
  }

  selectSuggestion(suggestion: string) {
    this.sendMessage(suggestion);
  }

  private generateAIResponse(userText: string) {
    let replyText = 'عذراً، لم أفهم استفسارك تماماً كمالك للشركة. يمكنك سؤالي عن أداء الفريق، الفواتير المعلقة، ملخص الربع، أو توقعات الإيرادات.';
    
    const text = userText.toLowerCase();

    if (text.includes('فريق') || text.includes('أداء') || text.includes('المبيعات')) {
      replyText = 'تحليل أداء فريق المبيعات لهذا الشهر:\n\n📈 **إجمالي المبيعات المحققة:** $78,500 (بزيادة 14% عن الشهر الماضي)\n🏆 **أفضل المندوبين أداءً:** خالد الدوسري بمبيعات بلغت $31,000.\n🎯 **نسبة تحقيق الهدف العام:** 82% من الهدف الشهري الكلي.\n\nتوصيات: دعم فريق المبيعات بمزيد من العملاء المحتملين في قطاع التجزئة لوجود طلب متنامٍ فيه.';
    } else if (text.includes('فواتير') || text.includes('معلقة') || text.includes('متابعة')) {
      replyText = 'تقرير الفواتير المعلقة والمتأخرة:\n\n⚠️ هناك **3 فواتير معلقة** بإجمالي قيمة **$14,500**:\n1. فاتورة شركة الأفق الرقمي ($5,500) - مستحقة منذ 3 أيام.\n2. فاتورة مؤسسة الإبداع ($6,000) - تستحق غداً.\n3. فاتورة سعودي إكسبريس ($3,000) - معلقة بانتظار أمر الصرف.\n\nأوصي بتكليف القسم المالي بالتواصل فوراً مع شركة الأفق الرقمي لتجنب تأخر التحصيل.';
    } else if (text.includes('ملخص') || text.includes('الربع') || text.includes('أداء الشركة')) {
      replyText = 'الملخص التنفيذي للربع الحالي:\n\n💵 **صافي الإيرادات:** $245,000\n📈 **نسبة النمو الربع سنوي:** +8.5%\n👥 **الموظفين الجدد:** تم تعيين 3 موظفين جدد في قسم العمليات والمبيعات.\n📊 **كفاءة المشاريع:** ارتفعت نسبة إنجاز المشاريع في وقتها المحدد إلى 92%.\n\nالحالة العامة للشركة: مستقرة وممتازة، وندفقاتنا النقدية كافية لتغطية التوسعات القادمة.';
    } else if (text.includes('توقع') || text.includes('إيرادات') || text.includes('القادم')) {
      replyText = 'التوقعات المالية للشهر القادم (يوليو 2026):\n\n🔮 **الإيرادات المتوقعة:** $92,000 (بنسبة ثقة 90%)\n💼 **الصفقات المرجح إغلاقها:** 4 صفقات بإجمالي قيمة $45,000.\n📉 **معدل النفقات التشغيلية المتوقع:** $48,000.\n💵 **صافي التدفق النقدي المتوقع:** +$44,000.\n\nمؤشر الأداء المالي يشير إلى استمرار النمو بفضل الصفقات الكبيرة قيد التفاوض النهائي.';
    }

    const now = new Date();
    const timeStr = now.toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });
    this.messages.update(prev => [...prev, { role: 'assistant', text: replyText, time: timeStr }]);
  }
}

