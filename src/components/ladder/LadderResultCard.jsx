import { createElement } from 'react'

export default function LadderResultCard({ isRevealed, MemberLine, onSave, results, roleGuide }) {
  return (
    <div className="card ladder-result-card">
      <div className="card-heading">
        <h2>분배 결과</h2>
        <span className="soft-badge">{isRevealed ? '결과 공개' : '대기 중'}</span>
      </div>
      <div className="ladder-results">
        {results.map(({ member, role }) => (
          <div className={isRevealed ? 'show' : ''} key={member.name}>
            {createElement(MemberLine, { member })}
            <strong>{isRevealed ? role : '대기'}</strong>
            <small>{isRevealed ? roleGuide(role) ?? '팀에서 직접 입력한 역할입니다.' : '사다리를 시작하면 역할이 공개됩니다.'}</small>
          </div>
        ))}
      </div>
      <button className="primary-button full" type="button" disabled={!isRevealed} onClick={onSave}>
        결과 저장하기
      </button>
    </div>
  )
}
