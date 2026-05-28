import { AppIcon } from '../../components/icons.jsx'
import { Card } from '../../components/ui.jsx'

export default function QuickActionsCard({ onNavigate }) {
  return (
    <div className="stacked-panel">
      <Card title="빠른 실행">
        <div className="quick-grid">
          <button type="button" onClick={() => onNavigate('/team')}>
            <span><AppIcon name="shuffle" /></span>
            <b>역할 자동 분배</b>
          </button>
          <button type="button" onClick={() => onNavigate('/tasks')}>
            <span><AppIcon name="plus" /></span>
            <b>새 작업 추가</b>
          </button>
        </div>
      </Card>
    </div>
  )
}
