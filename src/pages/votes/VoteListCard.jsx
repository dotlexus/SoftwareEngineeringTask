import { useEffect, useState } from 'react'
import { Card } from '../../components/ui.jsx'
import { formatVoteDeadline, getVoteDeadlineTime, isVoteClosed } from '../../utils/votes.js'

export default function VoteListCard({ currentUserName, onDeleteVote, onSubmitVote, votes }) {
  const [expandedVoteId, setExpandedVoteId] = useState('')
  const [selectedOptionsByVote, setSelectedOptionsByVote] = useState({})
  const [submittedSelectionsByVote, setSubmittedSelectionsByVote] = useState({})
  const [resultVisibleByVote, setResultVisibleByVote] = useState({})
  const [voteMessages, setVoteMessages] = useState({})
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const timerId = window.setInterval(() => setNow(new Date()), 30000)

    return () => window.clearInterval(timerId)
  }, [])

  const getSelectedOptions = (voteId) => selectedOptionsByVote[voteId] ?? []

  const updateVoteMessage = (voteId, message) => {
    setVoteMessages((current) => ({ ...current, [voteId]: message }))
  }

  const toggleOption = (vote, optionIndex) => {
    if (isVoteClosed(vote, now)) return

    setSelectedOptionsByVote((current) => {
      const selectedOptions = current[vote.id] ?? []
      const nextSelectedOptions = vote.allowMultiple
        ? selectedOptions.includes(optionIndex)
          ? selectedOptions.filter((index) => index !== optionIndex)
          : [...selectedOptions, optionIndex]
        : [optionIndex]

      return { ...current, [vote.id]: nextSelectedOptions }
    })
    updateVoteMessage(vote.id, '')
  }

  const submitVote = (vote, memberCount) => {
    const selectedOptions = getSelectedOptions(vote.id)
    const previousOptions = submittedSelectionsByVote[vote.id]
    const hasSubmitted = Array.isArray(previousOptions)

    if (selectedOptions.length === 0) {
      updateVoteMessage(vote.id, '투표할 옵션을 선택해주세요.')
      return
    }

    if (isVoteClosed(vote, now)) {
      updateVoteMessage(vote.id, '마감된 투표입니다.')
      return
    }

    if (!hasSubmitted && (vote.participantCount ?? 0) >= memberCount) {
      updateVoteMessage(vote.id, '이미 모든 팀원이 참여했습니다.')
      return
    }

    onSubmitVote?.(vote.id, selectedOptions, previousOptions ?? null)
    setSubmittedSelectionsByVote((current) => ({ ...current, [vote.id]: selectedOptions }))
    updateVoteMessage(vote.id, hasSubmitted ? '투표가 수정되었습니다.' : '투표가 반영되었습니다.')
  }

  const toggleResult = (voteId) => {
    setResultVisibleByVote((current) => ({ ...current, [voteId]: !current[voteId] }))
  }

  const deleteVote = (voteId) => {
    onDeleteVote?.(voteId)
    setSelectedOptionsByVote((current) => {
      const next = { ...current }
      delete next[voteId]
      return next
    })
    setSubmittedSelectionsByVote((current) => {
      const next = { ...current }
      delete next[voteId]
      return next
    })
    setResultVisibleByVote((current) => {
      const next = { ...current }
      delete next[voteId]
      return next
    })
    setVoteMessages((current) => {
      const next = { ...current }
      delete next[voteId]
      return next
    })
    setExpandedVoteId((current) => current === voteId ? '' : current)
  }

  const sortedVotes = [...votes].sort((firstVote, secondVote) => {
    const firstClosed = isVoteClosed(firstVote, now)
    const secondClosed = isVoteClosed(secondVote, now)

    if (firstClosed !== secondClosed) return firstClosed ? -1 : 1

    return getVoteDeadlineTime(firstVote) - getVoteDeadlineTime(secondVote)
  })

  return (
    <Card title="투표 목록">
      <div className="vote-list">
        {sortedVotes.map((vote) => {
          const isExpanded = expandedVoteId === vote.id
          const participantCount = vote.participantCount ?? 0
          const memberCount = vote.memberCount ?? 4
          const selectedOptions = getSelectedOptions(vote.id)
          const isSubmitted = Array.isArray(submittedSelectionsByVote[vote.id])
          const isFull = participantCount >= memberCount && !isSubmitted
          const isClosed = isVoteClosed(vote, now)
          const showResults = resultVisibleByVote[vote.id]
          const totalOptionVotes = vote.optionVotes?.reduce((sum, count) => sum + count, 0) ?? 0
          const canDelete = vote.creatorName === currentUserName

          return (
            <article className={`vote-list-item ${isExpanded ? 'expanded' : ''} ${isClosed ? 'closed' : ''}`} key={vote.id}>
              <div className="vote-summary">
                <div>
                  <h3>{vote.title}</h3>
                  <p>{vote.description || '설명이 없습니다.'}</p>
                </div>
                <div className="vote-meta">
                  {isClosed && <span className="closed">마감됨</span>}
                  <span>{participantCount}/{memberCount}명 참여</span>
                  <span>{vote.allowMultiple ? '중복 선택' : '단일 선택'}</span>
                </div>
                <button
                  className="vote-detail-toggle"
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => setExpandedVoteId((current) => current === vote.id ? '' : vote.id)}
                >
                  {isExpanded ? '접기' : '상세'}
                </button>
              </div>
              {isExpanded && (
                <div className="vote-detail">
                  <div className="vote-detail-header">
                    <b>투표 옵션</b>
                    <span>{formatVoteDeadline(vote.deadlineDate)} 오후 7시</span>
                  </div>
                  <div className="vote-option-preview">
                    {vote.options.map((option, index) => {
                      const count = vote.optionVotes?.[index] ?? 0
                      const percent = totalOptionVotes > 0 ? Math.round((count / totalOptionVotes) * 100) : 0

                      return (
                        <button
                          className={[
                            'vote-option-button',
                            selectedOptions.includes(index) ? 'selected' : '',
                            showResults ? 'with-result' : '',
                          ].filter(Boolean).join(' ')}
                          key={`${vote.id}-${index}`}
                          type="button"
                          aria-pressed={selectedOptions.includes(index)}
                          disabled={isClosed || isFull}
                          onClick={() => toggleOption(vote, index)}
                        >
                          {showResults && (
                            <i className="vote-option-fill" style={{ width: `${percent}%` }} aria-hidden="true" />
                          )}
                          <span>{index + 1}</span>
                          <b>{option}</b>
                          {showResults && (
                            <em>{count}표 · {percent}%</em>
                          )}
                        </button>
                      )
                    })}
                  </div>
                  {voteMessages[vote.id] && (
                    <p className={`form-message ${isSubmitted ? 'success' : ''}`}>{voteMessages[vote.id]}</p>
                  )}
                  <div className="vote-action-row">
                    <button
                      className="vote-submit-button"
                      type="button"
                      disabled={isClosed || isFull}
                      onClick={() => submitVote(vote, memberCount)}
                    >
                      {isSubmitted ? '투표 수정' : '투표 참여'}
                    </button>
                    {(isSubmitted || isClosed) && (
                      <button className="vote-result-button" type="button" onClick={() => toggleResult(vote.id)}>
                        {showResults ? '결과 접기' : '투표 결과 확인'}
                      </button>
                    )}
                    {canDelete && (
                      <button className="vote-delete-button" type="button" onClick={() => deleteVote(vote.id)}>
                        투표 삭제
                      </button>
                    )}
                  </div>
                </div>
              )}
            </article>
          )
        })}
        {votes.length === 0 && (
          <p className="selected-schedule-empty">등록된 투표가 없습니다.</p>
        )}
      </div>
    </Card>
  )
}
