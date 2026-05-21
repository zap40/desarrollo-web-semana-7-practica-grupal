import { useState, useEffect } from 'react';

export const useLocalStorage = (key, defaultValue) => {
  // Inicializar el estado leyendo de localStorage
    const [value, setValue] = useState(() => {
    try {
        const item = window.localStorage.getItem(key);
        return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
        console.error(`Error leyendo localStorage en la clave "${key}":`, error);
        return defaultValue;
    }
    });

  // Sincronizar automáticamente cualquier cambio en el estado con localStorage
    useEffect(() => {
    try {
        window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.error(`Error guardando en localStorage en la clave "${key}":`, error);
    }
    }, [key, value]);

    return [value, setValue];
};