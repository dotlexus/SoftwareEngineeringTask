import { PageIntro } from '../components/ui.jsx'
import DashboardStats from './dashboard/DashboardStats.jsx'
import PollPreviewCard from './dashboard/PollPreviewCard.jsx'
import ProgressCard from './dashboard/ProgressCard.jsx'
import QuickActionsCard from './dashboard/QuickActionsCard.jsx'
import RecentTasksCard from './dashboard/RecentTasksCard.jsx'
import SchedulePreviewCard from './dashboard/SchedulePreviewCard.jsx'
import TeamRolesCard from './dashboard/TeamRolesCard.jsx'

export default function DashboardPage({ members, onNavigate, schedules, tasks, votes }) {
  return (
    <div className="page">
      <PageIntro
        eyebrow="2026년 5월 14일 목"
        title="안녕하세요, 홍길동님!"
        description="오늘도 팀 프로젝트를 함께 멋지게 만들어가요."
      />
      <DashboardStats onNavigate={onNavigate} schedules={schedules} tasks={tasks} />
      <section className="dashboard-grid">
        <ProgressCard onNavigate={onNavigate} tasks={tasks} />
        <SchedulePreviewCard onNavigate={onNavigate} schedules={schedules} />
        <RecentTasksCard members={members} onNavigate={onNavigate} tasks={tasks} />
        <TeamRolesCard members={members} />
        <PollPreviewCard onNavigate={onNavigate} votes={votes} />
        <QuickActionsCard onNavigate={onNavigate} />
      </section>
    </div>
  )
}
