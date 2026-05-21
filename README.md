# 📊 Dashboard de Gestión de TI con Estado Complejo y Optimización de Memoria
**Asignatura:** Desarrollo de Aplicaciones Web (IS093A)  
**Facultad:** Ingeniería de Sistemas - Universidad Nacional del Centro del Perú  

---

## 🛠️ 1. Instrucciones de Ejecución e Inspección Estática

### Levantamiento del Servidor Local
Para instalar las dependencias necesarias e iniciar el entorno de desarrollo con Vite, ejecute los siguientes comandos en su terminal:
```bash
npm install
npm run dev

## 🔄 2. Diagrama de Flujo de Estado y Ciclo de Render

El siguiente mapa conceptual detalla el flujo síncrono de los datos, las mutaciones inmutables y el impacto de los ganchos de optimización en la interfaz:

![Diagrama de Flujo de Estado](./diagrama-flujo.png)

3.Justificación Técnica de la Arquitectura de Hooks
Frente al uso de estados primitivos convencionales (useState simple), se exponen los fundamentos de ingeniería de software que respaldan la selección de la arquitectura actual:

useReducer vs. useState Simple (Gestión de Estado Complejo)
El Problema del useState: Controlar una lista reactiva con operaciones cruzadas de inserción, eliminación, filtrado y ordenamiento mediante useState dispersaría la lógica por múltiples funciones, elevando el riesgo de mutaciones directas de estado inducidas por la asincronía de React.

Solución Aplicada: useReducer centraliza la máquina de estados en una función pura reductora (tasksReducer). Esto garantiza la predictibilidad a través de acciones inmutables (ADD, REMOVE, SET_FILTER, SET_SORT), aislando la lógica de negocio de la capa de presentación.

useContext + useEffect vs. Prop Drilling
El Problema del useState: Propagar las variables del tema estético (claro/oscuro) desde el componente raíz hacia los subcomponentes mediante propiedades acoplaría rígidamente componentes intermedios que no requieren consumir dicha información.

Solución Aplicada: Se implementó un canal de inyección global con useContext. Al cambiar el estado, un useEffect sincroniza el almacenamiento físico (window.localStorage) y muta el elemento raíz <body> de forma limpia.

useMemo y useCallback vs. Computación Redundante
El Problema de Re-renderizado: Por diseño, React recrea en memoria todas las funciones y re-calcula las operaciones internas en cada render. Sin optimización, cambiar el tema visual forzaría al sistema a re-ordenar alfabéticamente el array de tareas de forma innecesaria.

Solución Aplicada: useMemo almacena en caché la lista procesada, volviendo a ejecutar los métodos .filter() y .sort() únicamente si cambia el array nativo de tareas o los criterios de selección. Paralelamente, useCallback congela la referencia de handleRemove en la memoria heap, evitando ciclos de renderizado secundarios en los elementos de la lista.

useRef vs. Re-renders por Captura de Nodos
El Problema: Almacenar la entrada de datos mediante un estado controlado por cada pulsación de tecla genera sobrecarga de re-renders durante la escritura del usuario.

Solución Aplicada: useRef accede de forma directa e imperativa al nodo mutable del DOM (<input />) para aplicar el foco automático en el montaje inicial y post-inserción, operando de manera invisible al ciclo de vida visual de la interfaz.
4. Métricas de Rendimiento (React DevTools Profiler)
Optimización y Bloqueo de Commits: Durante las auditorías de rendimiento en tiempo de ejecución, las métricas del Profiler indicaron que al interactuar con elementos agnósticos al flujo de datos principal (como el conmutador de tema), el componente <TaskList /> reportó un estado pasivo clasificado como "Did not render" o bloque de memoria gris.

El tiempo de renderizado promedio registrado ante mutaciones estructurales se redujo a un rango óptimo de 1.1 ms, demostrando la efectividad de la memoización en la caché y la estabilidad referencial de las funciones.
5. Ciclo de Vida y Mecanismo de Cleanup
Evasión de Fugas de Memoria (Memory Leaks): El efecto encargado del control estético del Dashboard implementa una función de retorno activa (return () => { document.body.className = ''; }). Este mecanismo de limpieza (cleanup) destruye síncronamente las mutaciones y clases inyectadas sobre el elemento global <body> del navegador antes de procesar un nuevo efecto o desmontar la interfaz, previniendo la acumulación de procesos huérfanos o condiciones de carrera (race conditions).