import { roleColors } from '../data/appData.js'

export function roleGuide(role) {
  const guides = {
    팀장: '전체 일정 관리 및 피드백',
    자료조사: '주제 탐색 및 근거 수집',
    발표: '발표 자료 제작 및 발표 진행',
    디자인: '시각 자료 및 화면 구성',
    개발: '기능 구현 및 기술 검토',
    문서: '보고서와 회의록 정리',
  }
  return guides[role]
}

export function getRoleStats(memberList) {
  const roleCounts = memberList.reduce((counts, member) => {
    counts[member.role] = (counts[member.role] ?? 0) + 1
    return counts
  }, {})

  return Object.entries(roleCounts).map(([name, count], index) => ({
    name,
    count,
    color: roleColors[index % roleColors.length],
  }))
}

export function buildRoleChart(stats) {
  const total = stats.reduce((sum, role) => sum + role.count, 0)

  if (total === 0) {
    return '#edf2f7 0 100%'
  }

  let cursor = 0
  return stats.map((role) => {
    const start = cursor
    cursor += (role.count / total) * 100
    return `${role.color} ${start}% ${cursor}%`
  }).join(', ')
}
