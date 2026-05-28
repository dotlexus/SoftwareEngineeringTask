import { useState } from 'react'
import { Card, Field, FormGrid } from '../../components/ui.jsx'

const initialOptions = ['5월 14일 10:00', '5월 14일 14:00', '5월 14일 16:00', '5월 14일 18:00']

const getTodayInputValue = () => {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

export default function VoteCreateCard({ onCreateVote }) {
  const [voteForm, setVoteForm] = useState({
    title: '팀 회의 시간 선택',
    description: '모두 참여 가능한 시간을 선택해주세요.',
    allowMultiple: false,
    deadlineDate: getTodayInputValue(),
    options: initialOptions,
  })
  const [message, setMessage] = useState('')

  const updateVoteForm = (field, value) => {
    setVoteForm((current) => ({ ...current, [field]: value }))
    setMessage('')
  }

  const updateOption = (index, value) => {
    setVoteForm((current) => ({
      ...current,
      options: current.options.map((option, optionIndex) => optionIndex === index ? value : option),
    }))
    setMessage('')
  }

  const addOption = () => {
    setVoteForm((current) => ({
      ...current,
      options: [...current.options, `옵션 ${current.options.length + 1}`],
    }))
    setMessage('')
  }

  const removeOption = (index) => {
    if (voteForm.options.length <= 2) {
      setMessage('옵션은 2개 이상 필요합니다.')
      return
    }

    setVoteForm((current) => ({
      ...current,
      options: current.options.filter((_, optionIndex) => optionIndex !== index),
    }))
    setMessage('')
  }

  const createVote = () => {
    const options = voteForm.options.map((option) => option.trim()).filter(Boolean)

    if (!voteForm.title.trim()) {
      setMessage('투표 제목을 입력해주세요.')
      return
    }

    if (options.length < 2) {
      setMessage('옵션을 2개 이상 입력해주세요.')
      return
    }

    onCreateVote?.({
      ...voteForm,
      title: voteForm.title.trim(),
      description: voteForm.description.trim(),
      options,
    })
    setMessage('투표가 목록에 추가되었습니다.')
  }

  return (
    <Card title="투표 생성">
      <FormGrid>
        <Field label="투표 제목" value={voteForm.title} onChange={(value) => updateVoteForm('title', value)} />
        <Field label="설명" value={voteForm.description} onChange={(value) => updateVoteForm('description', value)} />
      </FormGrid>
      <FormGrid>
        <Field
          label="마감일"
          type="date"
          value={voteForm.deadlineDate}
          onChange={(value) => updateVoteForm('deadlineDate', value)}
        />
      </FormGrid>
      <label className="inline-check">
        <input
          type="checkbox"
          checked={voteForm.allowMultiple}
          onChange={(event) => updateVoteForm('allowMultiple', event.target.checked)}
        />
        중복 투표
      </label>
      <div className="option-list">
        {voteForm.options.map((option, index) => (
          <div key={index}>
            <span>{index + 1}</span>
            <input value={option} onChange={(event) => updateOption(index, event.target.value)} />
            <button
              className="option-remove-button"
              type="button"
              aria-label={`${index + 1}번 옵션 제거`}
              disabled={voteForm.options.length <= 2}
              onClick={() => removeOption(index)}
            >
              -
            </button>
          </div>
        ))}
      </div>
      <div className="vote-create-actions">
        <button className="outline-button full" type="button" onClick={addOption}>+ 옵션 추가</button>
      </div>
      {message && <p className="form-message success">{message}</p>}
      <button className="primary-button full" type="button" onClick={createVote}>투표 생성</button>
    </Card>
  )
}
