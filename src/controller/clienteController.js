// Importa o model do cliente
const { clienteModel } = require("../models/clienteModel");

const clienteController = {

    // Lista todos os clientes
    listar: async (req, res) => {
        try {
            const clientes = await clienteModel.buscarTodos();
            res.json(clientes);

        } catch (erro) {
            res.status(500).json({ erro: "Erro ao listar clientes" });
        }
    },

    // Cadastra um novo cliente
    criar: async (req, res) => {
        try {
            const { nomeCompleto, cpfCliente, telefoneCliente, email, endereco } = req.body;

            // Validação simples
            if (!nomeCompleto || !cpfCliente) {
                return res.status(400).json({ erro: "Preencha nome e CPF" });
            }

            // Salva no banco
            await clienteModel.inserir(nomeCompleto, cpfCliente, telefoneCliente, email, endereco);

            res.json({ mensagem: "Cliente cadastrado!" });

        } catch (erro) {
            res.status(500).json({ erro: "Erro ao cadastrar" });
        }
    }
};

// Exporta o controller
module.exports = { clienteController };
