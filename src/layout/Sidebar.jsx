import { navItems } from '../data/appData.js'
import { AppIcon } from '../components/icons.jsx'
import { Avatar, Brand } from '../components/ui.jsx'

export default function Sidebar({ activePath, members, onNavigate, teamInfo }) {
  const leader = members[0]

  return (
    <aside className="sidebar">
      <Brand />
      <nav className="nav-list" aria-label="메인 메뉴">
        {navItems.map((item) => (
          <button
            className={`nav-item ${activePath === item.path || (activePath === '/ladder' && item.path === '/team') ? 'active' : ''}`}
            key={item.path}
            onClick={() => onNavigate(item.path)}
            type="button"
          >
            <span className="nav-icon" aria-hidden="true"><AppIcon name={item.icon} /></span>
            {item.label}
          </button>
        ))}
      </nav>
      <div className="project-card">
        <Avatar member={leader} />
        <div>
          <strong>{leader.name}</strong>
          <p>{leader.role}</p>
        </div>
        <div className="project-box">
          <b>{teamInfo?.name ?? '스마트 캠퍼스 앱 개발'}</b>
          <span>4명 · 진행 중</span>
          <button type="button" onClick={() => onNavigate('/team')}>프로젝트 보기 ›</button>
        </div>
      </div>
    </aside>
  )
}
