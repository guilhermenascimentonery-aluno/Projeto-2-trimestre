class Produto {
    nome;
    preco;
    estoque;
    constructor(linha){
        const atributos = linha.split('|');
        const prod = {};
        atributos.forEach(atributo => {
            const valores = atributo.split(':');
            prod [valores[0].trim()] = valores [1].trim();
        });
        this.nome = prod.nome;
        this.preco = Number.parseFloat(prod.preco);
        this.estoque = Number.parseInt(prod.estoque);
    }
}
module.exports = Produto;