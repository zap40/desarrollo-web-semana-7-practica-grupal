import { useMemo, useCallback, useRef, useEffect, useState } from 'react';

const TaskList = ({ tasks, filter, sort, onRemove, onAdd }) => {
    const inputRef = useRef(null);
  const [text, setText] = useState(''); // UI Local requerida para el formulario

  // useMemo: Filtra y ordena el array únicamente si cambian sus dependencias directas
    const processedTasks = useMemo(() => {
    let result = [...tasks];

    if (filter === 'completed') {
        result = result.filter(t => t.completed);
    } else if (filter === 'pending') {
        result = result.filter(t => !t.completed);
    }

    return result.sort((a, b) => {
        if (sort === 'asc') return a.title.localeCompare(b.title);
        return b.title.localeCompare(a.title);
    });
  }, [tasks, filter, sort]); // Dependencias vigiladas por ESLint

  // useCallback: Mantiene estable la referencia del handler evitando renders hijos costosos
    const handleRemove = useCallback((id) => {
    onRemove(id);
    }, [onRemove]);

    const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    
    onAdd({
        id: crypto.randomUUID(),
        title: text,
        completed: false
    });
    setText('');
    inputRef.current?.focus(); // Foco automático vía referencia DOM sin re-renderizar
    };

  // useEffect: Auto-focus al input en el montaje inicial del dashboard
    useEffect(() => {
    inputRef.current?.focus();
    }, []);

    return (
    <div className="task-container">
        <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <input 
            ref={inputRef}
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Nueva tarea..." 
        />
        <button type="submit">Agregar</button>
        </form>

        <ul>
        {processedTasks.map(task => (
            <li key={task.id} style={{ margin: '10px 0', display: 'flex', gap: '15px' }}>
            <span>{task.title}</span>
            <button onClick={() => handleRemove(task.id)}>Eliminar</button>
            </li>
        ))}
        </ul>
    </div>
    );
};

export default TaskList;