import { MemberStrip, RoleDonut } from '../../components/lists.jsx'
import { Card } from '../../components/ui.jsx'

export default function TeamRolesCard({ members }) {
  return (
    <Card title="팀 역할 현황">
      <RoleDonut members={members} />
      <MemberStrip members={members} />
    </Card>
  )
}
