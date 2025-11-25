// Importa a conexão com o banco
const db = require("../db");

const clienteModel = {

    // Retorna todos os clientes cadastrados
    buscarTodos: () => {
        return new Promise((resolve, reject) => {
            db.query("SELECT * FROM clientes", (erro, resultado) => {
                if (erro) reject(erro);
                else resolve(resultado);
            });
        });
    },

    // Busca apenas UM cliente pelo ID
    buscarUm: (id) => {
        return new Promise((resolve, reject) => {
            db.query(`SELECT * FROM clientes WHERE id = ${id}`, (erro, resultado) => {
                if (erro) reject(erro);
                else resolve(resultado);
            });
        });
    },

    // Insere um novo cliente no banco
    inserir: (nome, cpf, telefone, email, endereco) => {
        return new Promise((resolve, reject) => {

            const sql = `
                INSERT INTO clientes (nome, cpf, telefone, email, endereco)
                VALUES ('${nome}', '${cpf}', '${telefone}', '${email}', '${endereco}')
            `;

            db.query(sql, (erro) => {
                if (erro) reject(erro);
                else resolve();
            });
        });
    }
};

// Exporta o model
module.exports = { clienteModel };