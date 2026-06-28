import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface Fixture {
  id: number;
  group: string;
  home: string;
  away: string;
  date: string;
  venue: string;
  homeScore: number | null;
  awayScore: number | null;
}

export interface KnockoutFixture {
  id: number;
  round: string;
  home: string;
  away: string;
  homeScore: number | null;
  awayScore: number | null;
  extraTimeWinner: string | null;
  sortOrder?: number;
}

type AppPage = 'rules' | 'group' | 'knockouts';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'World Cup 2026 Predictions';

  // ── Toggle this to show knockout predictions instead of group stage ──
  knockouts = true;

  page: AppPage = 'rules';

  submitted = false;
  submitting = false;
  submitError = false;

  knockoutRound = 'R32';
  readonly knockoutRounds: string[] = ['R32', 'R16', 'QF', 'SF', 'Final'];
  knockoutComplete = false;
  knockoutSubmitted = false;
  knockoutSubmitting = false;
  knockoutSubmitError = false;

  name = '';

  readonly FORMSPREE = 'https://formspree.io/f/xlevoyko';

  groupFixtures: Fixture[] = [
    { id: 1,  group: 'A', home: 'Mexico',               away: 'South Africa',         date: 'Thu 11 Jun', venue: 'Mexico City, Mexico',    homeScore: null, awayScore: null },
    { id: 2,  group: 'A', home: 'South Korea',           away: 'Czech Republic',       date: 'Fri 12 Jun', venue: 'Zapopan, Mexico',         homeScore: null, awayScore: null },
    { id: 3,  group: 'B', home: 'Canada',                away: 'Bosnia & Herzegovina', date: 'Fri 12 Jun', venue: 'Toronto, Canada',         homeScore: null, awayScore: null },
    { id: 4,  group: 'D', home: 'USA',                   away: 'Paraguay',             date: 'Sat 13 Jun', venue: 'Los Angeles, USA',        homeScore: null, awayScore: null },
    { id: 5,  group: 'B', home: 'Qatar',                 away: 'Switzerland',          date: 'Sat 13 Jun', venue: 'Santa Clara, USA',        homeScore: null, awayScore: null },
    { id: 6,  group: 'C', home: 'Brazil',                away: 'Morocco',              date: 'Sat 13 Jun', venue: 'New Jersey, USA',         homeScore: null, awayScore: null },
    { id: 7,  group: 'C', home: 'Haiti',                 away: 'Scotland',             date: 'Sun 14 Jun', venue: 'Foxborough, USA',         homeScore: null, awayScore: null },
    { id: 8,  group: 'D', home: 'Australia',             away: 'Turkey',               date: 'Sun 14 Jun', venue: 'Vancouver, Canada',       homeScore: null, awayScore: null },
    { id: 9,  group: 'E', home: 'Germany',               away: 'Curacao',              date: 'Sun 14 Jun', venue: 'Houston, USA',            homeScore: null, awayScore: null },
    { id: 10, group: 'F', home: 'Netherlands',           away: 'Japan',                date: 'Sun 14 Jun', venue: 'Arlington, USA',          homeScore: null, awayScore: null },
    { id: 11, group: 'E', home: 'Ivory Coast',           away: 'Ecuador',              date: 'Mon 15 Jun', venue: 'Philadelphia, USA',       homeScore: null, awayScore: null },
    { id: 12, group: 'F', home: 'Sweden',                away: 'Tunisia',              date: 'Mon 15 Jun', venue: 'Guadalupe, Mexico',       homeScore: null, awayScore: null },
    { id: 13, group: 'H', home: 'Spain',                 away: 'Cape Verde',           date: 'Mon 15 Jun', venue: 'Atlanta, USA',            homeScore: null, awayScore: null },
    { id: 14, group: 'G', home: 'Belgium',               away: 'Egypt',                date: 'Mon 15 Jun', venue: 'Seattle, USA',            homeScore: null, awayScore: null },
    { id: 15, group: 'H', home: 'Saudi Arabia',          away: 'Uruguay',              date: 'Mon 15 Jun', venue: 'Miami, USA',              homeScore: null, awayScore: null },
    { id: 16, group: 'G', home: 'Iran',                  away: 'New Zealand',          date: 'Tue 16 Jun', venue: 'Los Angeles, USA',        homeScore: null, awayScore: null },
    { id: 17, group: 'I', home: 'France',                away: 'Senegal',              date: 'Tue 16 Jun', venue: 'New Jersey, USA',         homeScore: null, awayScore: null },
    { id: 18, group: 'I', home: 'Iraq',                  away: 'Norway',               date: 'Tue 16 Jun', venue: 'Foxborough, USA',         homeScore: null, awayScore: null },
    { id: 19, group: 'J', home: 'Argentina',             away: 'Algeria',              date: 'Wed 17 Jun', venue: 'Kansas City, USA',        homeScore: null, awayScore: null },
    { id: 20, group: 'J', home: 'Austria',               away: 'Jordan',               date: 'Wed 17 Jun', venue: 'Santa Clara, USA',        homeScore: null, awayScore: null },
    { id: 21, group: 'K', home: 'Portugal',              away: 'DR Congo',             date: 'Wed 17 Jun', venue: 'Houston, USA',            homeScore: null, awayScore: null },
    { id: 22, group: 'L', home: 'England',               away: 'Croatia',              date: 'Wed 17 Jun', venue: 'Arlington, USA',          homeScore: null, awayScore: null },
    { id: 23, group: 'L', home: 'Ghana',                 away: 'Panama',               date: 'Thu 18 Jun', venue: 'Toronto, Canada',         homeScore: null, awayScore: null },
    { id: 24, group: 'K', home: 'Uzbekistan',            away: 'Colombia',             date: 'Thu 18 Jun', venue: 'Mexico City, Mexico',     homeScore: null, awayScore: null },
    { id: 25, group: 'A', home: 'Czech Republic',        away: 'South Africa',         date: 'Thu 18 Jun', venue: 'Atlanta, USA',            homeScore: null, awayScore: null },
    { id: 26, group: 'B', home: 'Switzerland',           away: 'Bosnia & Herzegovina', date: 'Thu 18 Jun', venue: 'Los Angeles, USA',        homeScore: null, awayScore: null },
    { id: 27, group: 'B', home: 'Canada',                away: 'Qatar',                date: 'Thu 18 Jun', venue: 'Vancouver, Canada',       homeScore: null, awayScore: null },
    { id: 28, group: 'A', home: 'Mexico',                away: 'South Korea',          date: 'Fri 19 Jun', venue: 'Zapopan, Mexico',         homeScore: null, awayScore: null },
    { id: 29, group: 'D', home: 'USA',                   away: 'Australia',            date: 'Fri 19 Jun', venue: 'Seattle, USA',            homeScore: null, awayScore: null },
    { id: 30, group: 'C', home: 'Scotland',              away: 'Morocco',              date: 'Fri 19 Jun', venue: 'Foxborough, USA',         homeScore: null, awayScore: null },
    { id: 31, group: 'C', home: 'Brazil',                away: 'Haiti',                date: 'Sat 20 Jun', venue: 'Philadelphia, USA',       homeScore: null, awayScore: null },
    { id: 32, group: 'D', home: 'Turkey',                away: 'Paraguay',             date: 'Sat 20 Jun', venue: 'Santa Clara, USA',        homeScore: null, awayScore: null },
    { id: 33, group: 'F', home: 'Netherlands',           away: 'Sweden',               date: 'Sat 20 Jun', venue: 'Houston, USA',            homeScore: null, awayScore: null },
    { id: 34, group: 'E', home: 'Germany',               away: 'Ivory Coast',          date: 'Sat 20 Jun', venue: 'Toronto, Canada',         homeScore: null, awayScore: null },
    { id: 35, group: 'E', home: 'Ecuador',               away: 'Curacao',              date: 'Sun 21 Jun', venue: 'Kansas City, USA',        homeScore: null, awayScore: null },
    { id: 36, group: 'F', home: 'Tunisia',               away: 'Japan',                date: 'Sun 21 Jun', venue: 'Guadalupe, Mexico',       homeScore: null, awayScore: null },
    { id: 37, group: 'H', home: 'Spain',                 away: 'Saudi Arabia',         date: 'Sun 21 Jun', venue: 'Atlanta, USA',            homeScore: null, awayScore: null },
    { id: 38, group: 'G', home: 'Belgium',               away: 'Iran',                 date: 'Sun 21 Jun', venue: 'Los Angeles, USA',        homeScore: null, awayScore: null },
    { id: 39, group: 'H', home: 'Uruguay',               away: 'Cape Verde',           date: 'Sun 21 Jun', venue: 'Miami, USA',              homeScore: null, awayScore: null },
    { id: 40, group: 'G', home: 'New Zealand',           away: 'Egypt',                date: 'Mon 22 Jun', venue: 'Vancouver, Canada',       homeScore: null, awayScore: null },
    { id: 41, group: 'J', home: 'Argentina',             away: 'Austria',              date: 'Mon 22 Jun', venue: 'Arlington, USA',          homeScore: null, awayScore: null },
    { id: 42, group: 'I', home: 'France',                away: 'Iraq',                 date: 'Mon 22 Jun', venue: 'Philadelphia, USA',       homeScore: null, awayScore: null },
    { id: 43, group: 'I', home: 'Norway',                away: 'Senegal',              date: 'Tue 23 Jun', venue: 'Toronto, Canada',         homeScore: null, awayScore: null },
    { id: 44, group: 'J', home: 'Jordan',                away: 'Algeria',              date: 'Tue 23 Jun', venue: 'Santa Clara, USA',        homeScore: null, awayScore: null },
    { id: 45, group: 'K', home: 'Portugal',              away: 'Uzbekistan',           date: 'Tue 23 Jun', venue: 'Houston, USA',            homeScore: null, awayScore: null },
    { id: 46, group: 'L', home: 'England',               away: 'Ghana',                date: 'Tue 23 Jun', venue: 'Foxborough, USA',         homeScore: null, awayScore: null },
    { id: 47, group: 'L', home: 'Panama',                away: 'Croatia',              date: 'Wed 24 Jun', venue: 'Foxborough, USA',         homeScore: null, awayScore: null },
    { id: 48, group: 'K', home: 'Colombia',              away: 'DR Congo',             date: 'Wed 24 Jun', venue: 'Zapopan, Mexico',         homeScore: null, awayScore: null },
    { id: 49, group: 'B', home: 'Switzerland',           away: 'Canada',               date: 'Wed 24 Jun', venue: 'Vancouver, Canada',       homeScore: null, awayScore: null },
    { id: 50, group: 'B', home: 'Bosnia & Herzegovina',  away: 'Qatar',                date: 'Wed 24 Jun', venue: 'Seattle, USA',            homeScore: null, awayScore: null },
    { id: 51, group: 'C', home: 'Morocco',               away: 'Haiti',                date: 'Wed 24 Jun', venue: 'Atlanta, USA',            homeScore: null, awayScore: null },
    { id: 52, group: 'C', home: 'Scotland',              away: 'Brazil',               date: 'Wed 24 Jun', venue: 'Miami, USA',              homeScore: null, awayScore: null },
    { id: 53, group: 'A', home: 'South Africa',          away: 'South Korea',          date: 'Thu 25 Jun', venue: 'Guadalupe, Mexico',       homeScore: null, awayScore: null },
    { id: 54, group: 'A', home: 'Czech Republic',        away: 'Mexico',               date: 'Thu 25 Jun', venue: 'Mexico City, Mexico',     homeScore: null, awayScore: null },
    { id: 55, group: 'E', home: 'Curacao',               away: 'Ivory Coast',          date: 'Thu 25 Jun', venue: 'Philadelphia, USA',       homeScore: null, awayScore: null },
    { id: 56, group: 'E', home: 'Ecuador',               away: 'Germany',              date: 'Thu 25 Jun', venue: 'New Jersey, USA',         homeScore: null, awayScore: null },
    { id: 57, group: 'F', home: 'Tunisia',               away: 'Netherlands',          date: 'Fri 26 Jun', venue: 'Kansas City, USA',        homeScore: null, awayScore: null },
    { id: 58, group: 'F', home: 'Japan',                 away: 'Sweden',               date: 'Fri 26 Jun', venue: 'Arlington, USA',          homeScore: null, awayScore: null },
    { id: 59, group: 'D', home: 'Turkey',                away: 'USA',                  date: 'Fri 26 Jun', venue: 'Los Angeles, USA',        homeScore: null, awayScore: null },
    { id: 60, group: 'D', home: 'Paraguay',              away: 'Australia',            date: 'Fri 26 Jun', venue: 'Santa Clara, USA',        homeScore: null, awayScore: null },
    { id: 61, group: 'I', home: 'Norway',                away: 'France',               date: 'Fri 26 Jun', venue: 'Foxborough, USA',         homeScore: null, awayScore: null },
    { id: 62, group: 'I', home: 'Senegal',               away: 'Iraq',                 date: 'Fri 26 Jun', venue: 'Toronto, Canada',         homeScore: null, awayScore: null },
    { id: 63, group: 'H', home: 'Cape Verde',            away: 'Saudi Arabia',         date: 'Sat 27 Jun', venue: 'Houston, USA',            homeScore: null, awayScore: null },
    { id: 64, group: 'H', home: 'Uruguay',               away: 'Spain',                date: 'Sat 27 Jun', venue: 'Zapopan, Mexico',         homeScore: null, awayScore: null },
    { id: 65, group: 'G', home: 'New Zealand',           away: 'Belgium',              date: 'Sat 27 Jun', venue: 'Vancouver, Canada',       homeScore: null, awayScore: null },
    { id: 66, group: 'G', home: 'Egypt',                 away: 'Iran',                 date: 'Sat 27 Jun', venue: 'Seattle, USA',            homeScore: null, awayScore: null },
    { id: 67, group: 'L', home: 'Panama',                away: 'England',              date: 'Sat 27 Jun', venue: 'New Jersey, USA',         homeScore: null, awayScore: null },
    { id: 68, group: 'L', home: 'Croatia',               away: 'Ghana',                date: 'Sat 27 Jun', venue: 'Philadelphia, USA',       homeScore: null, awayScore: null },
    { id: 69, group: 'K', home: 'Colombia',              away: 'Portugal',             date: 'Sun 28 Jun', venue: 'Miami, USA',              homeScore: null, awayScore: null },
    { id: 70, group: 'K', home: 'DR Congo',              away: 'Uzbekistan',           date: 'Sun 28 Jun', venue: 'Atlanta, USA',            homeScore: null, awayScore: null },
    { id: 71, group: 'J', home: 'Algeria',               away: 'Austria',              date: 'Sun 28 Jun', venue: 'Kansas City, USA',        homeScore: null, awayScore: null },
    { id: 72, group: 'J', home: 'Jordan',                away: 'Argentina',            date: 'Sun 28 Jun', venue: 'Arlington, USA',          homeScore: null, awayScore: null },
  ];

  readonly initialR32: KnockoutFixture[] = [
    { id: 1,  round: 'R32', home: 'Germany',             away: 'Paraguay',             homeScore: null, awayScore: null, extraTimeWinner: null, sortOrder: 3  },
    { id: 2,  round: 'R32', home: 'France',              away: 'Sweden',               homeScore: null, awayScore: null, extraTimeWinner: null, sortOrder: 6  },
    { id: 3,  round: 'R32', home: 'South Africa',        away: 'Canada',               homeScore: null, awayScore: null, extraTimeWinner: null, sortOrder: 1  },
    { id: 4,  round: 'R32', home: 'Netherlands',         away: 'Morocco',              homeScore: null, awayScore: null, extraTimeWinner: null, sortOrder: 4  },
    { id: 5,  round: 'R32', home: 'Portugal',            away: 'Croatia',              homeScore: null, awayScore: null, extraTimeWinner: null, sortOrder: 12 },
    { id: 6,  round: 'R32', home: 'Spain',               away: 'Austria',              homeScore: null, awayScore: null, extraTimeWinner: null, sortOrder: 11 },
    { id: 7,  round: 'R32', home: 'USA',                 away: 'Bosnia & Herzegovina', homeScore: null, awayScore: null, extraTimeWinner: null, sortOrder: 10 },
    { id: 8,  round: 'R32', home: 'Belgium',             away: 'South Korea',          homeScore: null, awayScore: null, extraTimeWinner: null, sortOrder: 9  },
    { id: 9,  round: 'R32', home: 'Brazil',              away: 'Japan',                homeScore: null, awayScore: null, extraTimeWinner: null, sortOrder: 2  },
    { id: 10, round: 'R32', home: 'Ivory Coast',         away: 'Norway',               homeScore: null, awayScore: null, extraTimeWinner: null, sortOrder: 5  },
    { id: 11, round: 'R32', home: 'Mexico',              away: 'Ecuador',              homeScore: null, awayScore: null, extraTimeWinner: null, sortOrder: 7  },
    { id: 12, round: 'R32', home: 'England',             away: 'Senegal',              homeScore: null, awayScore: null, extraTimeWinner: null, sortOrder: 8  },
    { id: 13, round: 'R32', home: 'Argentina',           away: 'Cape Verde',           homeScore: null, awayScore: null, extraTimeWinner: null, sortOrder: 15 },
    { id: 14, round: 'R32', home: 'Australia',           away: 'Egypt',                homeScore: null, awayScore: null, extraTimeWinner: null, sortOrder: 14 },
    { id: 15, round: 'R32', home: 'Switzerland',         away: 'Iran',                 homeScore: null, awayScore: null, extraTimeWinner: null, sortOrder: 13 },
    { id: 16, round: 'R32', home: 'Colombia',            away: 'Ghana',                homeScore: null, awayScore: null, extraTimeWinner: null, sortOrder: 16 },
  ];

  knockoutFixturesByRound: { [round: string]: KnockoutFixture[] } = {
    R32: this.clone(this.initialR32),
    R16: [], QF: [], SF: [], Final: []
  };

  constructor(private http: HttpClient) { this.buildGroups(); }

  get currentKnockoutFixtures(): KnockoutFixture[] {
    return this.knockoutFixturesByRound[this.knockoutRound] || [];
  }

  get currentKnockoutFixturesSorted(): KnockoutFixture[] {
    return [...this.currentKnockoutFixtures].sort((a, b) => (a.sortOrder ?? a.id) - (b.sortOrder ?? b.id));
  }

  get roundLabel(): string {
    return this.labelFor(this.knockoutRound);
  }

  labelFor(round: string): string {
    const map: { [k: string]: string } = {
      R32: 'Round of 32', R16: 'Round of 16', QF: 'Quarter Finals', SF: 'Semi Finals', Final: 'Final'
    };
    return map[round] || round;
  }

  get allGroupFilled(): boolean {
    return this.groupFixtures.every(f => f.homeScore !== null && f.awayScore !== null);
  }

  get allKnockoutFilled(): boolean {
    return this.currentKnockoutFixtures.every(f =>
      f.homeScore !== null && f.awayScore !== null &&
      (f.homeScore !== f.awayScore || !!f.extraTimeWinner)
    );
  }

  isDrawn(f: KnockoutFixture): boolean {
    return f.homeScore !== null && f.awayScore !== null && f.homeScore === f.awayScore;
  }

  clone(fixtures: KnockoutFixture[]): KnockoutFixture[] {
    return fixtures.map(f => ({ ...f }));
  }

  winnerOf(f: KnockoutFixture): string {
    if (f.homeScore === null || f.awayScore === null) return '?';
    if (f.homeScore > f.awayScore) return f.home;
    if (f.awayScore > f.homeScore) return f.away;
    return f.extraTimeWinner || '?';
  }

  advanceRound(): void {
    const winners = this.currentKnockoutFixtures.map(f => this.winnerOf(f));
    const idx = this.knockoutRounds.indexOf(this.knockoutRound);
    const nextRound = this.knockoutRounds[idx + 1];
    if (!nextRound) return;

    const next: KnockoutFixture[] = [];
    for (let i = 0; i < winners.length; i += 2) {
      next.push({ id: i / 2 + 1, round: nextRound, home: winners[i] || '?', away: winners[i + 1] || '?', homeScore: null, awayScore: null, extraTimeWinner: null });
    }
    this.knockoutFixturesByRound[nextRound] = next;
    this.knockoutRound = nextRound;
    if (nextRound === 'Final') this.knockoutComplete = false;
  }

  get isLastRound(): boolean {
    return this.knockoutRound === 'Final';
  }

  groupsByLetter: { letter: string; fixtures: Fixture[] }[] = [];

  private buildGroups(): void {
    const map: { [k: string]: Fixture[] } = {};
    for (const f of this.groupFixtures) {
      (map[f.group] = map[f.group] || []).push(f);
    }
    this.groupsByLetter = Object.keys(map).sort().map(l => ({ letter: l, fixtures: map[l] }));
  }

  resetAll(): void {
    this.name = '';
    this.submitted = false;
    this.submitting = false;
    this.submitError = false;
    this.knockoutSubmitted = false;
    this.knockoutSubmitting = false;
    this.knockoutSubmitError = false;
    this.knockoutRound = 'R32';
    this.knockoutFixturesByRound = { R32: this.clone(this.initialR32), R16: [], QF: [], SF: [], Final: [] };
    // Reset all group fixture scores
    this.groupFixtures.forEach(f => { f.homeScore = null; f.awayScore = null; });
    this.page = 'rules';
  }

  buildGroupCsv(): string {
    return this.groupFixtures.map(f => `${f.homeScore},${f.awayScore}`).join('\n');
  }

  buildGroupReadable(): string {
    return this.groupFixtures.map(f => `${f.home} ${f.homeScore}-${f.awayScore} ${f.away}`).join('\n');
  }

  buildKnockoutCsv(): string {
    const lines: string[] = [];
    for (const round of this.knockoutRounds) {
      const fixtures = this.knockoutFixturesByRound[round] || [];
      if (!fixtures.length) break;
      lines.push(`--- ${this.labelFor(round)} ---`);
      for (const f of fixtures) {
        const line = round === 'R32'
          ? `${f.homeScore},${f.awayScore}`
          : `${f.home.toUpperCase()},${f.away.toUpperCase()},${f.homeScore},${f.awayScore}`;
        lines.push(line);
      }
      if (round === 'Final') {
        const final = fixtures[0];
        lines.push(this.winnerOf(final).toUpperCase());
      }
    }
    return lines.join('\n');
  }

  buildKnockoutReadable(): string {
    const lines: string[] = [];
    for (const round of this.knockoutRounds) {
      const fixtures = this.knockoutFixturesByRound[round] || [];
      if (!fixtures.length) break;
      lines.push(`--- ${this.labelFor(round)} ---`);
      for (const f of fixtures) {
        let line = `${f.home} ${f.homeScore}-${f.awayScore} ${f.away}`;
        if (f.homeScore === f.awayScore && f.extraTimeWinner) line += ` (ET/pens: ${f.extraTimeWinner})`;
        lines.push(line);
      }
    }
    return lines.join('\n');
  }

  submitGroup(): void {
    if (!this.allGroupFilled || !this.name.trim()) return;
    this.submitting = true;
    this.submitError = false;
    const body = new FormData();
    body.append('name', this.name);
    body.append('stage', 'Group Stage');
    body.append('predictions', this.buildGroupCsv());
    body.append('predictions_readable', this.buildGroupReadable());
    this.http.post(this.FORMSPREE, body).subscribe({
      next: () => { this.submitting = false; this.submitted = true; },
      error: () => { this.submitting = false; this.submitError = true; }
    });
  }

  submitKnockouts(): void {
    if (!this.name.trim()) return;
    this.knockoutSubmitting = true;
    this.knockoutSubmitError = false;
    const body = new FormData();
    body.append('name', this.name);
    body.append('stage', 'Knockout Stage');
    body.append('predictions', this.buildKnockoutCsv());
    body.append('predictions_readable', this.buildKnockoutReadable());
    this.http.post(this.FORMSPREE, body).subscribe({
      next: () => { this.knockoutSubmitting = false; this.knockoutSubmitted = true; },
      error: () => { this.knockoutSubmitting = false; this.knockoutSubmitError = true; }
    });
  }

  goToStart(): void {
    this.page = this.knockouts ? 'knockouts' : 'group';
    if (this.knockouts) {
      this.knockoutRound = 'R32';
      this.knockoutFixturesByRound = { R32: this.clone(this.initialR32), R16: [], QF: [], SF: [], Final: [] };
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  trackById(_: number, item: { id: number }): number { return item.id; }
}
