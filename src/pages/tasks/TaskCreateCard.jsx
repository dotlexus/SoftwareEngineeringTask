import { useState } from 'react'
import { Card, Field, FormGrid } from '../../components/ui.jsx'
import TaskOwnerSelect from './TaskOwnerSelect.jsx'

export default function TaskCreateCard({ members = [], onAddTask }) {
  const [taskForm, setTaskForm] = useState({
    title: '캘린더 진입 및 일정 상세',
    description: '일정 버튼을 누르면 상세 페이지를 확인할 수 있도록 구성합니다.',
    owner: members[2]?.name ?? members[0]?.name ?? '',
    priority: '높음',
    startDate: '2026-05-14',
    dueDate: '2026-05-14',
    dueTime: '23:59',
  })
  const [message, setMessage] = useState('')

  const updateTaskForm = (field, value) => {
    setTaskForm((current) => ({ ...current, [field]: value }))
    setMessage('')
  }

  const addTask = () => {
    if (!taskForm.title.trim()) {
      setMessage('작업명을 입력해주세요.')
      return
    }

    onAddTask?.({
      ...taskForm,
      title: taskForm.title.trim(),
      owner: taskForm.owner.trim() || '미정',
    })
    setMessage(`'${taskForm.title}' 작업이 목록과 일정에 추가되었습니다.`)
  }

  return (
    <Card title="새 작업 추가">
      <FormGrid>
        <Field label="작업명" value={taskForm.title} onChange={(value) => updateTaskForm('title', value)} />
        <Field
          label="상세 설명"
          value={taskForm.description}
          textarea
          onChange={(value) => updateTaskForm('description', value)}
        />
        <TaskOwnerSelect
          members={members}
          owner={taskForm.owner}
          onChange={(value) => updateTaskForm('owner', value)}
        />
      </FormGrid>
      <div className="priority-row">
        {['낮음', '중간', '높음'].map((priority) => (
          <button
            className={`${taskForm.priority === priority ? 'selected' : ''} ${priority === '높음' ? 'danger' : ''}`}
            key={priority}
            type="button"
            onClick={() => updateTaskForm('priority', priority)}
          >
            {priority}
          </button>
        ))}
      </div>
      <div className="date-row">
        <Field label="시작일" type="date" value={taskForm.startDate} onChange={(value) => updateTaskForm('startDate', value)} />
        <Field label="마감일" type="date" value={taskForm.dueDate} onChange={(value) => updateTaskForm('dueDate', value)} />
        <Field label="마감 시간" type="time" value={taskForm.dueTime} onChange={(value) => updateTaskForm('dueTime', value)} />
      </div>
      {message && <p className="form-message success">{message}</p>}
      <button className="primary-button full" type="button" onClick={addTask}>작업 추가</button>
    </Card>
  )
}
