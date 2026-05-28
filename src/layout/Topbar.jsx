import { useState } from 'react'
import { BellIcon } from '../components/icons.jsx'
import { NotificationList } from '../components/lists.jsx'
import { Avatar } from '../components/ui.jsx'

export default function Topbar({ members }) {
  const [isNotificationOpen, setIsNotificationOpen] = useState(false)
  const currentUser = members[0]

  return (
    <header className="topbar">
      <div className="topbar-spacer" />
      <button className="icon-button" type="button" aria-label="관심 목록">
        ♡
      </button>
      <div className="notification-menu">
        <button
          className={`icon-button ${isNotificationOpen ? 'active' : ''}`}
          type="button"
          aria-expanded={isNotificationOpen}
          aria-label="알림 보기"
          onClick={() => setIsNotificationOpen((current) => !current)}
        >
          <BellIcon />
          <span className="notification-dot">3</span>
        </button>
        {isNotificationOpen && (
          <div className="notification-popover">
            <div className="notification-popover-heading">
              <h2>최근 알림</h2>
              <button type="button" onClick={() => setIsNotificationOpen(false)}>닫기</button>
            </div>
            <NotificationList />
          </div>
        )}
      </div>
      <div className="profile-chip">
        <Avatar member={currentUser} />
        <div>
          <strong>{currentUser.name}</strong>
          <span>{currentUser.major}</span>
        </div>
        <span aria-hidden="true">⌄</span>
      </div>
    </header>
  )
}
