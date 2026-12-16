import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { AuthService } from '../../core/auth.service';
import { VisitService } from '../../core/visit.service';

@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './shell.html',
  styleUrl: './shell.css',
})
export class ShellComponent implements OnInit {
  private destroyRef = inject(DestroyRef);

  constructor(
    readonly auth: AuthService,
    private router: Router,
    private visits: VisitService,
  ) {}

  ngOnInit(): void {
    this.track(this.router.url);
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((event) => this.track(event.urlAfterRedirects));
  }

  logout(): void {
    this.visits.finishVisit();
    this.auth.logout();
  }

  private track(url: string): void {
    const user = this.auth.currentUser();
    if (!user) return;
    if (url.startsWith('/summary') && user.role === 'admin') {
      this.visits.startVisit(user, 'summary');
    } else if (url.startsWith('/home')) {
      this.visits.startVisit(user, 'home');
    }
  }
}
