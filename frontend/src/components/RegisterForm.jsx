import React, { useState } from 'react';
import axios from 'axios';

// Questo componente gestisce il modulo di registrazione per i nuovi utenti.
// Accetta "onSwitchToLogin" come prop dal genitore per permettere il cambio di vista.
function RegisterForm({ onSwitchToLogin }) {
  // Stati locali per memorizzare i valori dell'input dell'email, della password,
  // e per visualizzare messaggi all'utente (es. successo o errore).
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  // Funzione asincrona che viene eseguita all'invio del modulo.
  const handleSubmit = async (e) => {
    // Previene il ricaricamento della pagina, comportamento predefinito dei form.
    e.preventDefault();
    try {
      // Invia una richiesta POST al backend per registrare un nuovo utente.
      // Il corpo della richiesta contiene i dati inseriti dall'utente.
      const response = await axios.post('http://localhost:5000/api/auth/register', {
        email,
        password,
      });
      // Aggiorna lo stato del messaggio con la risposta di successo del backend.
      setMessage(response.data.message);
      // Pulisce i campi del modulo dopo una registrazione riuscita.
      setEmail('');
      setPassword('');
    } catch (error) {
      // Cattura eventuali errori dalla risposta del backend.
      // Mostra il messaggio di errore all'utente, altrimenti un messaggio generico.
      setMessage(error.response.data.message || 'Errore nella registrazione.');
    }
  };

  return (
    // Un Fragment <> è un contenitore invisibile che permette di raggruppare
    // più elementi senza aggiungere un nodo extra al DOM.
    <>
      <form onSubmit={handleSubmit}>
        <h2>Registrazione</h2>
        {/* Campo di input per l'email. Il valore è legato allo stato `email`. */}
        <input
          type="email"
          placeholder="Email"
          value={email}
          // L'evento onChange aggiorna lo stato ogni volta che l'utente digita.
          onChange={(e) => setEmail(e.target.value)}
        />
        {/* Campo di input per la password. */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {/* Pulsante per inviare il modulo. */}
        <button type="submit">Registrati</button>
        {/* Visualizza il messaggio se lo stato `message` non è vuoto. */}
        {message && <p>{message}</p>}
      </form>
      {/* Pulsante per passare alla vista di login. Chiama la prop onSwitchToLogin. */}
      <button onClick={onSwitchToLogin} type="button" style={{ marginTop: '10px' }}>
        Hai già un account? Accedi
      </button>
    </>
  );
}

export default RegisterForm;