const sql = require("mssql");

const config = {
    user: 'Lucas_Abdo_SQLLogin_1',
    password: 'qvltkypiys',
    server: 'rapidoEseguro.mssql.somee.com',
    database: 'rapidoEseguro',
    options: {
        encrypt: true,
        trustServerCertificate: true
    }
}

async function getConnection() {
    try {

        const pool = await sql.connect(config);
        return pool;

    } catch (error) {
        console.error('Erro na conexao do SQL Server', error);
    }
};

module.exports = {sql, getConnection};