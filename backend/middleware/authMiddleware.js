// Questo middleware verifica il token JWT inviato dal frontend.
const jwt = require('jsonwebtoken');

module.exports = function(req, res, next) {
  // Prende il token dall'header della richiesta.
  const token = req.header('x-auth-token');

  // Se non c'è il token, nega l'accesso.
  if (!token) {
    return res.status(401).json({ message: 'Nessun token, autorizzazione negata.' });
  }

  try {
    // Verifica che il token sia valido.
    const decoded = jwt.verify(token, 'mysecrettoken');
    // Aggiunge l'utente decodificato (con il suo ID) all'oggetto della richiesta.
    req.user = decoded.user;
    // Passa al prossimo passaggio (la logica della rotta).
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token non valido.' });
  }
};