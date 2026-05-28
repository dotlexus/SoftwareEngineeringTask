export default function TaskOwnerSelect({ members, owner, onChange }) {
  return (
    <label className="field">
      <span>담당자</span>
      <select className="task-owner-select" value={owner} onChange={(event) => onChange(event.target.value)}>
        {members.map((member) => (
          <option key={member.name} value={member.name}>{member.name}</option>
        ))}
      </select>
    </label>
  )
}
