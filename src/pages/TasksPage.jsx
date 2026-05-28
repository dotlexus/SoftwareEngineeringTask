import { PageIntro } from '../components/ui.jsx'
import TaskCreateCard from './tasks/TaskCreateCard.jsx'
import TaskListCard from './tasks/TaskListCard.jsx'

export default function TasksPage({ members, onAddTask, onDeleteTask, onUpdateTaskStatus, tasks }) {
  const currentUserName = members[0]?.name ?? '홍길동'

  return (
    <div className="page">
      <PageIntro title="작업 관리" description="팀 프로젝트의 모든 작업을 상태와 담당자 기준으로 확인하세요." />
      <section className="two-column tasks-layout">
        <TaskListCard
          currentUserName={currentUserName}
          members={members}
          onDeleteTask={onDeleteTask}
          onUpdateTaskStatus={onUpdateTaskStatus}
          tasks={tasks}
        />
        <TaskCreateCard members={members} onAddTask={onAddTask} />
      </section>
    </div>
  )
}
