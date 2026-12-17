const { getUserById } = require("../models/user");

function apiAuthMiddleware(req, res, next) {
  // 1. Obtener userId desde req.session.
  const userId = req.session.userId;
  // 2. Comprobar que exista. Si no existe, responder 401.
  if (!userId) {
    res.status(401).json({message: "Authentication required"});
    return;
  }
  // 3. Buscar al usuario mediante getUserById(userId).
  const userFound = getUserById(userId);
  // 4. Comprobar que el usuario exista. Si no existe, responder 401.
  if (!userFound) {
    res.status(401).json({message: "Authentication required"});
    return;
  }
  // 5. Asignar el usuario encontrado a req.user.
  req.user = userFound;
  // 6. Ejecutar next() para continuar hacia el controlador.
  next();
}

module.exports = apiAuthMiddleware;
