import { useState } from 'react'
import { Card, Field, FormGrid } from '../../components/ui.jsx'

const scheduleColors = ['#31b67a', '#4cc9f0', '#ffd166', '#ff9f1c', '#f25f5c', '#8f63e8']

export default function ScheduleCreateCard({ onAddSchedule, selectedDate }) {
  const [scheduleForm, setScheduleForm] = useState({
    title: '중간 발표 리허설',
    type: '회의',
    date: selectedDate,
    time: '14:00',
    memo: '발표 자료 최종 점검 및 역할별 시연 진행',
    color: scheduleColors[0],
  })
  const [message, setMessage] = useState('')

  const updateScheduleForm = (field, value) => {
    setScheduleForm((current) => ({ ...current, [field]: value }))
    setMessage('')
  }

  const addSchedule = () => {
    if (!scheduleForm.title.trim()) {
      setMessage('일정 제목을 입력해주세요.')
      return
    }

    onAddSchedule?.({
      ...scheduleForm,
      title: scheduleForm.title.trim(),
    })
    setMessage('일정이 캘린더에 추가되었습니다.')
  }

  return (
    <Card title="새 일정 추가">
      <FormGrid>
        <Field label="제목" value={scheduleForm.title} onChange={(value) => updateScheduleForm('title', value)} />
        <Field label="일정 유형" value={scheduleForm.type} onChange={(value) => updateScheduleForm('type', value)} />
        <Field label="날짜" type="date" value={scheduleForm.date} onChange={(value) => updateScheduleForm('date', value)} />
        <Field label="시간" type="time" value={scheduleForm.time} onChange={(value) => updateScheduleForm('time', value)} />
        <Field
          label="메모"
          value={scheduleForm.memo}
          textarea
          onChange={(value) => updateScheduleForm('memo', value)}
        />
      </FormGrid>
      <div className="color-row">
        {scheduleColors.map((color) => (
          <button
            className={scheduleForm.color === color ? 'selected' : ''}
            key={color}
            style={{ background: color }}
            type="button"
            aria-label={`${color} 색상`}
            onClick={() => updateScheduleForm('color', color)}
          />
        ))}
      </div>
      {message && <p className="form-message success">{message}</p>}
      <button className="primary-button full" type="button" onClick={addSchedule}>일정 추가</button>
    </Card>
  )
}
