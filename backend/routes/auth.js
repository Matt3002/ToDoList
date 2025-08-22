// Importa Express e il modello Utente che abbiamo appena creato
const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Endpoint per la REGISTRAZIONE di un nuovo utente
// URL: /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Controlla se l'utente esiste già
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: 'L\'utente esiste già.' });
    }

    // Crea un nuovo utente e salva la password criptata
    user = new User({ email, password });
    await user.save();

    res.status(201).json({ message: 'Registrazione completata con successo!' });
  } catch (error) {
    res.status(500).json({ message: 'Errore del server.', error: error.message });
  }
});

// Endpoint per il LOGIN di un utente esistente
// URL: /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Trova l'utente per email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Credenziali non valide.' });
    }

    // Confronta la password inserita con la password criptata nel database
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Credenziali non valide.' });
    }

    // Crea e invia un token JWT per mantenere l'utente loggato
    const payload = { user: { id: user.id } };
    jwt.sign(
      payload,
      'mysecrettoken', // Dovrebbe essere una variabile d'ambiente
      { expiresIn: 3600 }, // Il token scade in 1 ora
      (err, token) => {
        if (err) throw err;
        res.json({ token }); // Invia il token al client
      }
    );
  } catch (error) {
    res.status(500).json({ message: 'Errore del server.' });
  }
});

module.exports = router;