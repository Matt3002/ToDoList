import React, { useState, useEffect } from 'react';
// Importiamo tutti i componenti che ci servono.
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import RegisterForm from './components/RegisterForm';
import LoginForm from './components/LoginForm';

function App() {
  // Stato per memorizzare il token di autenticazione.
  const [token, setToken] = useState(null);
  // Stato per decidere se mostrare la vista di login o di registrazione.
  const [isLoginView, setIsLoginView] = useState(true);
  // Stato per forzare l'aggiornamento della lista delle attività.
  const [tasksUpdated, setTasksUpdated] = useState(0);

  // useEffect si attiva all'avvio dell'app per controllare se
  // esiste già un token salvato nel browser.
  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (storedToken) {
      setToken(storedToken);
    }
  }, []);

  // Funzione chiamata dopo un login di successo.
  const handleLoginSuccess = (newToken) => {
    // Salva il token nello stato del componente.
    setToken(newToken);
    // Salva il token nel localStorage del browser per mantenere l'utente loggato.
    localStorage.setItem('token', newToken);
  };

  // Funzione per il logout.
  const handleLogout = () => {
    // Rimuove il token dallo stato.
    setToken(null);
    // Rimuove il token dal localStorage.
    localStorage.removeItem('token');
  };

  // Funzione per aggiornare la lista dopo la creazione di un task.
  const handleTaskCreated = () => {
    setTasksUpdated(prev => prev + 1);
  };

  return (
    <div style={{ padding: '20px' }}>
      {/* Se il token esiste (utente loggato), mostra l'app To-Do. */}
      {token ? (
        <div>
          <button onClick={handleLogout} style={{ float: 'right' }}>Logout</button>
          <h1>La mia Lista di Cose da Fare</h1>
          <TaskForm onTaskCreated={handleTaskCreated} />
          <TaskList tasksUpdated={tasksUpdated} />
        </div>
      ) : (
        /* Altrimenti, mostra i moduli di autenticazione. */
        <div>
          <h1>Autenticazione Utente</h1>
          {isLoginView ? (
            <LoginForm onLoginSuccess={handleLoginSuccess} onSwitchToRegister={() => setIsLoginView(false)} />
          ) : (
            <RegisterForm onSwitchToLogin={() => setIsLoginView(true)} />
          )}
        </div>
      )}
    </div>
  );
}

export default App;