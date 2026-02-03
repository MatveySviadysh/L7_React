import { useState } from 'react'
import '../styles/modal.css'

export default function AddTodoModal({ onClose, onCreate }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [status, setStatus] = useState('')

  const [errors, setErrors] = useState({
    title: '',
    description: '',
    status: ''
  })

  const handleCreate = () => {
    const newErrors = {
      title: '',
      description: '',
      status: ''
    }

    if (!title.trim()) {
      newErrors.title = 'Введите название задачи'
    }

    if (!description.trim()) {
      newErrors.description = 'Введите описание задачи'
    }

    if (!status) {
      newErrors.status = 'Выберите статус задачи'
    }

    setErrors(newErrors)

    // если есть хотя бы одна ошибка — выходим
    if (newErrors.title || newErrors.description || newErrors.status) {
      return
    }

    onCreate({
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      status
    })

    onClose()
  }

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>Создание задачи</h2>

        <input
          placeholder="Название"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        {errors.title && <p className="error">{errors.title}</p>}

        <textarea
          placeholder="Описание"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />
        {errors.description && <p className="error">{errors.description}</p>}

        <select
          value={status}
          onChange={e => setStatus(e.target.value)}
        >
          <option value="">Выберите статус</option>
          <option value="active">Активная задача</option>
          <option value="completed">Задача выполнена</option>
          <option value="canceled">Задача отменена</option>
        </select>
        {errors.status && <p className="error">{errors.status}</p>}

        <div className="modal-actions">
          <button onClick={handleCreate}>Создать задачу</button>
          <button onClick={onClose} className="cancel">Отмена</button>
        </div>
      </div>
    </div>
  )
}
