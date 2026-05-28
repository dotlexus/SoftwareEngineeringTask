import { useEffect, useState } from 'react'
import './App.css'
import useProjectStore from './hooks/useProjectStore.js'
import Sidebar from './layout/Sidebar.jsx'
import Topbar from './layout/Topbar.jsx'
import CalendarPage from './pages/CalendarPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import LadderPage from './pages/LadderPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import ProfilePage from './pages/ProfilePage.jsx'
import TeamPage from './pages/TeamPage.jsx'
import TasksPage from './pages/TasksPage.jsx'
import VotesPage from './pages/VotesPage.jsx'

function App() {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname))
  const projectStore = useProjectStore()

  useEffect(() => {
    const handlePopState = () => setPath(normalizePath(window.location.pathname))
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigate = (nextPath) => {
    const safePath = normalizePath(nextPath)
    window.history.pushState({}, '', safePath)
    setPath(safePath)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const createTeam = (teamForm) => {
    projectStore.actions.createTeam(teamForm)
    navigate('/team')
  }

  if (path === '/login') {
    return <LoginPage onCreateTeam={createTeam} onNavigate={navigate} />
  }

  return (
    <div className="app-shell">
      <Sidebar activePath={path} members={projectStore.members} onNavigate={navigate} teamInfo={projectStore.teamInfo} />
      <main className="workspace">
        <Topbar members={projectStore.members} />
        <PageView
          path={path}
          members={projectStore.members}
          onNavigate={navigate}
          onSaveLadderResult={projectStore.actions.saveLadderResult}
          onAddTask={projectStore.actions.addProjectTask}
          onAddSchedule={projectStore.actions.addManualSchedule}
          onDeleteSchedule={projectStore.actions.deleteSchedule}
          onDeleteTask={projectStore.actions.deleteProjectTask}
          onAddVote={projectStore.actions.addProjectVote}
          onDeleteVote={projectStore.actions.deleteProjectVote}
          onSubmitVote={projectStore.actions.submitProjectVote}
          onUpdateTaskStatus={projectStore.actions.updateProjectTaskStatus}
          savedLadderResult={projectStore.savedLadderResult}
          schedules={projectStore.schedules}
          setMembers={projectStore.setMembers}
          setTeamInfo={projectStore.setTeamInfo}
          teamInfo={projectStore.teamInfo}
          tasks={projectStore.tasks}
          votes={projectStore.votes}
        />
      </main>
    </div>
  )
}

function normalizePath(pathname) {
  if (!pathname || pathname === '/') return '/login'
  if (pathname.startsWith('/invite/')) return '/login'
  const knownPaths = ['/login', '/dashboard', '/team', '/ladder', '/tasks', '/calendar', '/votes', '/profile']
  return knownPaths.includes(pathname) ? pathname : '/dashboard'
}

function PageView({
  path,
  members,
  onAddTask,
  onAddSchedule,
  onDeleteSchedule,
  onDeleteTask,
  onAddVote,
  onDeleteVote,
  onNavigate,
  onSubmitVote,
  onUpdateTaskStatus,
  onSaveLadderResult,
  savedLadderResult,
  schedules,
  setMembers,
  setTeamInfo,
  teamInfo,
  tasks,
  votes,
}) {
  const pages = {
    '/dashboard': <DashboardPage members={members} onNavigate={onNavigate} schedules={schedules} tasks={tasks} votes={votes} />,
    '/team': <TeamPage members={members} onNavigate={onNavigate} setMembers={setMembers} setTeamInfo={setTeamInfo} teamInfo={teamInfo} />,
    '/ladder': (
      <LadderPage
        members={members}
        onNavigate={onNavigate}
        onSaveResult={onSaveLadderResult}
        savedResult={savedLadderResult}
      />
    ),
    '/tasks': (
      <TasksPage
        members={members}
        onAddTask={onAddTask}
        onDeleteTask={onDeleteTask}
        onUpdateTaskStatus={onUpdateTaskStatus}
        tasks={tasks}
      />
    ),
    '/calendar': <CalendarPage onAddSchedule={onAddSchedule} onDeleteSchedule={onDeleteSchedule} schedules={schedules} />,
    '/votes': (
      <VotesPage
        members={members}
        onCreateVote={onAddVote}
        onDeleteVote={onDeleteVote}
        onSubmitVote={onSubmitVote}
        votes={votes}
      />
    ),
    '/profile': <ProfilePage members={members} />,
  }

  return pages[path] ?? pages['/dashboard']
}

export default App
 
