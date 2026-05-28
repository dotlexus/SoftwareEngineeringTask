import { useEffect, useState } from 'react'
import {
  defaultTeamInfo,
  ladderResultStorageKey,
  members as initialMembers,
  scheduleStorageKey,
  taskStorageKey,
  tasks as initialTasks,
  teamInfoStorageKey,
  teamMembersStorageKey,
  voteStorageKey,
} from '../data/appData.js'
import { loadStoredValue, saveStoredValue } from '../utils/storage.js'
import { createInitialVotes, removeTemporaryVotes } from '../utils/votes.js'

export default function useProjectStore() {
  const [teamMembers, setTeamMembers] = useState(() => loadStoredValue(teamMembersStorageKey, initialMembers))
  const [teamInfo, setTeamInfo] = useState(() => loadStoredValue(teamInfoStorageKey, defaultTeamInfo))
  const memberCount = teamMembers.length || 4
  const currentUserName = teamMembers[0]?.name ?? '홍길동'
  const [savedLadderResult, setSavedLadderResult] = useState(() => loadStoredValue(ladderResultStorageKey, null))
  const [projectTasks, setProjectTasks] = useState(() => loadStoredValue(taskStorageKey, initialTasks))
  const [projectVotes, setProjectVotes] = useState(() => removeTemporaryVotes(loadStoredValue(
    voteStorageKey,
    createInitialVotes(currentUserName, memberCount),
  )))
  const [manualSchedules, setManualSchedules] = useState(loadManualSchedules)
  const projectSchedules = [...projectTasks.map(createScheduleFromTask), ...manualSchedules]

  useEffect(() => {
    saveStoredValue(teamMembersStorageKey, teamMembers)
  }, [teamMembers])

  useEffect(() => {
    saveStoredValue(teamInfoStorageKey, teamInfo)
  }, [teamInfo])

  useEffect(() => {
    saveStoredValue(ladderResultStorageKey, savedLadderResult)
  }, [savedLadderResult])

  useEffect(() => {
    saveStoredValue(taskStorageKey, projectTasks)
  }, [projectTasks])

  useEffect(() => {
    saveStoredValue(voteStorageKey, projectVotes)
  }, [projectVotes])

  useEffect(() => {
    saveStoredValue(scheduleStorageKey, manualSchedules)
  }, [manualSchedules])

  const saveLadderResult = (ladderResult) => {
    setSavedLadderResult(ladderResult)
    setTeamMembers((current) => current.map((member) => {
      const savedMember = ladderResult.results.find((result) => result.memberName === member.name)
      return savedMember ? { ...member, role: savedMember.role } : member
    }))
  }

  const createTeam = (teamForm) => {
    setTeamInfo({
      name: teamForm.name.trim(),
      course: teamForm.course.trim(),
      deadline: teamForm.deadline ?? defaultTeamInfo.deadline,
    })
  }

  const addProjectTask = (taskForm) => {
    const taskId = `task-${Date.now()}`
    const nextTask = {
      id: taskId,
      title: taskForm.title,
      description: taskForm.description,
      owner: taskForm.owner,
      priority: taskForm.priority,
      startDate: taskForm.startDate,
      dueDate: taskForm.dueDate,
      dueTime: taskForm.dueTime,
      due: formatShortDate(taskForm.dueDate),
      status: '진행 중',
      tone: 'active',
    }
    setProjectTasks((current) => [...current, nextTask])
  }

  const deleteProjectTask = (taskKey) => {
    setProjectTasks((current) => current.filter((task) => getTaskKey(task) !== taskKey))
  }

  const updateProjectTaskStatus = (taskKey, status) => {
    setProjectTasks((current) => current.map((task) => (
      getTaskKey(task) === taskKey ? { ...task, status } : task
    )))
  }

  const addProjectVote = (voteForm) => {
    setProjectVotes((current) => [
      {
        id: `vote-${Date.now()}`,
        creatorName: currentUserName,
        participantCount: 0,
        memberCount,
        optionVotes: voteForm.options.map(() => 0),
        ...voteForm,
      },
      ...current,
    ])
  }

  const submitProjectVote = (voteId, selectedOptionIndexes, previousOptionIndexes = null) => {
    setProjectVotes((current) => current.map((vote) => {
      if (vote.id !== voteId) return vote

      const previousOptions = new Set(previousOptionIndexes ?? [])
      const selectedOptions = new Set(selectedOptionIndexes)
      const optionVotes = vote.options.map((_, index) => {
        const currentCount = vote.optionVotes?.[index] ?? 0
        const removedVote = previousOptions.has(index) ? 1 : 0
        const addedVote = selectedOptions.has(index) ? 1 : 0

        return Math.max(0, currentCount - removedVote + addedVote)
      })
      const hasSubmittedBefore = Array.isArray(previousOptionIndexes)

      return {
        ...vote,
        participantCount: hasSubmittedBefore
          ? vote.participantCount ?? 0
          : Math.min((vote.participantCount ?? 0) + 1, vote.memberCount ?? memberCount),
        optionVotes,
      }
    }))
  }

  const deleteProjectVote = (voteId) => {
    setProjectVotes((current) => current.filter((vote) => vote.id !== voteId))
  }

  const addManualSchedule = (scheduleForm) => {
    const scheduleId = `manual-schedule-${Date.now()}`

    setManualSchedules((current) => [...current, {
      id: scheduleId,
      kind: 'schedule',
      date: scheduleForm.date,
      startDate: scheduleForm.date,
      endDate: scheduleForm.date,
      day: formatShortDate(scheduleForm.date),
      dayNumber: getDateNumber(scheduleForm.date),
      time: scheduleForm.time,
      title: scheduleForm.title,
      place: scheduleForm.memo || scheduleForm.type,
      badge: scheduleForm.type,
      color: scheduleForm.color,
    }])
  }

  const deleteSchedule = (schedule) => {
    if (schedule.kind === 'task' && schedule.linkedTaskId) {
      deleteProjectTask(schedule.linkedTaskId)
      return
    }

    setManualSchedules((current) => current.filter((item) => item.id !== schedule.id))
  }

  return {
    currentUserName,
    members: teamMembers,
    savedLadderResult,
    schedules: projectSchedules,
    setMembers: setTeamMembers,
    setTeamInfo,
    tasks: projectTasks,
    teamInfo,
    votes: projectVotes,
    actions: {
      addManualSchedule,
      addProjectTask,
      addProjectVote,
      createTeam,
      deleteProjectTask,
      deleteProjectVote,
      deleteSchedule,
      saveLadderResult,
      submitProjectVote,
      updateProjectTaskStatus,
    },
  }
}

