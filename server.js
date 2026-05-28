const fs = require('fs');
const path = require('path');
const express = require('express');
const Produtos = require('./produto.js');

const app = express();
const PORT = 3000;
const BASEDADOS = path.join(__dirname, 'banco.txt');

app.use(express.static(path.join(__dirname, 'publico'))); 
app.use(express.json());

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});

app.get('/api/produtos', async (requisicao, resposta) => {
    try {
        const dados = await lerBancoDeDados();
        console.log(dados);
        resposta.json(dados);
    } catch (erro){
        console.error('Deu ruim: ' + erro);
        resposta.status(500).send("Não foi possível obter os dados do banco.");
    }
})

async function lerBancoDeDados(){
    const  dados = (await fs.promises.readFile(BASEDADOS, "utf-8")).split(/\r?\n/);
    const produtos = [];
    dados.forEach(linha => {
        produtos.push(new Produtos(linha));
    }); console.log(produtos);
    return produtos;
}