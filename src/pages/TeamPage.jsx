import { PageIntro } from '../components/ui.jsx'
import RoleSettingsCard from './team/RoleSettingsCard.jsx'
import TeamCreateCard from './team/TeamCreateCard.jsx'
import useTeamManagement from './team/useTeamManagement.js'

export default function TeamPage({ members, onNavigate, setMembers, setTeamInfo, teamInfo }) {
  const team = useTeamManagement({ members, setMembers, setTeamInfo, teamInfo })

  return (
    <div className="page">
      <PageIntro title="팀 관리" description="팀 생성, 역할 설정, 역할 분배를 한 화면에서 관리하세요." />
      <section className="two-column">
        <TeamCreateCard
          inviteCode={team.inviteCode}
          inviteMessage={team.inviteMessage}
          onInvite={team.inviteMember}
          onTeamFormChange={team.updateTeamForm}
          teamForm={team.teamForm}
        />
        <RoleSettingsCard
          customRoleDrafts={team.customRoleDrafts}
          customRoleMembers={team.customRoleMembers}
          members={members}
          onCommitCustomRole={team.commitCustomRole}
          onCustomRoleChange={team.updateCustomRole}
          onNavigateToLadder={() => onNavigate('/ladder')}
          onRoleChange={team.updateMemberRole}
          roleOptions={team.roleOptions}
        />
      </section>
    </div>
  )
}
