import React, { useState, useEffect } from 'react';
import axios from 'axios';

// Componente per visualizzare la lista delle attività.
// Riceve "tasksUpdated" come prop dal genitore per sapere quando ricaricare i dati.
function TaskList({ tasksUpdated }) {
  // Lo stato locale per memorizzare l'array delle attività.
  const [tasks, setTasks] = useState([]);

  // useEffect esegue la funzione di recupero dati ogni volta che il componente
  // viene montato o quando la prop "tasksUpdated" cambia.
  useEffect(() => {
    fetchTasks();
  }, [tasksUpdated]);

  // Funzione asincrona per recuperare le attività dal backend.
  const fetchTasks = async () => {
    try {
      // Esegue una richiesta GET all'API del backend per ottenere tutte le attività.
      const response = await axios.get('http://localhost:5000/api/tasks');
      // Aggiorna lo stato del componente con i dati ricevuti.
      setTasks(response.data);
    } catch (error) {
      // In caso di errore, lo registra nella console.
      console.error('Errore nel recupero delle attività:', error);
    }
  };

  // Funzione per aggiornare lo stato di completamento di un'attività.
  const handleToggleComplete = async (task) => {
    try {
      // Esegue una richiesta PUT all'API, inviando il nuovo stato "completed".
      await axios.put(`http://localhost:5000/api/tasks/${task._id}`, {
        completed: !task.completed, // Inverte lo stato booleano (true diventa false, viceversa)
      });
      // Ricarica la lista per mostrare la modifica all'utente.
      fetchTasks();
    } catch (error) {
      console.error('Errore nell\'aggiornamento dell\'attività:', error);
    }
  };

  // Funzione per eliminare un'attività specifica.
  const handleDelete = async (taskId) => {
    try {
      // Esegue una richiesta DELETE all'API, usando l'ID dell'attività.
      await axios.delete(`http://localhost:5000/api/tasks/${taskId}`);
      // Ricarica la lista per mostrare la rimozione.
      fetchTasks();
    } catch (error) {
      console.error('Errore nell\'eliminazione dell\'attività:', error);
    }
  };

  return (
    // Il contenitore principale per la lista.
    <ul>
      {/* Mappa ogni attività nell'array in un elemento di lista. */}
      {tasks.map((task) => (
        <li key={task._id} style={{ display: 'flex', alignItems: 'center', margin: '10px 0' }}>
          {/* L'elemento "span" mostra il titolo dell'attività. */}
          <span
            style={{ 
              // Applica lo stile "barrato" se l'attività è completata.
              textDecoration: task.completed ? 'line-through' : 'none',
              flexGrow: 1 // Permette al titolo di occupare lo spazio disponibile.
            }}
          >
            {task.title}
          </span>
          {/* Pulsante per contrassegnare l'attività come completata. */}
          <button onClick={() => handleToggleComplete(task)} style={{ marginRight: '10px' }}>
            {/* Il testo del pulsante cambia in base allo stato. */}
            {task.completed ? 'Annulla' : 'Completa'}
          </button>
          {/* Pulsante per eliminare l'attività. */}
          <button onClick={() => handleDelete(task._id)}>
            Elimina
          </button>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;