import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="vh-100 bg-light">
      <nav class="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
        <div class="container">
          <a class="navbar-brand fw-bold" href="#">Dashboard</a>
          <button class="btn btn-light" (click)="logout()">Logout</button>
        </div>
      </nav>
      
      <div class="container mt-5">
        <div class="card shadow-sm border-0 rounded-3">
          <div class="card-body p-5 text-center">
            <h2 class="fw-bold mb-3">Welcome to your Dashboard</h2>
            <p class="text-muted fs-5">You have successfully logged in via the secure lazy-loaded auth module.</p>
          </div>
        </div>
      </div>
    </div>
  `
})
export class DashboardComponent {
  constructor(private authService: AuthService, private router: Router) {}

  logout() {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }
}
