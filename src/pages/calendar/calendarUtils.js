export function createCalendarDays(year, monthIndex) {
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate()
  const firstDay = new Date(year, monthIndex, 1).getDay()
  const mondayStartOffset = (firstDay + 6) % 7

  return [
    ...Array.from({ length: mondayStartOffset }, (_, index) => ({ id: `empty-${index}`, day: null })),
    ...Array.from({ length: daysInMonth }, (_, index) => ({
      id: `day-${index + 1}`,
      day: index + 1,
      date: formatDateKey(new Date(year, monthIndex, index + 1)),
    })),
  ]
}

export function chunkCalendarWeeks(calendarDays) {
  return Array.from({ length: Math.ceil(calendarDays.length / 7) }, (_, index) => (
    calendarDays.slice(index * 7, index * 7 + 7)
  ))
}

export function formatDateKey(date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-')
}
