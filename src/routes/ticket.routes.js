const express = require('express');
const router = express.Router();

// ✔ IMPORTANTE: usar el archivo compartido
const notifications = require('../database/notifications');

let tickets = [];

// 🔹 Listar todos los tickets con paginación
router.get('/', (req, res, next) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 5;

    if (page < 1 || limit < 1) {
      const error = new Error('page y limit deben ser números positivos');
      error.status = 400;
      throw error;
    }

    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;

    const paginatedTickets = tickets.slice(startIndex, endIndex);

    res.json({
      page,
      limit,
      total: tickets.length,
      data: paginatedTickets
    });
  } catch (err) {
    next(err);
  }
});

// 🔹 Historial de notificaciones por ticket
router.get('/:id/notifications', (req, res, next) => {
  try {
    const ticketId = parseInt(req.params.id, 10);
    const ticket = tickets.find(t => t.id === ticketId);

    if (!ticket) {
      const error = new Error('Ticket no encontrado');
      error.status = 404;
      throw error;
    }

    const ticketNotifications = notifications.filter(n => n.ticketId === ticketId);
    res.json(ticketNotifications);
  } catch (err) {
    next(err);
  }
});

// 🔹 Crear ticket
router.post('/', (req, res, next) => {
  try {
    const newTicket = {
      id: tickets.length + 1,
      title: req.body.title,
      description: req.body.description,
      status: 'nuevo',
      user: null
    };

    tickets.push(newTicket);

    notifications.push({
      ticketId: newTicket.id,
      message: `Se creó el ticket ${newTicket.title}`
    });

    res.json(newTicket);
  } catch (err) {
    next(err);
  }
});

// 🔹 Asignar ticket
router.put('/:id/assign', (req, res, next) => {
  try {
    const ticket = tickets.find(t => t.id == req.params.id);

    if (!ticket) {
      const error = new Error('Ticket no encontrado');
      error.status = 404;
      throw error;
    }

    ticket.user = req.body.user;

    notifications.push({
      ticketId: ticket.id,
      message: `Ticket ${ticket.id} asignado a ${req.body.user}`
    });

    res.json(ticket);
  } catch (err) {
    next(err);
  }
});

// 🔹 Cambiar estado
router.put('/:id/status', (req, res, next) => {
  try {
    const ticket = tickets.find(t => t.id == req.params.id);

    if (!ticket) {
      const error = new Error('Ticket no encontrado');
      error.status = 404;
      throw error;
    }

    ticket.status = req.body.status;

    notifications.push({
      ticketId: ticket.id,
      message: `Ticket ${ticket.id} cambió a ${req.body.status}`
    });

    res.json(ticket);
  } catch (err) {
    next(err);
  }
});

// 🔹 Eliminar ticket
router.delete('/:id', (req, res, next) => {
  try {
    const ticketId = parseInt(req.params.id, 10);
    const ticket = tickets.find(t => t.id === ticketId);

    if (!ticket) {
      const error = new Error('Ticket no encontrado');
      error.status = 404;
      throw error;
    }

    tickets = tickets.filter(t => t.id != ticketId);

    notifications.push({
      ticketId,
      message: `Ticket ${ticketId} eliminado`
    });

    res.json({ message: 'Ticket eliminado' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;