import { AppIcon } from './icons.jsx'

export function Brand() {
  return (
    <div className="brand">
      <span className="pineapple-logo" aria-hidden="true">🍍</span>
      <span>PINEAPPLE</span>
    </div>
  )
}

export function PageIntro({ eyebrow, title, description }) {
  return (
    <div className="page-intro">
      <div>
        <span className="pineapple-large" aria-hidden="true">🍍</span>
      </div>
      <div>
        <p>{eyebrow}</p>
        <h1>{title}</h1>
        <span>{description}</span>
      </div>
    </div>
  )
}

export function StatCard({ icon, label, value, hint, onClick }) {
  return (
    <button className="stat-card" type="button" onClick={onClick}>
      <span className="stat-icon"><AppIcon name={icon} /></span>
      <div>
        <small>{label}</small>
        <strong>{value}</strong>
        <em>{hint}</em>
      </div>
      <span className="arrow">›</span>
    </button>
  )
}

export function Card({ title, action, actionIcon, actionLabel, onAction, children }) {
  return (
    <section className="card">
      <div className="card-heading">
        <h2>{title}</h2>
        {(action || actionIcon) && (
          <div className="card-heading-actions">
            <button
              aria-label={actionLabel}
              className={actionIcon ? 'card-icon-action' : undefined}
              title={actionLabel}
              type="button"
              onClick={onAction}
            >
              {actionIcon ? <AppIcon name={actionIcon} /> : action}
            </button>
          </div>
        )}
      </div>
      {children}
    </section>
  )
}

export function ProgressRing({ value }) {
  return (
    <div className="progress-ring" style={{ '--value': `${value}%` }}>
      <strong>{value}%</strong>
      <span>전체 완료율</span>
    </div>
  )
}

export function StatusLegend({ items = [] }) {
  const legendItems = items.length > 0 ? items : [
    { label: '완료', value: '25% (1개)', color: '#08a947' },
    { label: '진행 중', value: '50% (2개)', color: '#51c878' },
    { label: '보류', value: '0% (0개)', color: '#a6adba' },
    { label: '마감', value: '25% (1개)', color: '#e03131' },
  ]

  return (
    <div className="status-legend">
      {legendItems.map(({ label, value, color }) => (
        <div key={label}><span style={{ background: color }} /> <b>{label}</b><em>{value}</em></div>
      ))}
    </div>
  )
}

export function FormGrid({ children }) {
  return <div className="form-grid">{children}</div>
}

export function Field({ label, value, onChange, textarea = false, accent = false, type = 'text', rightIcon }) {
  const isEditable = typeof onChange === 'function'

  return (
    <label className={`field ${accent ? 'accent' : ''}`}>
      <span>{label}</span>
      {textarea ? (
        <textarea value={value} readOnly={!isEditable} onChange={(event) => onChange?.(event.target.value)} />
      ) : (
        <span className={`field-control ${rightIcon ? 'has-icon' : ''}`}>
          <input
            type={type}
            value={value}
            readOnly={!isEditable}
            onChange={(event) => onChange?.(event.target.value)}
          />
          {rightIcon && <span className="field-icon" aria-hidden="true"><AppIcon name={rightIcon} /></span>}
        </span>
      )}
    </label>
  )
}

export function MemberLine({ member }) {
  return (
    <div className="member-line">
      <Avatar member={member} />
      <div>
        <strong>{member.name}</strong>
        <span>{member.major}</span>
      </div>
    </div>
  )
}

export function Avatar({ member, small = false }) {
  return (
    <span className={`avatar ${small ? 'small' : ''}`} style={{ background: member.color }}>
      {member.avatar}
    </span>
  )
}
