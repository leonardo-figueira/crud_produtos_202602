import produtoService from "../services/produto.service.js";

async function createProdutoController(request, response) {
    const novoProduto = request.body;

    try {
        const produtoSalvo = await produtoService.createProdutoService(novoProduto);

        response.status(201).send(produtoSalvo);
    } catch(error) {
        response.status(400).send(error.message);
    }
}

async function readAllProdutoController(request, response) {
    try {
       const produtos = await produtoService.readAllProdutoService();
       
       response.status(200).send({produtos});
    } catch(error) {
        response.status(404).send(error.message);
    }
}

async function deleteProdutoController(request, response) {
    const { id } = request.params;

    try {
        const retorno = await produtoService.deleteProdutoServices(id);
        response.status(200).send(retorno);       
    } catch(error) {
       response.status(400).send(error.message); 
    }

}

async function updateProdutoController(request, response) {
    const {id} = request.params;
    const produtoAlterado = request.body;

    try {
        const produtoRetorno = await produtoService.updateProdutoService(id, produtoAlterado);

        response.status(200).send(produtoRetorno);
    } catch(error) {
        response.status(400).send(error.message);
    }

}

export default {
    createProdutoController,
    readAllProdutoController,
    deleteProdutoController,
    updateProdutoController
}