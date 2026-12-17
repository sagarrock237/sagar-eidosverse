import { Component } from '@angular/core';
import { AuthService } from '../../core/auth.service';
import { PageVisit, VisitService } from '../../core/visit.service';

interface UserVisitSummary {
  name: string;
  username: string;
  visitCount: number;
}

@Component({
  selector: 'app-summary',
  templateUrl: './summary.html',
  styleUrl: './summary.css',
})
export class SummaryComponent {
  visits: PageVisit[] = [];
  userVisitSummaries: UserVisitSummary[] = [];

  constructor(
    private visitService: VisitService,
    private authService: AuthService,
  ) {
    this.load();
  }

  load(): void {
    this.visits = this.visitService.getVisits().reverse();
    this.userVisitSummaries = this.authService.users.map((user) => ({
      name: user.name,
      username: user.username,
      visitCount: this.visits.filter((visit) => visit.username === user.username).length,
    }));
  }

  clear(): void {
    this.visitService.clearVisits();
    this.load();
  }

  formatDuration(seconds: number): string {
    if (seconds < 60) return `${seconds}s`;
    return `${Math.floor(seconds / 60)}m ${seconds % 60}s`;
  }

  formatDate(value: string): string {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    }).format(new Date(value));
  }
}
