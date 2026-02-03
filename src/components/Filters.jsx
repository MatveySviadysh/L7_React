export default function Filters({ setFilter }) {
  return (
    <div className="filters">
      <span onClick={() => setFilter('all')}>Все задачи</span>
      <span onClick={() => setFilter('active')}>Активные задачи</span>
      <span onClick={() => setFilter('completed')}>Завершенные задачи</span>
    </div>
  )
}
