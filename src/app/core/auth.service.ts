import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

export type UserRole = 'admin' | 'member';

export interface AppUser {
  username: string;
  password: string;
  role: UserRole;
  name: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private sessionKey = 'eidosverse.session';

  users: AppUser[] = [
    { username: 'user1@localhost', password: 'user1@12345678', role: 'member', name: 'Alex Morgan' },
    { username: 'user2@localhost', password: 'user2@12345678', role: 'member', name: 'Sam Taylor' },
    { username: 'admin1@localhost', password: 'admin1@87651234', role: 'admin', name: 'Jordan Lee' },
  ];

   currentUser = signal<AppUser | null>(this.readSession());

  constructor(private router: Router) {}

  login(username: string, password: string): boolean {
    const user = this.users.find(
      (item) => item.username === username.trim() && item.password === password,
    );
    if (!user) return false;
    localStorage.setItem(this.sessionKey, JSON.stringify(user));
    this.currentUser.set(user);
    return true;
  }

  logout(): void {
    localStorage.removeItem(this.sessionKey);
    this.currentUser.set(null);
    this.router.navigate(['/login']);
  }

  private readSession(): AppUser | null {
    const raw = localStorage.getItem(this.sessionKey);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as AppUser;
    } catch {
      localStorage.removeItem(this.sessionKey);
      return null;
    }
  }
}
