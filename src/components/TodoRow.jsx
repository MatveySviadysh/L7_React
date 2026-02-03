import { useState } from 'react'

export default function TodoRow({ todo, onDelete, onUpdate }) {
  const [editField, setEditField] = useState(null)
  const [value, setValue] = useState('')

  const save = () => {
    onUpdate(todo.id, editField, value)
    setEditField(null)
  }

  return (
    <tr>
      <td onClick={() => {
        setEditField('title')
        setValue(todo.title)
      }}>
        {editField === 'title'
          ? <input autoFocus defaultValue={todo.title}
              onChange={e => setValue(e.target.value)}
              onBlur={save} />
          : todo.title}
      </td>

      <td onClick={() => {
        setEditField('status')
        setValue(todo.status)
      }}>
        {editField === 'status'
          ? (
            <select
              autoFocus
              defaultValue={todo.status}
              onChange={e => setValue(e.target.value)}
              onBlur={save}
            >
              <option value="active">Активная задача</option>
              <option value="completed">Задача выполнена</option>
              <option value="canceled">Задача отменена</option>
            </select>
          )
          : todo.status}
      </td>

      <td>
        <button onClick={() => onDelete(todo.id)}>🗑</button>
      </td>
    </tr>
  )
}
