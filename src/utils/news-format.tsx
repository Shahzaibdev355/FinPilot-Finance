const dateFormatter = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
  
  /**
   * Formats the calendar date of a published timestamp, e.g. "Dec 10, 2026".
   * Handles "2026-12-10 11:10:52", ISO strings and "20261210T210000".
   * Only the date part is read, so no timezone shift can move it a day.
   */
  export function formatPublished(value: string): string {
    if (!value) return '';
  
    const match = /^(\d{4})-?(\d{2})-?(\d{2})/.exec(value);
  
    const date = match
      ? new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 12))
      : new Date(value);
  
    return Number.isNaN(date.getTime()) ? value : dateFormatter.format(date);
  }