import { useState } from 'react'
import { useTodos } from './hooks/useTodos'
import AddTodoModal from './components/AddTodoModal'
import TodoRow from './components/TodoRow'
import Filters from './components/Filters'
import './styles/table.css'

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { todos, addTodo, deleteTodo, updateTodo, setFilter } = useTodos()

  return (
    <div className="app">
      <h1>Todo List</h1>

      <button onClick={() => setIsModalOpen(true)}>
        Добавить задачу
      </button>

      <Filters setFilter={setFilter} />

      <table>
        <thead>
          <tr>
            <th>Задача</th>
            <th>Статус</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {todos.map(todo => (
            <TodoRow
              key={todo.id}
              todo={todo}
              onDelete={deleteTodo}
              onUpdate={updateTodo}
            />
          ))}
        </tbody>
      </table>

      {isModalOpen &&
        <AddTodoModal
          onClose={() => setIsModalOpen(false)}
          onCreate={addTodo}
        />
      }
    </div>
  )
}
