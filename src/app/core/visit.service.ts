import { Injectable } from '@angular/core';
import { AppUser } from './auth.service';

export interface PageVisit {
  id: string;
  username: string;
  name: string;
  page: 'home' | 'summary';
  visitedAt: string;
  durationSeconds: number;
}

@Injectable({ providedIn: 'root' })
export class VisitService {
  private storageKey = 'eidosverse.visits';
  private activeVisit: { visit: PageVisit; startedAt: number } | null = null;

  startVisit(user: AppUser, page: 'home' | 'summary'): void {
    this.finishVisit();
    const visit: PageVisit = {
      id: crypto.randomUUID(),
      username: user.username,
      name: user.name,
      page,
      visitedAt: new Date().toISOString(),
      durationSeconds: 0,
    };
    this.activeVisit = { visit, startedAt: Date.now() };
  }

  finishVisit(): void {
    if (!this.activeVisit) return;
    const elapsed = Math.max(1, Math.round((Date.now() - this.activeVisit.startedAt) / 1000));
    const visit = { ...this.activeVisit.visit, durationSeconds: elapsed };
    const visits = this.getVisits();
    visits.push(visit);
    localStorage.setItem(this.storageKey, JSON.stringify(visits));
    this.activeVisit = null;
  }

  getVisits(): PageVisit[] {
    const raw = localStorage.getItem(this.storageKey);
    if (!raw) return [];
    try {
      return JSON.parse(raw) as PageVisit[];
    } catch {
      return [];
    }
  }

  clearVisits(): void {
    localStorage.removeItem(this.storageKey);
  }
}
