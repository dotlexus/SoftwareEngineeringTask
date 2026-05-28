import { Fragment, useEffect, useState } from 'react'

const storageKey = 'pineapple-availability'
const times = ['06:00 - 12:00', '12:00 - 15:00', '15:00 - 18:00', '18:00 - 21:00', '21:00 - 24:00']
const days = ['월', '화', '수', '목', '금', '토', '일']
const initialWeekStart = new Date(2026, 4, 11)

function createDefaultAvailability() {
  return times.reduce((table, time, row) => {
    table[time] = days.reduce((dayStates, day, column) => {
      dayStates[day] = (row + column) % 5 !== 0
      return dayStates
    }, {})
    return table
  }, {})
}

function createMemberAvailability(baseAvailability, memberIndex) {
  if (memberIndex === 0) return baseAvailability

  return times.reduce((table, time, row) => {
    table[time] = days.reduce((dayStates, day, column) => {
      const baseValue = Boolean(baseAvailability[time]?.[day])
      const shouldFlip = (row * 2 + column + memberIndex) % (memberIndex + 3) === 0
      dayStates[day] = shouldFlip ? !baseValue : baseValue
      return dayStates
    }, {})
    return table
  }, {})
}

function formatDateKey(date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-')
}

function formatDateLabel(date) {
  return `${date.getFullYear()}. ${String(date.getMonth() + 1).padStart(2, '0')}. ${String(date.getDate()).padStart(2, '0')}`
}

function addDays(date, dayCount) {
  const nextDate = new Date(date)
  nextDate.setDate(nextDate.getDate() + dayCount)
  return nextDate
}

function isLegacyAvailability(storedValue) {
  return Boolean(storedValue) && times.some((time) => Object.hasOwn(storedValue, time))
}

function loadAvailabilityByWeek() {
  try {
    const storedValue = window.localStorage.getItem(storageKey)
    if (!storedValue) return {}

    const parsedValue = JSON.parse(storedValue)
    if (isLegacyAvailability(parsedValue)) {
      return { [formatDateKey(initialWeekStart)]: parsedValue }
    }

    return parsedValue
  } catch {
    return {}
  }
}

export default function AvailabilityTable({ members = [] }) {
  const teamMembers = members.length > 0 ? members : [{ name: '홍길동' }, { name: '김하윤' }, { name: '박서준' }, { name: '이다빈' }]
  const [weekStart, setWeekStart] = useState(initialWeekStart)
  const [availabilityByWeek, setAvailabilityByWeek] = useState(loadAvailabilityByWeek)
  const [viewMode, setViewMode] = useState('mine')
  const weekKey = formatDateKey(weekStart)
  const weekEnd = addDays(weekStart, 6)
  const availability = availabilityByWeek[weekKey] ?? createDefaultAvailability()
  const teamAvailability = teamMembers.map((member, index) => ({
    member,
    availability: createMemberAvailability(availability, index),
  }))

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(availabilityByWeek))
  }, [availabilityByWeek])

  const toggleAvailability = (time, day) => {
    setAvailabilityByWeek((current) => {
      const currentWeek = current[weekKey] ?? createDefaultAvailability()

      return {
        ...current,
        [weekKey]: {
          ...currentWeek,
          [time]: {
            ...currentWeek[time],
            [day]: !currentWeek[time]?.[day],
          },
        },
      }
    })
  }

  const moveWeek = (direction) => {
    setWeekStart((current) => addDays(current, direction * 7))
  }

  const getTeamAvailableMembers = (time, day) => {
    return teamAvailability
      .filter(({ availability: memberAvailability }) => Boolean(memberAvailability[time]?.[day]))
      .map(({ member }) => member.name)
  }

  return (
    <div className="availability">
      <div className="availability-tabs" aria-label="가용 시간 보기 방식">
        <button className={viewMode === 'mine' ? 'active' : ''} type="button" onClick={() => setViewMode('mine')}>
          내 시간
        </button>
        <button className={viewMode === 'team' ? 'active' : ''} type="button" onClick={() => setViewMode('team')}>
          팀 전체
        </button>
      </div>
      <div className="availability-head">
        <button type="button" onClick={() => moveWeek(-1)}>‹ 지난주</button>
        <strong>{formatDateLabel(weekStart)} - {formatDateLabel(weekEnd)}</strong>
        <button type="button" onClick={() => moveWeek(1)}>다음주 ›</button>
      </div>
      {viewMode === 'team' && (
        <div className="availability-legend">
          <span><i className="full" />전체 가능</span>
          <span><i className="partial" />일부 가능</span>
          <span><i className="none" />불가능</span>
        </div>
      )}
      <div className="availability-grid">
        <b>시간 / 요일</b>
        {days.map((day) => <b key={day}>{day}</b>)}
        {times.map((time) => (
          <Fragment key={time}>
            <span>{time}</span>
            {days.map((day) => {
              const isAvailable = Boolean(availability[time]?.[day])
              const availableMembers = getTeamAvailableMembers(time, day)
              const isAllAvailable = availableMembers.length === teamMembers.length
              const hasSomeAvailable = availableMembers.length > 0

              if (viewMode === 'team') {
                return (
                  <button
                    aria-label={`${day} ${time} ${availableMembers.length}명 가능`}
                    className={`team-cell ${isAllAvailable ? 'all' : hasSomeAvailable ? 'some' : 'none'}`}
                    key={`${time}-${day}`}
                    title={availableMembers.length > 0 ? availableMembers.join(', ') : '가능한 팀원 없음'}
                    type="button"
                  >
                    {isAllAvailable ? '✓' : hasSomeAvailable ? `${availableMembers.length}` : '-'}
                  </button>
                )
              }

              return (
                <button
                  aria-label={`${day} ${time} ${isAvailable ? '가능' : '불가능'}`}
                  className={isAvailable ? 'available' : 'empty'}
                  key={`${time}-${day}`}
                  type="button"
                  onClick={() => toggleAvailability(time, day)}
                >
                  {isAvailable ? '✓' : '-'}
                </button>
              )
            })}
          </Fragment>
        ))}
      </div>
    </div>
  )
}
