export const members = [
  { name: '홍길동', role: '팀장', major: '컴퓨터공학과 3학년', avatar: '홍', color: '#dff6e7' },
  { name: '김하윤', role: '자료조사', major: '산업디자인학과', avatar: '김', color: '#eef3ff' },
  { name: '박서준', role: '발표', major: '경영학과', avatar: '박', color: '#fff1d9' },
  { name: '이다빈', role: '디자인', major: '시각디자인학과', avatar: '다', color: '#f0e8ff' },
]

export const teamMembersStorageKey = 'pineapple-team-members'
export const ladderResultStorageKey = 'pineapple-ladder-result'
export const taskStorageKey = 'pineapple-tasks'
export const scheduleStorageKey = 'pineapple-schedules'
export const voteStorageKey = 'pineapple-votes'
export const teamInfoStorageKey = 'pineapple-team-info'
export const roleColors = ['#a8dfb6', '#b9daf7', '#ffe6a3', '#ffc8b8', '#d9c3ff', '#9dd6f4']

export const defaultTeamInfo = {
  name: 'PA 기말 프로젝트 팀',
  course: '경영정보시스템 (2026-1)',
  deadline: '2026-05-18',
}

export const tasks = [
  {
    id: 'task-login',
    title: '로그인 기능 구현',
    owner: '홍길동',
    priority: '중간',
    startDate: '2026-05-14',
    dueDate: '2026-05-14',
    dueTime: '23:59',
    due: '05.14',
    status: '완료',
    tone: 'done',
  },
  {
    id: 'task-main-ui',
    title: '메인 화면 UI 디자인',
    owner: '김하윤',
    priority: '높음',
    startDate: '2026-05-14',
    dueDate: '2026-05-14',
    dueTime: '23:59',
    due: '05.14',
    status: '진행 중',
    tone: 'active',
  },
  {
    id: 'task-database',
    title: '데이터베이스 설계',
    owner: '박서준',
    priority: '중간',
    startDate: '2026-05-14',
    dueDate: '2026-05-14',
    dueTime: '23:59',
    due: '05.14',
    status: '진행 중',
    tone: 'active',
  },
  {
    id: 'task-notification',
    title: '알림 기능 개발',
    owner: '이다빈',
    priority: '높음',
    startDate: '2026-05-14',
    dueDate: '2026-05-14',
    dueTime: '23:59',
    due: '05.14',
    status: '마감',
    tone: 'deadline',
  },
]

export const schedules = [
  { id: 'schedule-task-login', linkedTaskId: 'task-login', date: '2026-05-14', day: '05.14', dayNumber: 14, time: '23:59', title: '로그인 기능 구현', place: '홍길동 담당 작업', badge: '작업' },
  { id: 'schedule-task-main-ui', linkedTaskId: 'task-main-ui', date: '2026-05-14', day: '05.14', dayNumber: 14, time: '23:59', title: '메인 화면 UI 디자인', place: '김하윤 담당 작업', badge: '작업' },
  { id: 'schedule-task-database', linkedTaskId: 'task-database', date: '2026-05-14', day: '05.14', dayNumber: 14, time: '23:59', title: '데이터베이스 설계', place: '박서준 담당 작업', badge: '작업' },
  { id: 'schedule-task-notification', linkedTaskId: 'task-notification', date: '2026-05-14', day: '05.14', dayNumber: 14, time: '23:59', title: '알림 기능 개발', place: '이다빈 담당 작업', badge: '작업' },
]

export const navItems = [
  { path: '/dashboard', label: '대시보드', icon: 'dashboard' },
  { path: '/team', label: '팀 관리', icon: 'users' },
  { path: '/tasks', label: '작업 관리', icon: 'list' },
  { path: '/calendar', label: '일정 관리', icon: 'calendar' },
  { path: '/votes', label: '투표', icon: 'chart' },
  { path: '/profile', label: '내 정보', icon: 'user' },
]
