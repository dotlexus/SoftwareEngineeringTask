import { useState } from 'react'
import { Card } from '../../components/ui.jsx'

export default function SelectedDateScheduleList({ onDeleteSchedule, schedules, selectedDate }) {
  const [isDeleteMode, setIsDeleteMode] = useState(false)
  const selectedSchedules = schedules
    .filter((schedule) => isDateInSchedule(selectedDate, schedule))
    .sort((firstSchedule, secondSchedule) => firstSchedule.time.localeCompare(secondSchedule.time))

  return (
    <Card
      action={isDeleteMode ? '삭제 완료' : '일정 삭제'}
      onAction={() => setIsDeleteMode((current) => !current)}
      title={`${formatSelectedDate(selectedDate)} 일정`}
    >
      <div className="selected-schedule-list">
        {selectedSchedules.map((schedule) => (
          <div className="selected-schedule-item" key={schedule.id}>
            <span style={{ background: schedule.color }} />
            <div>
              <strong>{schedule.title}</strong>
              <small>{schedule.kind === 'task' ? '작업' : schedule.badge} · {schedule.time}</small>
              <p>{schedule.place}</p>
            </div>
            {isDeleteMode && (
              <button
                className="selected-schedule-delete"
                type="button"
                aria-label={`${schedule.title} 삭제`}
                onClick={() => onDeleteSchedule?.(schedule)}
              >
                -
              </button>
            )}
          </div>
        ))}
        {selectedSchedules.length === 0 && (
          <p className="selected-schedule-empty">선택한 날짜에 등록된 일정이 없습니다.</p>
        )}
      </div>
    </Card>
  )
}

function isDateInSchedule(date, schedule) {
  const startDate = schedule.startDate ?? schedule.date
  const endDate = schedule.endDate ?? schedule.date

  return startDate <= date && date <= endDate
}

function formatSelectedDate(date) {
  const [, month, day] = date.split('-')
  return `${month}. ${day}.`
}
