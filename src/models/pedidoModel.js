const db = require("../db");

const pedidoModel = {

    // Busca todos os pedidos
    buscarTodos: () => {
        return new Promise((resolve, reject) => {
            db.query("SELECT * FROM pedidos", (erro, resultado) => {
                if (erro) reject(erro);
                else resolve(resultado);
            });
        });
    },

    // Insere um novo pedido
    inserir: (idCliente, data, tipo, distancia, peso, precoKm, precoKg) => {
        return new Promise((resolve, reject) => {

            const sql = `
                INSERT INTO pedidos
                (idCliente, dataPedido, tipoEntrega, distancia, peso, valorKm, valorKg)
                VALUES (${idCliente}, '${data}', '${tipo}', ${distancia}, ${peso}, ${precoKm}, ${precoKg})
            `;

            db.query(sql, (erro) => {
                if (erro) reject(erro);
                else resolve();
            });
        });
    }
};

module.exports = { pedidoModel };
