const express = require("express");
const router = express.Router();

const entregaController = require("../controllers/entregaController");

// Rota para calcular entrega
router.post("/calcular", entregaController.calcularEntrega);

module.exports = {entregaRoutes: router}
