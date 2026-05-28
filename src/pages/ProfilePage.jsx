import { PageIntro } from '../components/ui.jsx'
import AvailabilityCard from './profile/AvailabilityCard.jsx'
import ProfileFormCard from './profile/ProfileFormCard.jsx'

export default function ProfilePage({ members = [] }) {
  return (
    <div className="page">
      <PageIntro title="개인 프로필" description="프로필 정보를 관리하고 팀원에게 보여질 소개를 정리하세요." />
      <section className="profile-layout">
        <ProfileFormCard />
        <AvailabilityCard members={members} />
      </section>
    </div>
  )
}
