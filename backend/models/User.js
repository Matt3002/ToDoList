// Importa Mongoose e la libreria per criptare le password
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Definisce lo schema dell'utente
const UserSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true, // L'email deve essere unica nel database
    trim: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: true,
  },
});

// Questo è un "hook" di Mongoose. Viene eseguito prima di salvare un utente.
// Il suo scopo è criptare la password.
UserSchema.pre('save', async function(next) {
  // Solo se la password è stata modificata, procedi con la criptazione.
  if (!this.isModified('password')) {
    return next();
  }
  
  try {
    // Genera un "salt" (una stringa casuale) per rendere la criptazione più sicura.
    const salt = await bcrypt.genSalt(10);
    // Sostituisce la password in chiaro con la versione criptata.
    this.password = await bcrypt.hash(this.password, salt);
    next(); // Passa al prossimo middleware
  } catch (error) {
    next(error); // In caso di errore, lo passa al prossimo middleware
  }
});

// Crea e esporta il modello utente.
const User = mongoose.model('User', UserSchema);
module.exports = User;