export default function RoleSelectControl({
  draftRole,
  isCustomRole,
  memberName,
  onCommitCustomRole,
  onCustomRoleChange,
  onRoleChange,
  role,
  roleOptions,
}) {
  return (
    <div className="role-control">
      <select
        value={isCustomRole ? 'custom' : role}
        onChange={(event) => onRoleChange(memberName, event.target.value)}
      >
        {roleOptions.map((roleOption) => <option key={roleOption}>{roleOption}</option>)}
        <option value="custom">직접 선택</option>
      </select>
      {isCustomRole && (
        <input
          aria-label={`${memberName} 역할`}
          value={draftRole ?? ''}
          onChange={(event) => onCustomRoleChange(memberName, event.target.value)}
          onBlur={() => onCommitCustomRole(memberName)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              event.preventDefault()
              onCommitCustomRole(memberName)
            }
          }}
          placeholder="역할 직접 입력"
        />
      )}
    </div>
  )
}
