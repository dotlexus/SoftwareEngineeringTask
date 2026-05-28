import { useState } from 'react'
import { TaskList } from '../../components/lists.jsx'
import { Card } from '../../components/ui.jsx'

export default function TaskListCard({ currentUserName, members, onDeleteTask, onUpdateTaskStatus, tasks }) {
  const [isDeleteMode, setIsDeleteMode] = useState(false)
  const [priorityFilter, setPriorityFilter] = useState('전체')

  return (
    <Card
      title="작업 목록"
      action={isDeleteMode ? '삭제 완료' : '작업 삭제'}
      onAction={() => setIsDeleteMode((current) => !current)}
    >
      <div className="filter-row">
        {['전체', '낮음', '중간', '높음'].map((filter) => (
          <button
            className={priorityFilter === filter ? 'selected' : ''}
            key={filter}
            type="button"
            onClick={() => setPriorityFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>
      <TaskList
        currentUserName={currentUserName}
        isDeleteMode={isDeleteMode}
        members={members}
        onDeleteTask={onDeleteTask}
        onUpdateTaskStatus={onUpdateTaskStatus}
        priorityFilter={priorityFilter}
        tasks={tasks}
      />
    </Card>
  )
}
