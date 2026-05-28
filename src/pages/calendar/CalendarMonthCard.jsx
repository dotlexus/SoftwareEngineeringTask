import { Card } from '../../components/ui.jsx'
import { chunkCalendarWeeks } from './calendarUtils.js'

const dayLabels = ['월', '화', '수', '목', '금', '토', '일']

export default function CalendarMonthCard({ calendarDays, onDateSelect, schedules, selectedDate }) {
  const weeks = chunkCalendarWeeks(calendarDays)

  return (
    <Card title="2026년 5월" action="+ 새 일정">
      <div className="calendar-grid">
        <div className="calendar-weekdays">
          {dayLabels.map((day) => <b key={day}>{day}</b>)}
        </div>
        {weeks.map((week, weekIndex) => {
          const weekEvents = getWeekEventSegments(week, schedules)

          return (
            <div
              className="calendar-week"
              key={`week-${weekIndex}`}
              style={{ '--event-count': getEventRowCount(weekEvents) }}
            >
              <div className="calendar-week-days">
                {week.map(({ id, day, date }) => (
                  <button
                    className={`calendar-cell ${!day ? 'empty' : ''} ${selectedDate === date ? 'selected' : ''}`}
                    disabled={!day}
                    key={id}
                    type="button"
                    onClick={() => date && onDateSelect(date)}
                  >
                    {day && <span>{day}</span>}
                  </button>
                ))}
              </div>
              <div className="calendar-week-events">
                {weekEvents.map((event) => (
                  <div
                    className={`calendar-event-bar ${event.kind === 'task' ? 'task' : 'single'}`}
                    key={`${event.id}-${weekIndex}`}
                    style={{
                      '--event-color': event.color,
                      gridColumn: `${event.startColumn + 1} / ${event.endColumn + 2}`,
                      gridRow: event.row,
                    }}
                    title={event.title}
                  >
                    <span>{event.time} {event.title}</span>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </Card>
  )
}

function getWeekEventSegments(week, schedules) {
  const weekDates = week.map((day) => day.date)
  const validWeekDates = weekDates.filter(Boolean)
  if (validWeekDates.length === 0) return []

  const weekStart = validWeekDates[0]
  const weekEnd = validWeekDates.at(-1)

  const segments = schedules
    .map((schedule) => {
      const eventStart = schedule.startDate ?? schedule.date
      const eventEnd = schedule.endDate ?? schedule.date

      if (!eventStart || !eventEnd || eventEnd < weekStart || eventStart > weekEnd) {
        return null
      }

      const startColumn = weekDates.findIndex((date) => date && date >= eventStart)
      const reversedEndColumn = [...weekDates].reverse().findIndex((date) => date && date <= eventEnd)
      const endColumn = reversedEndColumn === -1 ? startColumn : weekDates.length - 1 - reversedEndColumn

      return {
        ...schedule,
        startColumn: Math.max(startColumn, 0),
        endColumn: Math.max(endColumn, startColumn),
      }
    })
    .filter(Boolean)
    .sort((firstEvent, secondEvent) => (
      firstEvent.startColumn - secondEvent.startColumn
      || firstEvent.endColumn - secondEvent.endColumn
      || firstEvent.time.localeCompare(secondEvent.time)
      || firstEvent.title.localeCompare(secondEvent.title)
    ))

  return assignEventRows(segments)
}

function assignEventRows(events) {
  const laneEndColumns = []

  return events.map((event) => {
    const laneIndex = laneEndColumns.findIndex((endColumn) => endColumn < event.startColumn)
    const nextLaneIndex = laneIndex === -1 ? laneEndColumns.length : laneIndex
    laneEndColumns[nextLaneIndex] = event.endColumn

    return {
      ...event,
      row: nextLaneIndex + 1,
    }
  })
}

function getEventRowCount(events) {
  return Math.max(...events.map((event) => event.row), 1)
}
