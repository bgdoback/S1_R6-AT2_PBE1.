const { pedidoModel } = require("../models/pedidoModel");

const pedidoController = {

    // Lista todos os pedidos
    listar: async (req, res) => {
        try {
            const pedidos = await pedidoModel.buscarTodos();
            res.json(pedidos);
        } catch (erro) {
            res.status(500).json({ erro: "Erro ao listar pedidos" });
        }
    },

    // Cadastra um pedido
    criar: async (req, res) => {
        try {
            const { idCliente, dataPedido, tipoEntrega, distanciaKm, peso, valorPorKm, valorKilo } = req.body;

            await pedidoModel.inserir(idCliente, dataPedido, tipoEntrega, distanciaKm, peso, valorPorKm, valorKilo);

            res.json({ mensagem: "Pedido registrado!" });

        } catch (erro) {
            res.status(500).json({ erro: "Erro ao registrar pedido" });
        }
    }
};

module.exports = { pedidoController };