function getTaskKey(task) {
  return task.id ?? task.title
}

function createScheduleFromTask(task) {
  const taskDate = getTaskDate(task)
  const taskStartDate = task.startDate ?? taskDate

  return {
    id: `schedule-${getTaskKey(task)}`,
    linkedTaskId: getTaskKey(task),
    kind: 'task',
    date: taskDate,
    startDate: taskStartDate,
    endDate: taskDate,
    day: formatShortDate(taskDate),
    dayNumber: getDateNumber(taskDate),
    time: task.dueTime ?? '23:59',
    title: task.title,
    place: `${task.owner} 담당 작업`,
    badge: '작업',
    color: getTaskColor(task.priority),
  }
}

function getTaskColor(priority) {
  const priorityColors = {
    낮음: '#31b67a',
    중간: '#f6c54c',
    높음: '#f25f5c',
  }

  return priorityColors[priority] ?? priorityColors.중간
}

function loadManualSchedules() {
  return loadStoredValue(scheduleStorageKey, []).filter((schedule) => schedule.kind === 'schedule')
}

function getTaskDate(task) {
  if (task.dueDate) return task.dueDate
  if (!task.due) return '2026-05-14'

  const [month, day] = task.due.split('.')
  return `2026-${month.padStart(2, '0')}-${day.padStart(2, '0')}`
}

function formatShortDate(dateValue) {
  const [, month, day] = dateValue.split('-')
  return `${month}.${day}`
}

function getDateNumber(dateValue) {
  const [, , day] = dateValue.split('-')
  return Number(day)
}
