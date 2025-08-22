const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const auth = require('../middleware/authMiddleware'); // Importa il middleware per l'autenticazione.

// --- ROTTE PROTETTE ---
// Tutte queste rotte ora richiedono un token JWT valido per essere eseguite.

// #1: LEGGERE tutte le attività dell'utente loggato (GET)
router.get('/', auth, async (req, res) => {
  try {
    // Cerca le attività che appartengono all'ID dell'utente autenticato (req.user.id).
    const tasks = await Task.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Errore del server');
  }
});

// #2: CREARE una nuova attività per l'utente loggato (POST)
router.post('/', auth, async (req, res) => {
  const { title } = req.body;
  try {
    // Crea una nuova attività associandola all'ID dell'utente autenticato.
    const newTask = new Task({
      title,
      user: req.user.id,
    });
    const task = await newTask.save();
    res.json(task);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Errore del server');
  }
});

// #3: AGGIORNARE un'attività dell'utente loggato (PUT)
router.put('/:id', auth, async (req, res) => {
  try {
    // Trova l'attività in base all'ID fornito nell'URL.
    let task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ msg: 'Attività non trovata' });

    // *** Controllo di sicurezza: verifica che l'utente sia il proprietario dell'attività. ***
    // L'ID dell'utente salvato nel task è un oggetto, quindi lo convertiamo in stringa per il confronto.
    if (task.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Non autorizzato' });
    }

    // Aggiorna l'attività trovata.
    task = await Task.findByIdAndUpdate(req.params.id, { $set: { completed: req.body.completed } }, { new: true });
    res.json(task);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Errore del server');
  }
});


// #4: ELIMINARE un'attività dell'utente loggato (DELETE)
router.delete('/:id', auth, async (req, res) => {
    try {
        // Trova l'attività da eliminare.
        let task = await Task.findById(req.params.id);
        if (!task) return res.status(404).json({ msg: 'Attività non trovata' });

        // *** Controllo di sicurezza: verifica che l'utente sia il proprietario dell'attività. ***
        if (task.user.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'Non autorizzato' });
        }

        // Elimina l'attività.
        await Task.findByIdAndDelete(req.params.id);
        res.json({ msg: 'Attività rimossa' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Errore del server');
    }
});

module.exports = router;