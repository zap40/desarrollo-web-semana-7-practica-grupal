import { useReducer, useContext } from 'react'
import tasksReducer, { initialState, ACTIONS } from './hooks/useTasksReducer'
import { ThemeProvider } from './contexts/ThemeContext' // Importa el proveedor
import { ThemeContext } from './contexts/ThemeContextCore' // Importa el contexto puro
import TaskList from './components/TaskList'

const Dashboard = () => {
  const [state, dispatch] = useReducer(tasksReducer, initialState)
  const { theme, toggleTheme } = useContext(ThemeContext)

  // Handlers conectados a dispatch para mutar el estado de la lista
  const handleAddTask = (newTask) => {
    dispatch({ type: ACTIONS.ADD, payload: newTask })
  }

  const handleRemoveTask = (id) => {
    dispatch({ type: ACTIONS.REMOVE, payload: id })
  }

  const handleFilterChange = (filter) => {
    dispatch({ type: ACTIONS.SET_FILTER, payload: filter })
  }

  const handleSortChange = (sort) => {
    dispatch({ type: ACTIONS.SET_SORT, payload: sort })
  }

  return (
    <div className={`dashboard ${theme}`}>
      <header>
        <h1>Gestor de Tareas de TI</h1>
        <button onClick={toggleTheme}>
          Tema: {theme === 'light' ? '🌙 Oscuro' : '☀️ Claro'}
        </button>
      </header>

      {/* Grupo de Controles de Filtrado y Ordenamiento requeridos por la guía */}
      <div className="controls-group">
        <select 
          onChange={(e) => handleFilterChange(e.target.value)} 
          value={state.filter}
        >
          <option value="all">Todas</option>
          <option value="completed">Completadas</option>
          <option value="pending">Pendientes</option>
        </select>

        <select 
          onChange={(e) => handleSortChange(e.target.value)} 
          value={state.sort}
        >
          <option value="asc">Título (A-Z)</option>
          <option value="desc">Título (Z-A)</option>
        </select>
      </div>

      {/* Renderizado del componente TaskList con las propiedades requeridas */}
      <TaskList 
        tasks={state.items}
        filter={state.filter}
        sort={state.sort}
        onRemove={handleRemoveTask}
        onAdd={handleAddTask}
      />
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <Dashboard />
    </ThemeProvider>
  )
}