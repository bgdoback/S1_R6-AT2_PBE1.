const express = require("express");
const app = express();

app.use(express.json());

const clienteRoutes = require("./routes/clienteRoutes");
const pedidoRoutes = require("./routes/pedidoRoutes");
const entregaRoutes = require("./routes/entregaRoutes");

app.use("/clientes", clienteRoutes);
app.use("/pedidos", pedidoRoutes);
app.use("/entregas", entregaRoutes);

app.listen(8081, () => {
    console.log("Servidor rodando na porta 8081");
});
