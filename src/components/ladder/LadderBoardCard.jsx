import { createElement } from 'react'
import { bridgeWidth, makeMember, railPosition } from './ladderUtils.js'

export default function LadderBoardCard({
  activeMembers,
  activeRoles,
  Avatar,
  bridges,
  columnCount,
  hasTooManyRoles,
  isRevealed,
  members,
  membersByName,
  onShuffle,
  onStart,
}) {
  return (
    <div className="card ladder-card">
      <div className="card-heading">
        <h2>사다리</h2>
        <span className={`soft-badge ${hasTooManyRoles ? 'warning' : ''}`}>
          {activeMembers.length}명 · {activeRoles.length}개 역할
        </span>
      </div>
      <div className="ladder-board" style={{ '--columns': columnCount }}>
        <div className="ladder-members">
          {Array.from({ length: columnCount }, (_, index) => {
            const member = makeMember(activeMembers[index] ?? '-', membersByName.get(activeMembers[index]) ?? members[0], index)
            return (
              <div className={!activeMembers[index] ? 'empty' : ''} key={`member-${index}`}>
                {createElement(Avatar, { member })}
                <strong>{activeMembers[index] ?? '-'}</strong>
              </div>
            )
          })}
        </div>
        <div className={`ladder-lines ${isRevealed ? 'revealed' : ''}`}>
          {Array.from({ length: columnCount }, (_, index) => (
            <span
              className="ladder-rail"
              key={`rail-${index}`}
              style={{ left: `${railPosition(index, columnCount)}%` }}
            />
          ))}
          {bridges.map((bridge) => (
            <span
              className="ladder-bridge"
              key={`${bridge.row}-${bridge.from}`}
              style={{
                left: `${railPosition(bridge.from, columnCount)}%`,
                top: `${bridge.row * 12}%`,
                width: `${bridgeWidth(columnCount)}%`,
              }}
            />
          ))}
        </div>
        <div className="ladder-roles">
          {Array.from({ length: columnCount }, (_, index) => (
            <div className={!activeRoles[index] ? 'empty' : ''} key={`role-${index}`}>
              <span>{activeRoles[index] ?? '-'}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="ladder-actions">
        <button className="outline-button" type="button" onClick={onShuffle}>사다리 섞기</button>
        <button className="primary-button" type="button" onClick={onStart}>사다리 시작하기</button>
      </div>
    </div>
  )
}
