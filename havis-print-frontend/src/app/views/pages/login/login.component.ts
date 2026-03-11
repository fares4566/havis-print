import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { IconDirective } from '@coreui/icons-angular';
import {
  ButtonDirective,
  CardBodyComponent,
  CardComponent,
  CardGroupComponent,
  ColComponent,
  ContainerComponent,
  FormControlDirective,
  FormDirective,
  InputGroupComponent,
  InputGroupTextDirective,
  RowComponent
} from '@coreui/angular';
import { AuthService } from '../../../services/auth/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  standalone: true,
  imports: [
    CommonModule, FormsModule, RouterModule, ContainerComponent, RowComponent, 
    ColComponent, CardGroupComponent, CardComponent, CardBodyComponent, 
    FormDirective, InputGroupComponent, InputGroupTextDirective, IconDirective, 
    FormControlDirective, ButtonDirective
  ]
})
export class LoginComponent {
  credentials = { username: '', password: '' };
  error = '';
  loading = false;

  private authService = inject(AuthService);
  private router = inject(Router);

  onSubmit() {
    this.error = '';
    if (!this.credentials.username || !this.credentials.password) {
      this.error = 'Please enter username and password';
      return;
    }

    this.loading = true;
    this.authService.login(this.credentials).subscribe({
      next: (res) => {
        this.loading = false;
        if (res.success) {
          this.router.navigate(['/admin/dashboard']);
        }
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.message || 'Login failed';
      }
    });
  }
}
