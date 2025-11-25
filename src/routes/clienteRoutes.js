const express = require("express");
const router = express.Router();

// Importa o controller
const clienteController = require("../controllers/clienteController");

// GET → listar clientes
router.get("/", clienteController.listar);

// POST → criar cliente
router.post("/", clienteController.criar);

module.exports = {clienteRoutes: router}
