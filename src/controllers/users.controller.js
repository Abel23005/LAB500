const users = require('../data/users');
const { v4: uuidv4 } = require('uuid');

// listar
const getUsers = (req, res) => {
  res.json(users);
};

// crear
const createUser = (req, res) => {
  const { name, email } = req.body;

  const newUser = {
    id: uuidv4(),
    name,
    email
  };

  users.push(newUser);
  res.json(newUser);
};

// eliminar
const deleteUser = (req, res) => {
  const { id } = req.params;

  const index = users.findIndex(user => user.id === id);

  if (index !== -1) {
    users.splice(index, 1);
    res.send('Usuario eliminado');
  } else {
    res.status(404).send('Usuario no encontrado');
  }
};

module.exports = {
  getUsers,
  createUser,
  deleteUser
};