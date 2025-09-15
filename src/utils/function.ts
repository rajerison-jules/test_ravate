export function parseDateTime(dateTimeStr: string) {
  return new Date(dateTimeStr);
}

export function formatDateTime(date: Date) {
  return date.toISOString();
}

export function isSlotInAvailability(
  slot: { start: number; end: number },
  availability: any[]
) {
  return availability.some((period) => {
    const periodStart = parseDateTime(period.start);
    const periodEnd = parseDateTime(period.end);

    return slot.start >= periodStart && slot.end <= periodEnd;
  });
}
