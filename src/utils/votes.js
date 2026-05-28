const voteDeadlineTime = '19:00'

export function createInitialVotes(currentUserName, memberCount) {
  return [
    {
      id: 'vote-meeting-time',
      title: '팀 회의 시간 선택',
      description: '모두 참여 가능한 시간을 선택해주세요.',
      creatorName: currentUserName,
      allowMultiple: false,
      deadlineDate: '2026-05-16',
      participantCount: 3,
      memberCount,
      optionVotes: [1, 2, 0, 0],
      options: ['5월 14일 10:00', '5월 14일 14:00', '5월 14일 16:00', '5월 14일 18:00'],
    },
  ]
}

export function removeTemporaryVotes(votes) {
  return votes.filter((vote) => vote.id !== 'vote-closed-design')
}

export function isVoteClosed(vote, now = new Date()) {
  if (!vote.deadlineDate) return false

  return now >= new Date(`${vote.deadlineDate}T${voteDeadlineTime}:00`)
}

export function getVoteDeadlineTime(vote) {
  if (!vote.deadlineDate) return Number.MAX_SAFE_INTEGER

  return new Date(`${vote.deadlineDate}T${voteDeadlineTime}:00`).getTime()
}

export function formatVoteDeadline(date) {
  if (!date) return '마감일 없음'

  const [, month, day] = date.split('-')
  return `마감일 ${Number(month)}.${Number(day)}`
}
