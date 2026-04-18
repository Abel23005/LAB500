const { v4: uuidv4 } = require('uuid');
const NotificationRepository = require('../repositories/NotificationRepository');
const EmailService = require("./email/EmailService");

class NotificationService {
  constructor() {
    this.repo = new NotificationRepository();
    this.emailService = new EmailService();
  }

  create(type, message, ticketId) {
    const notification = {
      id: uuidv4(),
      type,
      message,
      status: "pending",
      ticketId
    };

    if (type == "email") {
      const receiver = process.env.MAILER_EMAIL || "imer.quispe@tecsup.edu.pe";

      this.emailService.sendEmail({
        to: receiver,
        subject: "API RESTful - Alertas del sistema de Tickets",
        htmlBody: `<h1>${message}</h1>`
      }).catch((err) => {
        console.error('No se pudo enviar el email de notificación:', err);
      });
    }

    return this.repo.save(notification);
  }
}

module.exports = NotificationService;