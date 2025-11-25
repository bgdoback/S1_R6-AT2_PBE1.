const { entregaModel } = require("../models/entregaModel");

const entregaController = {

    calcularEntrega: async (req, res) => {
        try {
            // Dados enviados no body
            const { idPedido, distanciaKm, pesoKilo, valorPorKm, valorKilo, tipoEntrega } = req.body;

            // Cálculo do valor pela distância
            const valorDist = distancia * valorPorKm;

            // Cálculo do valor pelo peso
            const valorPeso = peso * valorKilo;

            // Soma dos dois → valor base
            const valorBase = valorDist + valorPeso;

            // Acréscimo se for urgente (20%)
            let acresc = tipoEntrega === "urgente" ? valorBase * 0.2 : 0;

            // Soma para valor final inicial
            let valorFinal = valorBase + acresc;

            // Desconto de 10% caso passe de R$ 500
            let desconto = valorFinal > 500 ? valorFinal * 0.1 : 0;

            // Taxa extra se pesar mais de 50 kg
            let taxa = peso > 50 ? 15 : 0;

            // Aplica desconto e taxa extra
            valorFinal = valorFinal - desconto + taxa;

            // Salva no banco
            await entregaModel.inserir(idPedido, valorDist, valorPeso, acresc, desconto, taxa, valorFinal, "calculado");

            res.json({
                mensagem: "Entrega calculada!",
                valorFinal
            });

        } catch (erro) {
            res.status(500).json({ erro: "Erro ao calcular entrega" });
        }
    }
};

module.exports = { entregaController };
