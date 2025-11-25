const express = require("express");
const router = express.Router();

const pedidoController = require("../controllers/pedidoController");

// Lista pedidos
router.get("/", pedidoController.listar);

// Cria pedido
router.post("/", pedidoController.criar);

module.exports = {pedidoRoutes: router}
