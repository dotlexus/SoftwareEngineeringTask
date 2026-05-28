import { useMemo, useState } from 'react'
import { defaultTeamInfo } from '../../data/appData.js'

const inviteCode = 'PA-9582'

export default function useTeamManagement({ members, setMembers, setTeamInfo, teamInfo }) {
  const inviteLink = `${window.location.origin}/invite/${inviteCode}`
  const [inviteMessage, setInviteMessage] = useState('')
  const [customRoleMembers, setCustomRoleMembers] = useState([])
  const [customRoleDrafts, setCustomRoleDrafts] = useState({})
  const teamForm = teamInfo ?? defaultTeamInfo
  const roleOptions = useMemo(
    () => [...new Set(['팀장', '자료조사', '발표', '디자인', '개발', '문서', ...members.map((member) => member.role)])],
    [members],
  )

  const updateTeamForm = (field, value) => {
    setTeamInfo((current) => ({ ...(current ?? defaultTeamInfo), [field]: value }))
  }

  const updateMemberRole = (memberName, role) => {
    if (role === 'custom') {
      setCustomRoleMembers((current) => (
        current.includes(memberName) ? current : [...current, memberName]
      ))
      setCustomRoleDrafts((current) => ({ ...current, [memberName]: '' }))
      return
    }

    setCustomRoleMembers((current) => current.filter((name) => name !== memberName))
    setCustomRoleDrafts((current) => {
      const nextDrafts = { ...current }
      delete nextDrafts[memberName]
      return nextDrafts
    })
    setMembers((current) => current.map((member) => (
      member.name === memberName ? { ...member, role } : member
    )))
  }

  const updateCustomRole = (memberName, role) => {
    setCustomRoleDrafts((current) => ({ ...current, [memberName]: role }))
  }

  const commitCustomRole = (memberName) => {
    const customRole = customRoleDrafts[memberName]?.trim()

    if (!customRole) {
      setCustomRoleMembers((current) => current.filter((name) => name !== memberName))
      setCustomRoleDrafts((current) => {
        const nextDrafts = { ...current }
        delete nextDrafts[memberName]
        return nextDrafts
      })
      return
    }

    setMembers((current) => current.map((member) => (
      member.name === memberName ? { ...member, role: customRole } : member
    )))
    setCustomRoleMembers((current) => current.filter((name) => name !== memberName))
    setCustomRoleDrafts((current) => {
      const nextDrafts = { ...current }
      delete nextDrafts[memberName]
      return nextDrafts
    })
  }

  const inviteMember = async () => {
    try {
      await navigator.clipboard.writeText(inviteLink)
      setInviteMessage('초대 링크가 복사되었습니다. 팀원에게 공유해주세요.')
    } catch {
      setInviteMessage(`초대 링크를 복사해 공유해주세요: ${inviteLink}`)
    }
  }

  return {
    commitCustomRole,
    customRoleDrafts,
    customRoleMembers,
    inviteCode,
    inviteMember,
    inviteMessage,
    roleOptions,
    teamForm,
    updateCustomRole,
    updateMemberRole,
    updateTeamForm,
  }
}
