import { Card, ProgressRing, StatusLegend } from '../../components/ui.jsx'
import { getTaskStatusStats } from '../../utils/tasks.js'

export default function ProgressCard({ onNavigate, tasks }) {
  const { legendItems, progressValue } = getTaskStatusStats(tasks)

  return (
    <Card title="전체 진행률">
      <div className="progress-layout">
        <ProgressRing value={progressValue} />
        <StatusLegend items={legendItems} />
      </div>
      <button className="outline-button full" type="button" onClick={() => onNavigate('/tasks')}>전체 작업 보기 →</button>
    </Card>
  )
}
