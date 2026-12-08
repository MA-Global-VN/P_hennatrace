import { addDays, daysBetween, isIsoDate, localDate } from '../dates';
import { COMING_UP_DAYS, OCCASION_DATES, comingUp, comingUpTextEn, isCollection, isWeddingSeason } from '../occasions';

describe('§8 "Coming up" card with a fixed clock', () => {
  it('2027-10-17: Karva Chauth (18/10) and Diwali (29/10) both within 30 days → the nearest', () => {
    const c = comingUp('2027-10-17');
    expect(c).toMatchObject({ kind: 'dated', event: 'karva_chauth', occasion: 'karva_chauth', inDays: 1 });
    expect(comingUpTextEn(c)).toBe('Coming up: Karva Chauth · in 1 day');
  });

  it('2027-10-20 → Diwali in 9 days', () => {
    const c = comingUp('2027-10-20');
    expect(c).toMatchObject({ kind: 'dated', event: 'diwali', occasion: 'diwali', inDays: 9 });
    expect(comingUpTextEn(c)).toBe('Coming up: Diwali · in 9 days');
  });

  it('2027-07-01 → plain "Wedding" (nothing within 30 days, not wedding season)', () => {
    expect(comingUp('2027-07-01')).toEqual({ kind: 'wedding', occasion: 'wedding' });
    expect(comingUpTextEn(comingUp('2027-07-01'))).toBe('Wedding');
  });

  it('2026-12-08 → "Wedding season is here"', () => {
    expect(comingUp('2026-12-08')).toEqual({ kind: 'wedding_season', occasion: 'wedding' });
    expect(comingUpTextEn(comingUp('2026-12-08'))).toBe('Wedding season is here');
  });
});

describe('§3.3 rules', () => {
  it('the window is 0–30 days ahead: the day itself = "today", day 31 is out, yesterday is out', () => {
    expect(comingUp('2027-10-29')).toMatchObject({ event: 'diwali', inDays: 0 });
    expect(comingUpTextEn(comingUp('2027-10-29'))).toBe('Coming up: Diwali · today');
    expect(comingUp(addDays('2027-03-09', -COMING_UP_DAYS))).toMatchObject({ event: 'eid_al_fitr', inDays: 30 });
    expect(comingUp(addDays('2027-03-09', -31))).toMatchObject({ kind: 'wedding_season' }); // 6 Feb: season, Eid too far
    expect(comingUp('2027-10-30').kind).toBe('wedding'); // Diwali was yesterday, season starts 1 Nov
  });

  it('a dated occasion beats wedding season (Eid al-Fitr 2028 in February)', () => {
    expect(comingUp('2028-02-10')).toMatchObject({ kind: 'dated', event: 'eid_al_fitr', occasion: 'eid', inDays: 17 });
  });

  it('wedding season: 1 Nov – 28/29 Feb, both ends included', () => {
    expect(isWeddingSeason('2026-11-01')).toBe(true);
    expect(isWeddingSeason('2026-10-31')).toBe(false);
    expect(isWeddingSeason('2027-02-28')).toBe(true);
    expect(isWeddingSeason('2028-02-29')).toBe(true);
    expect(isWeddingSeason('2027-03-01')).toBe(false);
  });

  it('after the table (2029 on): never "in N days" — only season / Wedding', () => {
    for (let d = '2028-10-18'; d < '2030-12-31'; d = addDays(d, 7)) {
      expect(comingUp(d).kind).not.toBe('dated');
    }
    expect(comingUp('2029-10-20').kind).toBe('wedding');
    expect(comingUp('2029-12-01').kind).toBe('wedding_season');
  });

  it('the table is sorted, valid and only has collection occasions', () => {
    for (const o of OCCASION_DATES) {
      expect(isIsoDate(o.date)).toBe(true);
      expect(isCollection(o.occasion)).toBe(true);
    }
    const dates = OCCASION_DATES.map((o) => o.date);
    expect([...dates].sort()).toEqual(dates);
    expect(OCCASION_DATES.find((o) => o.event === 'karva_chauth' && o.date.startsWith('2027'))!.date).toBe('2027-10-18');
    expect(OCCASION_DATES.find((o) => o.event === 'diwali' && o.date.startsWith('2027'))!.date).toBe('2027-10-29');
  });
});

describe('dates', () => {
  it('day arithmetic across month / year / DST', () => {
    expect(daysBetween('2027-10-17', '2027-10-18')).toBe(1);
    expect(daysBetween('2026-12-31', '2027-01-01')).toBe(1);
    expect(daysBetween('2027-03-27', '2027-03-29')).toBe(2);
    expect(addDays('2028-02-28', 1)).toBe('2028-02-29');
    expect(isIsoDate('2027-02-29')).toBe(false);
    expect(isIsoDate('2027-13-01')).toBe(false);
    expect(localDate(new Date(2026, 11, 8, 23, 59))).toBe('2026-12-08');
  });
});
