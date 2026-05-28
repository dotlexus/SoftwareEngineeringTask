export const taskStatusOrder = ['완료', '진행 중', '보류', '마감']

export const taskStatusColors = {
  완료: '#08a947',
  '진행 중': '#51c878',
  보류: '#a6adba',
  마감: '#e03131',
}

export function getEffectiveTaskStatus(task, now = new Date()) {
  if (task.status === '완료') return '완료'
  if (task.status === '보류') return '보류'
  if (isTaskOverdue(task, now)) return '마감'

  return '진행 중'
}

export function getTaskStatusClass(status) {
  const statusClassMap = {
    완료: 'done',
    '진행 중': 'active',
    보류: 'hold',
    마감: 'deadline',
  }

  return statusClassMap[status] ?? 'active'
}

export function getTaskStatusStats(tasks, now = new Date()) {
  const totalCount = tasks.length
  const counts = taskStatusOrder.reduce((statusCounts, status) => {
    statusCounts[status] = 0
    return statusCounts
  }, {})

  tasks.forEach((task) => {
    counts[getEffectiveTaskStatus(task, now)] += 1
  })

  const completedCount = counts.완료
  const progressValue = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0
  const legendItems = taskStatusOrder.map((status) => {
    const count = counts[status]
    const percent = totalCount > 0 ? Math.round((count / totalCount) * 100) : 0

    return {
      color: taskStatusColors[status],
      count,
      label: status,
      value: `${percent}% (${count}개)`,
    }
  })

  return { counts, legendItems, progressValue, totalCount }
}

function isTaskOverdue(task, now) {
  const dueDate = task.dueDate ?? parseShortDate(task.due)
  if (!dueDate) return false

  const dueTime = task.dueTime ?? '23:59'
  return now > new Date(`${dueDate}T${dueTime}:00`)
}

function parseShortDate(shortDate) {
  if (!shortDate) return null

  const [month, day] = shortDate.split('.')
  if (!month || !day) return null

  return `2026-${month.padStart(2, '0')}-${day.padStart(2, '0')}`
}
