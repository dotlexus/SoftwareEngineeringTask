import { useRef, useState } from 'react'
import { Card, Field, FormGrid } from '../../components/ui.jsx'

const profilePhotoStorageKey = 'pineapple-profile-photo'

function loadStoredProfilePhoto() {
  try {
    return window.localStorage.getItem(profilePhotoStorageKey) ?? ''
  } catch {
    return ''
  }
}

export default function ProfileFormCard() {
  const fileInputRef = useRef(null)
  const [profile, setProfile] = useState({
    name: '홍길동',
    email: 'leehee@univ.ac.kr',
    major: '컴퓨터공학과',
    studentId: '2020123456',
    introduction: '분석과 정리를 좋아하며, 팀원들과 좋은 결과를 만들고 싶습니다.',
  })
  const [profilePhoto, setProfilePhoto] = useState(loadStoredProfilePhoto)
  const [isPhotoMenuOpen, setIsPhotoMenuOpen] = useState(false)
  const [saveMessage, setSaveMessage] = useState('')

  const updateProfile = (field, value) => {
    setProfile((current) => ({ ...current, [field]: value }))
    setSaveMessage('')
  }

  const saveProfile = () => {
    setSaveMessage('프로필 정보가 임시 저장되었습니다.')
  }

  const openPhotoPicker = () => {
    setIsPhotoMenuOpen(false)
    fileInputRef.current?.click()
  }

  const updateProfilePhoto = (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = () => {
      const imageDataUrl = reader.result
      setProfilePhoto(imageDataUrl)
      setSaveMessage('프로필 사진이 변경되었습니다.')

      try {
        window.localStorage.setItem(profilePhotoStorageKey, imageDataUrl)
      } catch {
        setSaveMessage('사진 미리보기는 적용되었지만 저장 공간이 부족해 임시 저장하지 못했습니다.')
      }
    }
    reader.readAsDataURL(file)
    event.target.value = ''
  }

  const resetProfilePhoto = () => {
    setIsPhotoMenuOpen(false)
    setProfilePhoto('')
    setSaveMessage('프로필 사진이 기본 이미지로 변경되었습니다.')

    try {
      window.localStorage.removeItem(profilePhotoStorageKey)
    } catch {
      // localStorage may be unavailable in private or restricted browser modes.
    }
  }

  return (
    <Card title="프로필">
      <div className="profile-form">
        <div className="profile-photo">
          <div className="profile-photo-preview">
            <span>
              {profilePhoto ? <img src={profilePhoto} alt="프로필 사진" /> : profile.name.slice(0, 1) || '홍'}
            </span>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={updateProfilePhoto}
          />
          <div className="profile-photo-actions">
            <button
              type="button"
              aria-expanded={isPhotoMenuOpen}
              onClick={() => setIsPhotoMenuOpen((current) => !current)}
            >
              사진 변경
            </button>
            {isPhotoMenuOpen && (
              <div className="profile-photo-menu">
                <button type="button" onClick={resetProfilePhoto}>기본 이미지</button>
                <button type="button" onClick={openPhotoPicker}>파일 가져오기</button>
              </div>
            )}
          </div>
        </div>
        <FormGrid>
          <Field label="이름" value={profile.name} onChange={(value) => updateProfile('name', value)} />
          <Field label="이메일" value={profile.email} onChange={(value) => updateProfile('email', value)} />
          <Field label="학과 / 전공" value={profile.major} onChange={(value) => updateProfile('major', value)} />
          <Field label="학번" value={profile.studentId} onChange={(value) => updateProfile('studentId', value)} />
          <Field
            label="소개"
            value={profile.introduction}
            textarea
            onChange={(value) => updateProfile('introduction', value)}
          />
        </FormGrid>
        {saveMessage && <p className="form-message success">{saveMessage}</p>}
        <button className="primary-button full" type="button" onClick={saveProfile}>프로필 저장하기</button>
      </div>
    </Card>
  )
}
