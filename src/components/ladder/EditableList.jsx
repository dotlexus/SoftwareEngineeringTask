export default function EditableList({
  helperText,
  items,
  label,
  onAdd,
  onChange,
  onRemove,
  placeholder,
  addDisabled = false,
}) {
  return (
    <div className="editable-list">
      <div className="editable-list-heading">
        <h3>{label} 입력</h3>
        {onAdd && <button type="button" onClick={onAdd} disabled={addDisabled}>+ 추가</button>}
      </div>
      <p className={!helperText ? 'empty' : ''}>{helperText || '\u00a0'}</p>
      {items.map((item, index) => (
        <label key={`${label}-${index}`}>
          <span>{label} {index + 1}</span>
          <input
            value={item}
            placeholder={placeholder}
            onChange={(event) => onChange(index, event.target.value)}
          />
          {onRemove && (
            <button type="button" onClick={() => onRemove(index)} aria-label={`${item} 삭제`}>
              삭제
            </button>
          )}
        </label>
      ))}
    </div>
  )
}
