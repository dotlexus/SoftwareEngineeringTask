import { Card } from '../../components/ui.jsx'
import AvailabilityTable from './AvailabilityTable.jsx'

export default function AvailabilityCard({ members = [] }) {
  return (
    <Card title="가용 시간 설정">
      <AvailabilityTable members={members} />
    </Card>
  )
}
