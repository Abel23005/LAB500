const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const app = express();

// middlewares
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// ruta de prueba
app.get('/', (req, res) => {
  res.send('API funcionando 🚀');
});

// 🔥 IMPORTAR RUTAS AQUÍ
const ticketRoutes = require("./routes/ticket.routes");
const notificationRoutes = require("./routes/notification.routes");

// usar rutas
app.use("/tickets", ticketRoutes);
app.use("/notifications", notificationRoutes);

// manejo global de errores
function errorHandler(err, req, res, next) {
  console.error(err);

  const status = err.status || 500;
  const message = err.message || 'Error interno del servidor';

  res.status(status).json({
    status: 'error',
    message,
    details: err.details || null
  });
}

app.use(errorHandler);

// 🔥 SIEMPRE AL FINAL
app.listen(3000, () => {
  console.log('Servidor en http://localhost:3000');
});