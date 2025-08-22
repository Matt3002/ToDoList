// Carica le variabili d'ambiente dal file .env
require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose'); // Importa Mongoose
const tasksRouter = require('./routes/tasks')
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Connessione al database MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Connesso al database MongoDB! 🎉'))
  .catch((error) => console.error('Errore di connessione:', error));

// Rotta di base
app.get('/', (req, res) => {
  res.send('Il server è in funzione! 🎉');
});

// Middleware per analizzare il corpo delle richieste in formato JSON
app.use(express.json());
app.use(cors());

// Collega il router delle attività all'applicazione, con un prefisso URL '/api/tasks'
app.use('/api/tasks', tasksRouter);

// Avvia il server
app.listen(PORT, () => {
  console.log(`Server in ascolto sulla porta ${PORT}`);
});