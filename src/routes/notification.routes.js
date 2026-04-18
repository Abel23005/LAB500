const express = require('express');
const router = express.Router();

const notifications = require('../database/notifications'); // 🔥 IMPORTADO
const NotificationService = require('../services/NotificationService');
const notificationService = new NotificationService();

router.get('/', (req, res) => {
  res.json(notifications);
});

router.post('/', (req, res) => {
  const { type, message, ticketId } = req.body;

  if (!type || !message) {
    return res.status(400).json({ message: 'type y message son requeridos' });
  }

  const notification = notificationService.create(type, message, ticketId);
  res.status(201).json(notification);
});

module.exports = router;