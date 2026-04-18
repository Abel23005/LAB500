const nodemailer = require("nodemailer");
const dotenv = require("dotenv");
dotenv.config();

class EmailService {

  constructor() { 
    this.transporter = nodemailer.createTransport({
      service: process.env.MAILER_SERVICE,
      auth: {
        user: process.env.MAILER_EMAIL,
        pass: process.env.MAILER_SECRET_KEY,
      }
    });

    this.transporter.verify((error, success) => {
      if (error) {
        console.error('Error inicializando transporter de email:', error);
      } else {
        console.log('Transporter de email listo para enviar mensajes');
      }
    });
  }

  sendEmail(options) {
    const { to, subject, htmlBody } = options;

    return this.transporter.sendMail({
      from: process.env.MAILER_EMAIL,
      to,
      subject,
      html: htmlBody
    })
    .then((info) => {
      console.log('Email enviado:', info.response);
      return info;
    })
    .catch((err) => {
      console.error('Error enviando el email:', err);
      throw err;
    });
  }
}

module.exports = EmailService;