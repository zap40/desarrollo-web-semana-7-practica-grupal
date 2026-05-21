// Definición de tipos de acción para evitar errores de tipeo
export const ACTIONS = {
    ADD: 'ADD_TASK',
    REMOVE: 'REMOVE_TASK',
    SET_FILTER: 'SET_FILTER',
    SET_SORT: 'SET_SORT'
};

export const initialState = { items: [], filter: 'all', sort: 'asc' };

function tasksReducer(state, action) {
    switch (action.type) {
    case ACTIONS.ADD:
        return {
        ...state,
        items: [...state.items, action.payload] // Estricta inmutabilidad
        };

    case ACTIONS.REMOVE:
        return {
        ...state,
        items: state.items.filter(task => task.id !== action.payload)
        };
        
    case ACTIONS.SET_FILTER:
        return {
        ...state,
        filter: action.payload
        };
        
    case ACTIONS.SET_SORT:
        return {
        ...state,
        sort: action.payload
        };
      
    default:
        return state;
    }
}

export default tasksReducer;