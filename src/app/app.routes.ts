import { Routes } from '@angular/router';

export const routes: Routes = [
  // Shared Routes
  { 
    path: '', 
    loadComponent: () => import('./pages/shared/landing-page/landing-page').then(m => m.LandingPage) 
  },
  { 
    path: 'login', 
    loadComponent: () => import('./pages/shared/login/login').then(m => m.Login) 
  },
  { 
    path: 'register', 
    loadComponent: () => import('./pages/shared/register-company/register-company').then(m => m.RegisterCompany) 
  },
  { 
    path: 'unauthorized', 
    loadComponent: () => import('./pages/shared/unauthorized/unauthorized').then(m => m.Unauthorized) 
  },

  // Shell Layout Routes
  {
    path: 'app',
    loadComponent: () => import('./layouts/layout/layout').then(m => m.Layout),
    children: [
      // System Admin
      { 
        path: 'sys-admin/tenants', 
        loadComponent: () => import('./pages/system-admin/tenants/tenants').then(m => m.Tenants) 
      },
      { 
        path: 'sys-admin/tenants/:id', 
        loadComponent: () => import('./pages/system-admin/tenant-detail/tenant-detail').then(m => m.TenantDetail) 
      },
      { 
        path: 'sys-admin/overview', 
        loadComponent: () => import('./pages/system-admin/system-overview/system-overview').then(m => m.SystemOverview) 
      },

      // Owner / Admin
      { 
        path: 'owner/dashboard', 
        loadComponent: () => import('./pages/owner-admin/dashboard/dashboard').then(m => m.Dashboard) 
      },
      { 
        path: 'owner/users', 
        loadComponent: () => import('./pages/owner-admin/user-management/user-management').then(m => m.UserManagement) 
      },
      { 
        path: 'owner/deals', 
        loadComponent: () => import('./pages/owner-admin/deals-pipeline/deals-pipeline').then(m => m.DealsPipeline) 
      },
      { 
        path: 'owner/reports', 
        loadComponent: () => import('./pages/owner-admin/reports/reports').then(m => m.Reports) 
      },
      { 
        path: 'owner/meetings', 
        loadComponent: () => import('./pages/owner-admin/meetings/meetings').then(m => m.Meetings) 
      },
      { 
        path: 'owner/ai-assistant', 
        loadComponent: () => import('./pages/owner-admin/ai-assistant/ai-assistant').then(m => m.AiAssistant) 
      },
      { 
        path: 'owner/leaves', 
        loadComponent: () => import('./pages/owner-admin/leave-requests/leave-requests').then(m => m.LeaveRequests) 
      },
      { 
        path: 'owner/settings', 
        loadComponent: () => import('./pages/owner-admin/settings/settings').then(m => m.Settings) 
      },

      // Accountant
      { 
        path: 'accountant/invoices', 
        loadComponent: () => import('./pages/accountant/invoices/invoices').then(m => m.Invoices) 
      },
      { 
        path: 'accountant/invoices/:id', 
        loadComponent: () => import('./pages/accountant/invoice-detail/invoice-detail').then(m => m.InvoiceDetail) 
      },
      { 
        path: 'accountant/finance', 
        loadComponent: () => import('./pages/accountant/finance-overview/finance-overview').then(m => m.FinanceOverview) 
      },
      { 
        path: 'accountant/customers', 
        loadComponent: () => import('./pages/accountant/customers-readonly/customers-readonly').then(m => m.CustomersReadonly) 
      },

      // Sales Manager
      { 
        path: 'sales-manager/dashboard', 
        loadComponent: () => import('./pages/sales-manager/sales-manager-dashboard/sales-manager-dashboard').then(m => m.SalesManagerDashboard) 
      },
      { 
        path: 'sales-manager/team', 
        loadComponent: () => import('./pages/sales-manager/sales-team/sales-team').then(m => m.SalesTeam) 
      },
      { 
        path: 'sales-manager/customers', 
        loadComponent: () => import('./pages/sales-manager/customers/customers').then(m => m.Customers) 
      },
      { 
        path: 'sales-manager/deals', 
        loadComponent: () => import('./pages/sales-manager/deals-pipeline/deals-pipeline').then(m => m.SalesManagerDealsPipeline) 
      },
      { 
        path: 'sales-manager/tasks', 
        loadComponent: () => import('./pages/sales-manager/tasks/tasks').then(m => m.SalesManagerTasks) 
      },
      { 
        path: 'sales-manager/ai-assistant', 
        loadComponent: () => import('./pages/sales-manager/ai-assistant/ai-assistant').then(m => m.SalesManagerAiAssistant) 
      },

      // Employee Manager
      { 
        path: 'emp-manager/team', 
        loadComponent: () => import('./pages/employee-manager/team-management/team-management').then(m => m.TeamManagement) 
      },
      { 
        path: 'emp-manager/tasks', 
        loadComponent: () => import('./pages/employee-manager/team-tasks-board/team-tasks-board').then(m => m.TeamTasksBoard) 
      },
      { 
        path: 'emp-manager/meetings', 
        loadComponent: () => import('./pages/employee-manager/meetings/meetings').then(m => m.EmployeeManagerMeetings) 
      },
      { 
        path: 'emp-manager/leaves', 
        loadComponent: () => import('./pages/employee-manager/leave-requests/leave-requests').then(m => m.EmployeeManagerLeaveRequests) 
      },
      { 
        path: 'emp-manager/attendance', 
        loadComponent: () => import('./pages/employee-manager/attendance/attendance').then(m => m.EmployeeManagerAttendance) 
      },

      // Employee
      { 
        path: 'employee/tasks', 
        loadComponent: () => import('./pages/employee/my-tasks/my-tasks').then(m => m.MyTasks) 
      },
      { 
        path: 'employee/tasks/:id', 
        loadComponent: () => import('./pages/employee/task-detail/task-detail').then(m => m.TaskDetail) 
      },
      { 
        path: 'employee/attendance', 
        loadComponent: () => import('./pages/employee/attendance/attendance').then(m => m.EmployeeAttendance) 
      },
      { 
        path: 'employee/leaves', 
        loadComponent: () => import('./pages/employee/leave-request/leave-request').then(m => m.EmployeeLeaveRequest) 
      },
      { 
        path: 'employee/profile', 
        loadComponent: () => import('./pages/employee/profile/profile').then(m => m.Profile) 
      },

      // Sales Rep
      { 
        path: 'sales-rep/dashboard', 
        loadComponent: () => import('./pages/sales-rep/sales-dashboard/sales-dashboard').then(m => m.SalesDashboard) 
      },
      { 
        path: 'sales-rep/customers', 
        loadComponent: () => import('./pages/sales-rep/sales-customers/sales-customers').then(m => m.SalesCustomers) 
      },
      { 
        path: 'sales-rep/deals', 
        loadComponent: () => import('./pages/sales-rep/sales-deals/sales-deals').then(m => m.SalesDeals) 
      },
      { 
        path: 'sales-rep/tasks', 
        loadComponent: () => import('./pages/sales-rep/sales-tasks/sales-tasks').then(m => m.SalesTasks) 
      },
      { 
        path: 'sales-rep/ai-assistant', 
        loadComponent: () => import('./pages/sales-rep/ai-assistant/ai-assistant').then(m => m.SalesRepAiAssistant) 
      }
    ]
  },

  // 404 Wildcard Route
  { 
    path: '**', 
    loadComponent: () => import('./pages/shared/not-found/not-found').then(m => m.NotFound) 
  }
];
