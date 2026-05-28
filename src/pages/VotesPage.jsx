import { PageIntro } from '../components/ui.jsx'
import VoteCreateCard from './votes/VoteCreateCard.jsx'
import VoteListCard from './votes/VoteListCard.jsx'

export default function VotesPage({ members = [], onCreateVote, onDeleteVote, onSubmitVote, votes = [] }) {
  const currentUserName = members[0]?.name ?? '홍길동'

  return (
    <div className="page">
      <PageIntro title="투표" description="일정, 디자인, 역할처럼 합의가 필요한 일을 빠르게 결정하세요." />
      <section className="two-column votes-layout">
        <VoteCreateCard onCreateVote={onCreateVote} />
        <VoteListCard
          currentUserName={currentUserName}
          onDeleteVote={onDeleteVote}
          onSubmitVote={onSubmitVote}
          votes={votes}
        />
      </section>
    </div>
  )
}
