import { createElement, useMemo, useState } from 'react'
import LadderBoardCard from './ladder/LadderBoardCard.jsx'
import LadderInputCard from './ladder/LadderInputCard.jsx'
import LadderResultCard from './ladder/LadderResultCard.jsx'
import { defaultRoles, makeBridges, makeMember, shuffleItems } from './ladder/ladderUtils.js'

function LadderWorkspace({
  members,
  roleGuide,
  Avatar,
  MemberLine,
  PageIntro,
  onNavigate,
  onSaveResult,
  savedResult,
}) {
  const [memberNames, setMemberNames] = useState(() => savedResult?.memberNames ?? members.map((member) => member.name))
  const [roles, setRoles] = useState(() => savedResult?.roles ?? defaultRoles)
  const [isRevealed, setIsRevealed] = useState(() => Boolean(savedResult?.results?.length))
  const [message, setMessage] = useState(() => savedResult?.results?.length ? '저장된 사다리 결과를 불러왔습니다.' : '')
  const [shuffleSeed, setShuffleSeed] = useState(() => savedResult?.shuffleSeed ?? 1)
  const membersByName = useMemo(() => new Map(members.map((member) => [member.name, member])), [members])

  const activeMembers = useMemo(
    () => memberNames.map((name) => name.trim()).filter(Boolean),
    [memberNames],
  )
  const activeRoles = useMemo(
    () => roles.map((role) => role.trim()).filter(Boolean),
    [roles],
  )
  const columnCount = Math.max(activeMembers.length, activeRoles.length, 2)
  const hasMismatchedRoleCount = activeRoles.length !== activeMembers.length
  const bridges = useMemo(() => makeBridges(columnCount, shuffleSeed), [columnCount, shuffleSeed])
  const shuffledRoles = useMemo(() => shuffleItems(activeRoles, shuffleSeed), [activeRoles, shuffleSeed])
  const results = useMemo(
    () => activeMembers.map((name, index) => ({
      member: makeMember(name, membersByName.get(name) ?? members[0], index),
      role: shuffledRoles[index] ?? '-',
    })),
    [activeMembers, shuffledRoles, members, membersByName],
  )

  const resetResult = () => {
    setIsRevealed(false)
    setMessage('')
  }

  const updateMember = (index, value) => {
    setMemberNames((current) => current.map((name, itemIndex) => itemIndex === index ? value : name))
    resetResult()
  }

  const addMember = () => {
    setMemberNames((current) => [...current, `새 팀원 ${current.length + 1}`])
    setRoles((current) => [...current, `새 역할 ${current.length + 1}`])
    resetResult()
  }

  const updateRole = (index, value) => {
    setRoles((current) => current.map((role, itemIndex) => itemIndex === index ? value : role))
    resetResult()
  }

  const removeRole = (index) => {
    setMemberNames((current) => current.length > 1 ? current.filter((_, itemIndex) => itemIndex !== index) : current)
    setRoles((current) => current.length > 1 ? current.filter((_, itemIndex) => itemIndex !== index) : current)
    resetResult()
  }

  const shuffleLadder = () => {
    if (!validateLadderInput()) return

    setShuffleSeed((current) => current + 1)
    setIsRevealed(false)
    setMessage('사다리를 새로 섞었습니다.')
  }

  const startLadder = () => {
    if (!validateLadderInput()) return

    setMessage('사다리 결과가 공개되었습니다.')
    setIsRevealed(true)
  }

  const validateLadderInput = () => {
    if (activeMembers.length === 0 || activeRoles.length === 0) {
      setMessage('팀원과 역할을 최소 1개 이상 입력해주세요.')
      setIsRevealed(false)
      return false
    }

    if (hasMismatchedRoleCount) {
      setMessage('팀원 수와 역할 수를 같게 맞춰주세요.')
      setIsRevealed(false)
      return false
    }

    return true
  }

  const saveResult = () => {
    if (!isRevealed) return

    onSaveResult?.({
      memberNames: activeMembers,
      roles: activeRoles,
      shuffleSeed,
      results: results.map(({ member, role }) => ({
        memberName: member.name,
        role,
      })),
    })
    setMessage('결과가 저장되고 팀 역할에 반영되었습니다.')
  }

  return (
    <div className="page">
      {createElement(PageIntro, {
        title: '역할 사다리 타기',
        description: '팀원과 역할을 직접 입력하고 공정하게 역할을 분배해보세요.',
      })}
      <section className="ladder-layout">
        <div className="ladder-main-column">
          <LadderInputCard
            activeMemberCount={activeMembers.length}
            memberNames={memberNames}
            message={message}
            onAddMember={addMember}
            onBackToTeam={() => onNavigate('/team')}
            onMemberChange={updateMember}
            onRoleChange={updateRole}
            onRoleRemove={removeRole}
            roles={roles}
            showSuccessMessage={isRevealed}
          />
          <LadderBoardCard
            activeMembers={activeMembers}
            activeRoles={activeRoles}
            Avatar={Avatar}
            bridges={bridges}
            columnCount={columnCount}
            hasTooManyRoles={hasMismatchedRoleCount}
            isRevealed={isRevealed}
            members={members}
            membersByName={membersByName}
            onShuffle={shuffleLadder}
            onStart={startLadder}
          />
        </div>
        <LadderResultCard
          isRevealed={isRevealed}
          MemberLine={MemberLine}
          onSave={saveResult}
          results={results}
          roleGuide={roleGuide}
        />
      </section>
    </div>
  )
}

export default LadderWorkspace
