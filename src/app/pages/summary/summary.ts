import { Component } from '@angular/core';
import { PageVisit, VisitService } from '../../core/visit.service';

@Component({
  selector: 'app-summary',
  templateUrl: './summary.html',
  styleUrl: './summary.css',
})
export class SummaryComponent {
  visits: PageVisit[] = [];
  totalVisits = 0;

  constructor(private visitService: VisitService) {
    this.load();
  }

  load(): void {
    this.visits = this.visitService.getVisits().reverse();
    this.totalVisits = this.visits.length;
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
