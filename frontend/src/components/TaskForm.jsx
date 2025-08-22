import React, { useState } from 'react';
import axios from 'axios';

// Questo componente gestisce il modulo per l'aggiunta di una nuova attività.
// Riceve "onTaskCreated" come prop dal componente genitore per notificarlo del successo.
function TaskForm({ onTaskCreated }) {
  // `useState` è un Hook di React che gestisce lo stato locale del componente.
  // Qui, `title` memorizza il valore dell'input e `setTitle` è la funzione per aggiornarlo.
  const [title, setTitle] = useState('');

  // Funzione asincrona che viene eseguita all'invio del modulo.
  const handleSubmit = async (e) => {
    // Impedisce il comportamento predefinito del modulo, che ricarica la pagina.
    e.preventDefault();
    // Se il titolo è vuoto o contiene solo spazi, la funzione si interrompe.
    if (!title.trim()) return;

    try {
      // Esegue una richiesta POST all'API del backend per creare una nuova attività,
      // inviando il titolo come parte del corpo della richiesta.
      const response = await axios.post('http://localhost:5000/api/tasks', { title });
      // Stampa i dati della nuova attività nella console per debug.
      console.log('Attività creata:', response.data);
      // Resetta il valore dell'input per preparare il modulo per la prossima attività.
      setTitle('');
      // Chiama la funzione passata come prop dal componente genitore per
      // notificarlo che una nuova attività è stata creata.
      onTaskCreated();
    } catch (error) {
      // In caso di errore nella richiesta API, lo registra nella console.
      console.error('Errore nella creazione dell\'attività:', error);
    }
  };

  return (
    // Il modulo HTML del componente.
    <form onSubmit={handleSubmit}>
      {/* Il campo di input per il titolo dell'attività. */}
      <input
        type="text"
        placeholder="Aggiungi una nuova attività..."
        value={title} // Il valore dell'input è legato allo stato `title`.
        // Quando il valore dell'input cambia, aggiorna lo stato `title`.
        onChange={(e) => setTitle(e.target.value)}
      />
      {/* Il pulsante per inviare il modulo. */}
      <button type="submit">Aggiungi</button>
    </form>
  );
}

export default TaskForm;