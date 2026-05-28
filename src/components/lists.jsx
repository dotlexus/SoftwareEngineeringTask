import { useState } from 'react'
import { schedules as defaultSchedules, tasks as defaultTasks } from '../data/appData.js'
import { getEffectiveTaskStatus, getTaskStatusClass } from '../utils/tasks.js'
import { buildRoleChart, getRoleStats } from '../utils/roles.js'
import { getVoteDeadlineTime, isVoteClosed } from '../utils/votes.js'
import { Avatar } from './ui.jsx'

export function TimelineList({ schedules = defaultSchedules }) {
  return (
    <div className="timeline-list">
      {schedules.slice(0, 2).map((item) => (
        <div className="timeline-item" key={item.id ?? `${item.day}-${item.time}-${item.title}`}>
          <span>{item.day}</span>
          <time>{item.time}</time>
          <div>
            <strong>{item.title}</strong>
            <small>{item.place}</small>
          </div>
          <b>{item.badge}</b>
        </div>
      ))}
    </div>
  )
}

export function TaskList({
  compact = false,
  currentUserName = '홍길동',
  isDeleteMode = false,
  members,
  onDeleteTask,
  onUpdateTaskStatus,
  priorityFilter = '전체',
  tasks = defaultTasks,
}) {
  const [expandedTaskKey, setExpandedTaskKey] = useState('')
  const sortedTasks = [...tasks].sort((firstTask, secondTask) => (
    getPriorityValue(secondTask.priority) - getPriorityValue(firstTask.priority)
    || getTaskDueValue(firstTask) - getTaskDueValue(secondTask)
  ))
  const filteredTasks = priorityFilter === '전체'
    ? sortedTasks
    : sortedTasks.filter((task) => task.priority === priorityFilter)
  const visibleTasks = compact ? filteredTasks.slice(0, 3) : filteredTasks

  return (
    <div className={`task-list ${compact ? 'compact' : ''} ${isDeleteMode ? 'deleting' : ''}`}>
      {visibleTasks.map((task) => {
        const taskKey = task.id ?? task.title
        const isExpanded = expandedTaskKey === taskKey
        const effectiveStatus = getEffectiveTaskStatus(task)
        const canChangeStatus = !compact && task.owner === currentUserName

        return (
          <div className={`task-item ${isExpanded ? 'expanded' : ''}`} key={taskKey}>
            <div className="task-row">
              <Avatar member={members.find((member) => member.name === task.owner) ?? members[0]} small />
              <div className="task-info">
                <strong>{task.title}</strong>
                <span>{task.owner}</span>
              </div>
              <b className={`priority-badge ${getPriorityClass(task.priority)}`}>{task.priority ?? '중간'}</b>
              <time className="task-due">
                <span>🗓️ {formatTaskDueDate(task)}</span>
                <span>🕒 {task.dueTime ?? '23:59'}</span>
              </time>
              {!compact && (
                <button
                  className="task-detail-button"
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => setExpandedTaskKey((current) => current === taskKey ? '' : taskKey)}
                >
                  상세
                </button>
              )}
              {isDeleteMode && (
                <button
                  className="task-delete-button"
                  type="button"
                  aria-label={`${task.title} 삭제`}
                  onClick={() => onDeleteTask?.(taskKey)}
                >
                  -
                </button>
              )}
            </div>
            {isExpanded && (
              <div className="task-detail">
                <div className="task-detail-head">
                  <b>상세 설명</b>
                  <span className={`status ${getTaskStatusClass(effectiveStatus)}`}>{effectiveStatus}</span>
                </div>
                <p>{task.description || '상세 설명이 없습니다.'}</p>
                {canChangeStatus && (
                  <div className="task-status-actions">
                    {task.status !== '진행 중' && (
                      <button type="button" onClick={() => onUpdateTaskStatus?.(taskKey, '진행 중')}>
                        진행 중으로 변경
                      </button>
                    )}
                    {task.status !== '완료' && (
                      <button type="button" onClick={() => onUpdateTaskStatus?.(taskKey, '완료')}>
                        완료 처리
                      </button>
                    )}
                    {task.status !== '보류' && (
                      <button type="button" onClick={() => onUpdateTaskStatus?.(taskKey, '보류')}>
                        보류 처리
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        )
      })}
      {visibleTasks.length === 0 && (
        <div className="empty-task-list">
          선택한 중요도의 작업이 없습니다.
        </div>
      )}
    </div>
  )
}

function getTaskDueValue(task) {
  const dueDate = task.dueDate ?? parseShortDate(task.due) ?? '9999-12-31'
  const dueTime = task.dueTime ?? '23:59'
  return new Date(`${dueDate}T${dueTime}`).getTime()
}

function getPriorityClass(priority) {
  const priorityMap = {
    낮음: 'low',
    중간: 'medium',
    높음: 'high',
  }

  return priorityMap[priority] ?? 'medium'
}

function getPriorityValue(priority) {
  const priorityValues = {
    낮음: 1,
    중간: 2,
    높음: 3,
  }

  return priorityValues[priority] ?? priorityValues.중간
}

function formatTaskDueDate(task) {
  if (task.dueDate) {
    const [, month, day] = task.dueDate.split('-')
    return `${month}. ${day}.`
  }

  if (task.due) {
    const [month, day] = task.due.split('.')
    return `${month.padStart(2, '0')}. ${day.padStart(2, '0')}.`
  }

  return '미정'
}

function parseShortDate(shortDate) {
  if (!shortDate) return null

  const [month, day] = shortDate.split('.')
  if (!month || !day) return null

  return `2026-${month.padStart(2, '0')}-${day.padStart(2, '0')}`
}

export function RoleDonut({ members }) {
  const roleStats = getRoleStats(members)

  return (
    <div className="role-summary">
      <RolePie stats={roleStats} className="mini-donut" />
      <div className="role-stats">
        {roleStats.map((role) => (
          <p key={role.name}>
            <span className="role-color" style={{ background: role.color }} />
            {role.name} {role.count}명
          </p>
        ))}
      </div>
    </div>
  )
}

export function RolePie({ stats, className }) {
  return (
    <div className={className} style={{ '--role-chart': buildRoleChart(stats) }}>
      <span>🍍</span>
    </div>
  )
}

export function MemberStrip({ members }) {
  return (
    <div className="member-strip">
      {members.map((member) => (
        <div key={member.name}>
          <Avatar member={member} />
          <span>{member.name}</span>
          <b>{member.role}</b>
        </div>
      ))}
    </div>
  )
}

export function PollCards({ onNavigate, votes = [] }) {
  const activeVotes = [...votes]
    .filter((vote) => !isVoteClosed(vote))
    .sort((firstVote, secondVote) => getVoteDeadlineTime(firstVote) - getVoteDeadlineTime(secondVote))
    .slice(0, 2)

  return (
    <div className="poll-list">
      {activeVotes.map((vote) => {
        const memberCount = vote.memberCount ?? 4
        const participantCount = vote.participantCount ?? 0
        const percent = memberCount > 0 ? Math.round((participantCount / memberCount) * 100) : 0

        return (
          <div className="poll-card" key={vote.id}>
            <div>
              <strong>{vote.title}</strong>
              <span>{vote.description || '설명이 없습니다.'}</span>
            </div>
            <b>{formatDashboardVoteDue(vote.deadlineDate)}</b>
            <div className="bar"><i style={{ width: `${percent}%` }} /></div>
            <small>{participantCount}/{memberCount}명 참여</small>
            <button type="button" onClick={() => onNavigate?.('/votes')}>참여하기</button>
          </div>
        )
      })}
      {activeVotes.length === 0 && (
        <div className="empty-task-list">
          진행 중인 투표가 없습니다.
        </div>
      )}
    </div>
  )
}

function formatDashboardVoteDue(deadlineDate) {
  if (!deadlineDate) return '미정'

  const today = new Date()
  const targetDate = new Date(`${deadlineDate}T00:00:00`)
  const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate())
  const diffDays = Math.round((targetDate - todayStart) / 86400000)

  if (diffDays === 0) return '오늘'
  if (diffDays === 1) return '내일'
  if (diffDays < 0) return '마감됨'

  const [, month, day] = deadlineDate.split('-')
  return `${Number(month)}.${Number(day)}`
}

export function NotificationList() {
  return (
    <div className="notification-list">
      {[
        ['김하윤님이 메인 화면 UI 디자인 작업을 업데이트했어요.', '방금 전'],
        ['내일 중간 발표 자료 준비 일정이 있어요.', '1시간 전'],
        ['박서준님이 앱 아이콘 디자인 선택에 참여했어요.', '2시간 전'],
      ].map(([message, time]) => (
        <div key={message}><span>•</span><p>{message}</p><time>{time}</time></div>
      ))}
    </div>
  )
}
