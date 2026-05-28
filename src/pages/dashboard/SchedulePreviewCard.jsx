import { TimelineList } from '../../components/lists.jsx'
import { Card } from '../../components/ui.jsx'

export default function SchedulePreviewCard({ onNavigate, schedules }) {
  return (
    <Card title="오늘 / 다가오는 일정" action="전체 일정 보기 ›" onAction={() => onNavigate('/calendar')}>
      <TimelineList schedules={schedules} />
    </Card>
  )
}
