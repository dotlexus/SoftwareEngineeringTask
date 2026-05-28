import { TaskList } from '../../components/lists.jsx'
import { Card } from '../../components/ui.jsx'

export default function RecentTasksCard({ members, onNavigate, tasks }) {
  return (
    <Card title="현재 작업 현황" action="전체 작업 보기 ›" onAction={() => onNavigate('/tasks')}>
      <TaskList compact members={members} tasks={tasks} />
    </Card>
  )
}
