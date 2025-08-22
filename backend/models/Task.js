// Importa la libreria mongoose
const mongoose = require('mongoose');

// Definisce lo schema dell'attività
// E' il nostro "progetto" che dice a Mongoose come devono apparire i dati
const TaskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Il titolo è obbligatorio.'], // Il titolo deve essere una stringa e non può essere vuoto
    trim: true, // Rimuove gli spazi bianchi all'inizio e alla fine
    maxlength: [50, 'Il titolo non può superare i 50 caratteri.']
  },
  completed: {
    type: Boolean,
    default: false, // Per default, un'attività non è completata
  },
  user: {
    type: mongoose.Schema.Types.ObjectId, // Salva l'ID dell'utente.
    ref: 'User', // Fa riferimento al modello 'User'.
    required: true,
  },
}, {
  timestamps: true // Aggiunge automaticamente i campi createdAt e updatedAt
});

// Crea il modello del Task basato sullo schema
// Il nome 'Task' corrisponderà alla collezione 'tasks' nel database
const Task = mongoose.model('Task', TaskSchema);

// Esporta il modello per poterlo usare in altre parti dell'applicazione
module.exports = Task;