import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class LoginComponent {
  username = '';
  password = '';
  showPassword = false;
  readonly error = signal('');

  constructor(
    private auth: AuthService,
    private router: Router,
  ) {}

  submit() {
    this.error.set('');
    if (!this.username || !this.password) {
      this.error.set('Please enter both your username and password.');
      return;
    }
    if (!this.auth.login(this.username, this.password)) {
      this.error.set('The username or password is incorrect.');
      return;
    }
    const destination = this.auth.currentUser()?.role === 'admin' ? '/summary' : '/home';
    this.router.navigate([destination]);
  }
}
