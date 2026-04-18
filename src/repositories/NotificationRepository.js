const notifications = require('../database/notifications');

class NotificationRepository {
  save(notification) {
    notifications.push(notification);
    return notification;
  }

  findAll() {
    return notifications;
  }

  findById(id) {
    return notifications.find(n => n.id === id);
  }
}

module.exports = NotificationRepository;