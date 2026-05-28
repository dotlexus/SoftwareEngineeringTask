export const defaultRoles = ['팀장', '자료조사', '발표', '디자인']

export function makeMember(name, fallback, index) {
  return {
    ...fallback,
    name,
    avatar: name === '-' ? '-' : name.slice(0, 1),
    color: fallback?.color ?? ['#dff6e7', '#eef3ff', '#fff1d9', '#f0e8ff'][index % 4],
  }
}

export function makeBridges(columnCount, seed) {
  const maxStart = Math.max(columnCount - 2, 0)
  const rowCount = Math.max(columnCount + 1, 4)

  return Array.from({ length: rowCount }, (_, index) => ({
    row: index + 1,
    from: maxStart === 0 ? 0 : seededNumber(seed + index * 11) % (maxStart + 1),
  }))
}

export function railPosition(index, columnCount) {
  if (columnCount <= 1) return 50
  return 8 + index * (84 / (columnCount - 1))
}

export function bridgeWidth(columnCount) {
  if (columnCount <= 1) return 0
  return 84 / (columnCount - 1)
}

export function shuffleItems(items, seed) {
  const shuffled = [...items]

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const targetIndex = seededNumber(seed + index * 17) % (index + 1)
    const current = shuffled[index]
    shuffled[index] = shuffled[targetIndex]
    shuffled[targetIndex] = current
  }

  return shuffled
}

function seededNumber(seed) {
  const value = Math.sin(seed * 9973) * 10000
  return Math.floor(Math.abs(value))
}
