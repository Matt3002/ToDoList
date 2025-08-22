import React, { useState } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

function App() {
  // Questo stato serve per "triggerare" l'aggiornamento della lista delle attività
  const [tasksUpdated, setTasksUpdated] = useState(0);

  // Questa funzione verrà passata al componente TaskForm
  const handleTaskCreated = () => {
    // Aggiorniamo lo stato per forzare la lista a ricaricarsi
    setTasksUpdated(prev => prev + 1);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>La mia Lista di Cose da Fare</h1>
      <TaskForm onTaskCreated={handleTaskCreated} />
      <TaskList tasksUpdated={tasksUpdated} />
    </div>
  );
}

export default App;