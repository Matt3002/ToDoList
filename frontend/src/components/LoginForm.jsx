import React, { useState } from 'react';
import axios from 'axios';

// Componente che gestisce il modulo di login.
// Riceve due funzioni come props: una per il successo, una per cambiare vista.
function LoginForm({ onLoginSuccess, onSwitchToRegister }) {
  // Stato locale per email, password e messaggi di errore.
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  // Gestisce l'invio del modulo.
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Invia una richiesta POST al backend per il login.
      const response = await axios.post('http://localhost:5000/api/auth/login', {
        email,
        password,
      });
      // Se il login ha successo, chiama la funzione onLoginSuccess
      // passando il token ricevuto dal backend.
      onLoginSuccess(response.data.token);
    } catch (error) {
      // In caso di errore (es. credenziali sbagliate), mostra un messaggio.
      setMessage(error.response.data.message || 'Errore nel login.');
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <h2>Login</h2>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Accedi</button>
        {/* Mostra eventuali messaggi di errore. */}
        {message && <p style={{ color: 'red' }}>{message}</p>}
      </form>
      <button onClick={onSwitchToRegister} type="button" style={{ marginTop: '10px' }}>
        Non hai un account? Registrati
      </button>
    </>
  );
}

export default LoginForm;