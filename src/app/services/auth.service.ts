import { Injectable, signal, computed } from '@angular/core';
import { Router } from '@angular/router';

export interface User {
  name: string;
  email: string;
  role: 'system-admin' | 'owner-admin' | 'accountant' | 'sales-manager' | 'employee-manager' | 'employee' | 'sales-rep';
  roleLabel: string;
  workspaceName: string;
  avatarInitials: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private static readonly STORAGE_KEY = 'rasd_user_session';

  currentUser = signal<User | null>(null);
  isAuthenticated = computed(() => this.currentUser() !== null);
  userRole = computed(() => this.currentUser()?.role || null);

  private mockUsers: Record<string, User> = {
    'admin@rasd.com': {
      name: 'محمد عبد الله',
      email: 'admin@rasd.com',
      role: 'system-admin',
      roleLabel: 'مدير النظام الفني',
      workspaceName: 'لوحة التحكم الفنية',
      avatarInitials: 'مع'
    },
    'owner@rasd.com': {
      name: 'أحمد فهيم',
      email: 'owner@rasd.com',
      role: 'owner-admin',
      roleLabel: 'مالك الشركة',
      workspaceName: 'مؤسسة رصد لتقنية المعلومات',
      avatarInitials: 'أف'
    },
    'accountant@rasd.com': {
      name: 'سارة محمود',
      email: 'accountant@rasd.com',
      role: 'accountant',
      roleLabel: 'المحاسب المالي',
      workspaceName: 'القسم المالي - رصد',
      avatarInitials: 'سم'
    },
    'salesmgr@rasd.com': {
      name: 'خالد منصور',
      email: 'salesmgr@rasd.com',
      role: 'sales-manager',
      roleLabel: 'مدير المبيعات',
      workspaceName: 'إدارة المبيعات - رصد',
      avatarInitials: 'خم'
    },
    'empmgr@rasd.com': {
      name: 'عمر فاروق',
      email: 'empmgr@rasd.com',
      role: 'employee-manager',
      roleLabel: 'مدير الموظفين (HR)',
      workspaceName: 'الموارد البشرية والعمليات',
      avatarInitials: 'عف'
    },
    'employee@rasd.com': {
      name: 'يوسف حسن',
      email: 'employee@rasd.com',
      role: 'employee',
      roleLabel: 'موظف العمليات',
      workspaceName: 'الفريق التقني - رصد',
      avatarInitials: 'يح'
    },
    'sales@rasd.com': {
      name: 'رنا علي',
      email: 'sales@rasd.com',
      role: 'sales-rep',
      roleLabel: 'مندوب المبيعات',
      workspaceName: 'فريق المبيعات الميداني',
      avatarInitials: 'رع'
    }
  };

  constructor(private router: Router) {
    this.loadSession();
  }

  private loadSession() {
    const saved = localStorage.getItem(AuthService.STORAGE_KEY);
    if (saved) {
      try {
        this.currentUser.set(JSON.parse(saved));
      } catch (e) {
        localStorage.removeItem(AuthService.STORAGE_KEY);
      }
    }
  }

  login(email: string): boolean {
    const sanitizedEmail = email.trim().toLowerCase();
    const user = this.mockUsers[sanitizedEmail];
    
    if (user) {
      this.currentUser.set(user);
      localStorage.setItem(AuthService.STORAGE_KEY, JSON.stringify(user));
      this.navigateToDashboard(user.role);
      return true;
    }
    
    // Default fallback to owner-admin if typed anything else for demo simplicity
    const fallbackUser: User = {
      name: 'زائر تجريبي',
      email: email,
      role: 'owner-admin',
      roleLabel: 'مالك الشركة (تجريبي)',
      workspaceName: 'مؤسسة رصد لتقنية المعلومات',
      avatarInitials: 'زت'
    };
    this.currentUser.set(fallbackUser);
    localStorage.setItem(AuthService.STORAGE_KEY, JSON.stringify(fallbackUser));
    this.navigateToDashboard('owner-admin');
    return true;
  }

  logout() {
    this.currentUser.set(null);
    localStorage.removeItem(AuthService.STORAGE_KEY);
    this.router.navigate(['/login']);
  }

  private navigateToDashboard(role: string) {
    switch (role) {
      case 'system-admin':
        this.router.navigate(['/app/sys-admin/overview']);
        break;
      case 'owner-admin':
        this.router.navigate(['/app/owner/dashboard']);
        break;
      case 'accountant':
        this.router.navigate(['/app/accountant/finance']);
        break;
      case 'sales-manager':
        this.router.navigate(['/app/sales-manager/dashboard']);
        break;
      case 'employee-manager':
        this.router.navigate(['/app/emp-manager/team']);
        break;
      case 'employee':
        this.router.navigate(['/app/employee/tasks']);
        break;
      case 'sales-rep':
        this.router.navigate(['/app/sales-rep/dashboard']);
        break;
      default:
        this.router.navigate(['/app/owner/dashboard']);
    }
  }
}
