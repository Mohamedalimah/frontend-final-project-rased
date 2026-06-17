import { Component, inject } from '@angular/core';
import { RouterLink, Router, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [RouterLink, CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  private authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  email = '';
  password = '';
  errorMessage = '';

  // If already authenticated, redirect away from login
  constructor() {
    if (this.authService.isAuthenticated()) {
      this.redirectAfterLogin();
    }
  }

  demoAccounts = [
    { email: 'owner@rasd.com', label: 'مالك الشركة', role: 'owner-admin' },
    { email: 'admin@rasd.com', label: 'مدير النظام الفني', role: 'system-admin' },
    { email: 'salesmgr@rasd.com', label: 'مدير المبيعات', role: 'sales-manager' },
    { email: 'empmgr@rasd.com', label: 'مدير الموظفين (HR)', role: 'employee-manager' },
    { email: 'employee@rasd.com', label: 'موظف العمليات', role: 'employee' },
    { email: 'sales@rasd.com', label: 'مندوب المبيعات', role: 'sales-rep' },
    { email: 'accountant@rasd.com', label: 'المحاسب المالي', role: 'accountant' }
  ];

  onSubmit() {
    this.errorMessage = '';
    if (!this.email) {
      this.errorMessage = 'الرجاء إدخال البريد الإلكتروني';
      return;
    }
    const success = this.authService.login(this.email);
    if (!success) {
      this.errorMessage = 'البريد الإلكتروني غير مسجل في النظام';
    } else {
      this.redirectAfterLogin();
    }
  }

  selectDemoAccount(email: string) {
    this.email = email;
    this.password = '••••••••';
    this.errorMessage = '';
    this.authService.login(email);
    this.redirectAfterLogin();
  }

  private redirectAfterLogin() {
    // Honor the returnUrl if set by authGuard
    const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');
    if (returnUrl) {
      this.router.navigateByUrl(returnUrl);
    }
    // Otherwise AuthService.navigateToDashboard() already handles it
  }
}
