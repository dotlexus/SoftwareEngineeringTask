import EditableList from './EditableList.jsx'

export default function LadderInputCard({
  activeMemberCount,
  memberNames,
  message,
  onAddMember,
  onBackToTeam,
  onMemberChange,
  onRoleChange,
  onRoleRemove,
  roles,
  showSuccessMessage,
}) {
  return (
    <div className="card ladder-editor">
      <div className="card-heading">
        <h2>입력 설정</h2>
        <button type="button" onClick={onBackToTeam}>팀 관리로 돌아가기 ›</button>
      </div>
      <div className="ladder-editor-grid">
        <EditableList
          items={memberNames}
          label="팀원"
          onAdd={onAddMember}
          onChange={onMemberChange}
          placeholder="팀원 이름"
        />
        <EditableList
          items={roles}
          label="역할"
          onChange={onRoleChange}
          onRemove={onRoleRemove}
          placeholder="역할 이름"
          helperText={`역할은 팀원 수(${activeMemberCount}명)와 같게 맞춰주세요.`}
        />
      </div>
      {message && <p className={`ladder-message ${showSuccessMessage ? 'success' : ''}`}>{message}</p>}
    </div>
  )
}
