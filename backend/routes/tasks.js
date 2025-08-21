// Importa Express e il modello Task che abbiamo appena creato
const express = require('express');
const router = express.Router();
const Task = require('../models/Task'); // Usa '..' per tornare indietro di una cartella

// #1: Rotta per CREARE una nuova attività (POST)
// URL: /api/tasks
router.post('/', async (req, res) => {
  try {
    const newTask = new Task(req.body); // Crea una nuova istanza Task con i dati dal frontend
    await newTask.save(); // Salva la nuova attività nel database
    res.status(201).json(newTask); // Invia una risposta di successo con l'attività creata
  } catch (error) {
    res.status(400).json({ message: 'Errore nella creazione dell\'attività', error: error.message });
  }
});

// #2: Rotta per LEGGERE tutte le attività (GET)
// URL: /api/tasks
router.get('/', async (req, res) => {
  try {
    const tasks = await Task.find({}); // Trova tutte le attività nel database
    res.status(200).json(tasks); // Invia la lista di attività al frontend
  } catch (error) {
    res.status(500).json({ message: 'Errore nel recupero delle attività' });
  }
});

// #3: Rotta per AGGIORNARE un'attività (PUT)
// URL: /api/tasks/:id
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params; // Ottieni l'ID dell'attività dall'URL
    const updatedTask = await Task.findByIdAndUpdate(id, req.body, {
      new: true, // Restituisci il documento aggiornato
      runValidators: true // Esegui i validatori dello schema
    });
    if (!updatedTask) {
      return res.status(404).json({ message: 'Attività non trovata.' });
    }
    res.status(200).json(updatedTask);
  } catch (error) {
    res.status(400).json({ message: 'Errore nell\'aggiornamento dell\'attività' });
  }
});

// #4: Rotta per ELIMINARE un'attività (DELETE)
// URL: /api/tasks/:id
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params; // Ottieni l'ID dall'URL
    const deletedTask = await Task.findByIdAndDelete(id);
    if (!deletedTask) {
      return res.status(404).json({ message: 'Attività non trovata.' });
    }
    res.status(200).json({ message: 'Attività eliminata con successo.' });
  } catch (error) {
    res.status(500).json({ message: 'Errore nell\'eliminazione dell\'attività' });
  }
});

// Esporta il router per poterlo usare nel file server.js
module.exports = router;