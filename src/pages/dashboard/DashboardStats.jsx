import { StatCard } from '../../components/ui.jsx'

export default function DashboardStats({ onNavigate, schedules = [], tasks = [] }) {
  return (
    <section className="stats-grid">
      <StatCard icon="users" label="팀원 수" value="4명" hint="전체 팀원" onClick={() => onNavigate('/team')} />
      <StatCard icon="list" label="진행 중 작업" value={`${tasks.length}개`} hint="전체 작업" onClick={() => onNavigate('/tasks')} />
      <StatCard icon="calendar" label="이번 주 일정" value={`${schedules.length}건`} hint="예정된 일정" onClick={() => onNavigate('/calendar')} />
      <StatCard icon="chart" label="진행 중 투표" value="2건" hint="참여 필요" onClick={() => onNavigate('/votes')} />
    </section>
  )
}
