import { useState } from 'react'

export const useTodos = () => {
  const [todos, setTodos] = useState([])
  const [filter, setFilter] = useState('all')

  const addTodo = (todo) => {
    setTodos(prev => [...prev, todo])
  }

  const deleteTodo = (id) => {
    setTodos(prev => prev.filter(t => t.id !== id))
  }

  const updateTodo = (id, field, value) => {
    if (!value.trim()) return
    setTodos(prev =>
      prev.map(t =>
        t.id === id ? { ...t, [field]: value } : t
      )
    )
  }

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return todo.status === 'active'
    if (filter === 'completed')
      return todo.status === 'completed' || todo.status === 'canceled'
    return true
  })

  return {
    todos: filteredTodos,
    addTodo,
    deleteTodo,
    updateTodo,
    setFilter,
    filter
  }
}
