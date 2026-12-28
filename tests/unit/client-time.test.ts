import { describe, expect, it } from 'vitest';
import { fmtDateLong, fmtTzName } from '@/components/booking/time';

describe('client time labels', () => {
  it('labels London time GMT in winter and BST in summer, never "GMT+0"', () => {
    expect(fmtTzName('2027-01-04T10:00:00Z', 'Europe/London')).toBe('GMT');
    expect(fmtTzName('2027-07-05T09:00:00Z', 'Europe/London')).toBe('BST');
    // Either side of the March 2027 clock change (28 March, 01:00 UTC).
    expect(fmtTzName('2027-03-28T00:30:00Z', 'Europe/London')).toBe('GMT');
    expect(fmtTzName('2027-03-28T01:30:00Z', 'Europe/London')).toBe('BST');
  });

  it('keeps other zones readable', () => {
    expect(fmtTzName('2027-01-04T10:00:00Z', 'UTC')).toBe('GMT');
    expect(fmtTzName('2027-01-04T10:00:00Z', 'America/New_York')).toMatch(/^(EST|GMT-5)$/);
  });

  it('formats long dates without an ICU-dependent comma', () => {
    expect(fmtDateLong('2027-01-04T10:00:00Z')).toBe('Monday 4 January 2027');
  });
});
