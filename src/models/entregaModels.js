const db = require("../db");

const entregaModel = {

    // Salva os cálculos da entrega no banco
    inserir: (idPedido, valorDist, valorPeso, acresc, desconto, taxa, valorFinal, status) => {
        return new Promise((resolve, reject) => {

            const sql = `
                INSERT INTO entregas 
                (idPedido, valorDistancia, valorPeso, acrescimo, desconto, taxaExtra, valorFinal, statusEntrega)
                VALUES (${idPedido}, ${valorDist}, ${valorPeso}, ${acresc}, ${desconto}, ${taxa}, ${valorFinal}, '${status}')
            `;

            db.query(sql, (erro) => {
                if (erro) reject(erro);
                else resolve();
            });
        });
    }
};

module.exports = { entregaModel };
