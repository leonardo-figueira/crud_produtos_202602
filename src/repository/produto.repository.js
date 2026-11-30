import db from "../config/database.js";

db.run(`
    CREATE TABLE IF NOT EXISTS produto(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome  TEXT  NOT NULL UNIQUE,
        valor TEXT NOT NULL,
        tipo  TEXT  NOT NULL
    )
`);

function createProdutoRepository(novoProduto) {
    return new Promise((resolve, reject) => {
        const {
            nome,
            valor,
            tipo
        } = novoProduto;

        db.run(
            `INSERT INTO produto(nome, valor, tipo)
            VALUES(?,?,?)`,
            [nome, valor, tipo],
            (error) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(novoProduto);
                }
            }
        )
    });
}

function readAllProdutoRepository() {
    return new Promise((resolve, reject) => {
        db.all(
            `SELECT * FROM produto`,
            [],
            (error, rows) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(rows);
                }
            }
        );
    });
}

function deleteProdutoRepository(id) {
    return new Promise((resolve, reject) => {
        db.run(
            `DELETE FROM produto WHERE id = ?`,
            [id],
            (error) => {
                if (error) {
                    reject(error);
                } else {
                    resolve({
                        message: "Produto excluído com sucesso!"
                    });
                }
            }
        );
    });
}

function updateProdutoRepository(id, produtoAlterado) {
    return new Promise((resolve, reject) => {
        const {
            nome,
            valor,
            tipo
        } = produtoAlterado;

        db.run(
            `UPDATE produto
            SET nome  = ?,
                valor = ?,
                tipo  = ?
            WHERE id = ?`,
            [nome, valor, tipo, id],
            (error) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(produtoAlterado);
                }
            }
        );
    });
}

export default {
    createProdutoRepository,
    readAllProdutoRepository,
    deleteProdutoRepository,
    updateProdutoRepository
}
