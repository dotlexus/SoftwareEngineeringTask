import { PollCards } from '../../components/lists.jsx'
import { Card } from '../../components/ui.jsx'

export default function PollPreviewCard({ onNavigate, votes }) {
  return (
    <Card title="진행 중인 투표" action="전체 투표 보기 ›" onAction={() => onNavigate('/votes')}>
      <PollCards onNavigate={onNavigate} votes={votes} />
    </Card>
  )
}
