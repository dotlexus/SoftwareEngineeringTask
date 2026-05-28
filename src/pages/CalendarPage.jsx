import { useMemo, useState } from 'react'
import { schedules as defaultSchedules } from '../data/appData.js'
import { PageIntro } from '../components/ui.jsx'
import CalendarMonthCard from './calendar/CalendarMonthCard.jsx'
import ScheduleCreateCard from './calendar/ScheduleCreateCard.jsx'
import SelectedDateScheduleList from './calendar/SelectedDateScheduleList.jsx'
import { createCalendarDays } from './calendar/calendarUtils.js'

export default function CalendarPage({ onAddSchedule, onDeleteSchedule, schedules = defaultSchedules }) {
  const [selectedDate, setSelectedDate] = useState('2026-05-14')
  const calendarDays = useMemo(() => createCalendarDays(2026, 4), [])
  const maySchedules = useMemo(
    () => schedules.filter((schedule) => (
      schedule.date?.startsWith('2026-05') || schedule.startDate?.startsWith('2026-05') || schedule.endDate?.startsWith('2026-05')
    )),
    [schedules],
  )

  return (
    <div className="page">
      <PageIntro title="캘린더" description="팀 일정과 개인 일정을 월간 단위로 확인하세요." />
      <section className="two-column calendar-layout">
        <CalendarMonthCard
          calendarDays={calendarDays}
          onDateSelect={setSelectedDate}
          schedules={maySchedules}
          selectedDate={selectedDate}
        />
        <div className="calendar-side-panel">
          <ScheduleCreateCard key={selectedDate} onAddSchedule={onAddSchedule} selectedDate={selectedDate} />
          <SelectedDateScheduleList
            onDeleteSchedule={onDeleteSchedule}
            schedules={maySchedules}
            selectedDate={selectedDate}
          />
        </div>
      </section>
    </div>
  )
}
