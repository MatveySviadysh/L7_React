import { useState } from 'react'

export default function AddTodo({ onAdd }) {
  const [title, setTitle] = useState('')

  const handleAdd = () => {
    if (!title.trim()) {
      alert('Введите задачу')
      return
    }

    onAdd({
      id: Date.now(),
      title
    })

    setTitle('')
  }

  return (
    <div>
      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Новая задача"
      />
      <button onClick={handleAdd}>Добавить</button>
    </div>
  )
}
