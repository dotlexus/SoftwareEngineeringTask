import { Avatar, Card } from '../../components/ui.jsx'
import RoleSelectControl from './RoleSelectControl.jsx'

export default function RoleSettingsCard({
  customRoleDrafts,
  customRoleMembers,
  members,
  onCommitCustomRole,
  onCustomRoleChange,
  onNavigateToLadder,
  onRoleChange,
  roleOptions,
}) {
  return (
    <Card
      actionIcon="ladder"
      actionLabel="사다리로 역할 분배하기"
      onAction={onNavigateToLadder}
      title="역할 설정"
    >
      <div className="role-table">
        {members.map((member) => (
          <div className="role-row" key={member.name}>
            <Avatar member={member} />
            <div>
              <strong>{member.name}</strong>
              <span>{member.name.toLowerCase()}@univ.ac.kr</span>
            </div>
            <RoleSelectControl
              draftRole={customRoleDrafts[member.name]}
              isCustomRole={customRoleMembers.includes(member.name)}
              memberName={member.name}
              onCommitCustomRole={onCommitCustomRole}
              onCustomRoleChange={onCustomRoleChange}
              onRoleChange={onRoleChange}
              role={member.role}
              roleOptions={roleOptions}
            />
          </div>
        ))}
      </div>
    </Card>
  )
}
