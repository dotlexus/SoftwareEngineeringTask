import { Card, Field, FormGrid } from '../../components/ui.jsx'

export default function TeamCreateCard({ inviteCode, inviteMessage, onInvite, teamForm, onTeamFormChange }) {
  return (
    <Card title="팀 생성">
      <FormGrid>
        <Field label="팀 이름" value={teamForm.name} onChange={(value) => onTeamFormChange('name', value)} />
        <Field label="강의 / 과목" value={teamForm.course} onChange={(value) => onTeamFormChange('course', value)} />
        <Field
          label="마감일"
          type="date"
          value={teamForm.deadline}
          rightIcon="calendar"
          onChange={(value) => onTeamFormChange('deadline', value)}
        />
        <Field label="초대 코드" value={inviteCode} accent />
      </FormGrid>
      {inviteMessage && <p className="form-message success">{inviteMessage}</p>}
      <button className="primary-button full" type="button" onClick={onInvite}>초대 링크 복사하기</button>
    </Card>
  )
}
