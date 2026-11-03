import { Component, signal } from '@angular/core';
import { UserProfile } from '../../core/models/user.model';

@Component({
  selector: 'app-admin-users',
  standalone: true,
  templateUrl: './admin-users.component.html',
  styleUrl: './admin-users.component.scss'
})
export class AdminUsersComponent {
  readonly users = signal<UserProfile[]>([
    {
      id: 'USR-01',
      email: 'rahul.s@example.com',
      firstName: 'Rahul',
      lastName: 'Sharma',
      phone: '9876543210',
      role: 'CUSTOMER',
      isEmailVerified: true,
      createdAt: '2026-08-10'
    },
    {
      id: 'USR-02',
      email: 'admin.madan@example.com',
      firstName: 'Madan',
      lastName: 'Ghodechor',
      phone: '9822001122',
      role: 'ADMIN',
      isEmailVerified: true,
      createdAt: '2026-01-01'
    }
  ]);
}

