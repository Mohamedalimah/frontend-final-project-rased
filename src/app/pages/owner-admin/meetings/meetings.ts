import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-meetings',
  imports: [CommonModule, FormsModule],
  templateUrl: './meetings.html',
  styleUrl: './meetings.css'
})
export class Meetings {
  upcomingMeetings = signal([
    { title: 'اجتماع مراجعة المبيعات الشهري', date: 'اليوم', time: '10:00 ص', duration: '60 دقيقة', type: 'internal', attendees: ['FM', 'SQ', 'KD'], location: 'قاعة الاجتماعات A' },
    { title: 'عرض تقديمي لعميل سعودي كورب', date: 'غداً', time: '2:00 م', duration: '90 دقيقة', type: 'client', attendees: ['FM', 'NS'], location: 'عبر الإنترنت (Zoom)' },
    { title: 'جلسة تقييم الأداء الربعية', date: '18 يونيو 2026', time: '11:00 ص', duration: '120 دقيقة', type: 'internal', attendees: ['SQ', 'AA', 'KD'], location: 'مكتب المدير العام' },
    { title: 'ورشة عمل التخطيط الاستراتيجي', date: '20 يونيو 2026', time: '9:00 ص', duration: '180 دقيقة', type: 'strategic', attendees: ['FM', 'SQ', 'AA', 'KD', 'NS'], location: 'قاعة الاجتماعات الكبرى' },
  ]);

  pastMeetings = signal([
    { title: 'اجتماع فريق المبيعات الأسبوعي', date: '10 يونيو 2026', status: 'completed', outcome: 'تمت مراجعة 12 صفقة وتحديد 3 أولويات للأسبوع القادم' },
    { title: 'عرض منتج لشركة الأمل', date: '8 يونيو 2026', status: 'completed', outcome: 'تم تقديم العرض وانتظار القرار خلال أسبوعين' },
  ]);

  // Modal State
  showModal = signal(false);

  // Form Fields
  newMeetingTitle = '';
  newMeetingDate = '';
  newMeetingTime = '';
  newMeetingDuration = '';
  newMeetingType = 'internal';
  newMeetingLocation = '';
  newMeetingAttendees = '';

  openModal() {
    this.showModal.set(true);
  }

  closeModal() {
    this.showModal.set(false);
    this.resetForm();
  }

  saveMeeting() {
    if (!this.newMeetingTitle || !this.newMeetingDate || !this.newMeetingTime) {
      return;
    }

    const attendeesList = this.newMeetingAttendees
      ? this.newMeetingAttendees.split(',').map(a => a.trim().toUpperCase()).filter(a => a.length > 0)
      : ['ME'];

    const newMeeting = {
      title: this.newMeetingTitle,
      date: this.newMeetingDate,
      time: this.newMeetingTime,
      duration: this.newMeetingDuration || '60 دقيقة',
      type: this.newMeetingType,
      attendees: attendeesList,
      location: this.newMeetingLocation || 'مكتب الشركة'
    };

    // Prepend to upcoming meetings
    this.upcomingMeetings.update(meetings => [newMeeting, ...meetings]);
    this.closeModal();
  }

  private resetForm() {
    this.newMeetingTitle = '';
    this.newMeetingDate = '';
    this.newMeetingTime = '';
    this.newMeetingDuration = '';
    this.newMeetingType = 'internal';
    this.newMeetingLocation = '';
    this.newMeetingAttendees = '';
  }
}
