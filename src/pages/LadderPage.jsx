import LadderWorkspace from '../components/LadderWorkspace.jsx'
import { Avatar, MemberLine, PageIntro } from '../components/ui.jsx'
import { roleGuide } from '../utils/roles.js'

export default function LadderPage({ members, onNavigate, onSaveResult, savedResult }) {
  return (
    <LadderWorkspace
      Avatar={Avatar}
      MemberLine={MemberLine}
      PageIntro={PageIntro}
      members={members}
      onNavigate={onNavigate}
      onSaveResult={onSaveResult}
      roleGuide={roleGuide}
      savedResult={savedResult}
    />
  )
}
